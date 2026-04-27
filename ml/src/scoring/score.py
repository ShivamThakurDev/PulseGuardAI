import argparse
import json
import sys
from pathlib import Path

import joblib
import pandas as pd

from ml.src.features.build_features import build_daily_features


def score_events(events: list[dict], model_path: Path, feature_columns_path: Path) -> dict:
    frame = pd.DataFrame(events)
    if frame.empty:
        return {
            "riskProbability": 0.12,
            "riskLevel": "low",
            "explanation": "No recent health events are available yet.",
            "reasonSignals": ["baseline_monitoring"],
            "featureSnapshot": {},
        }

    features = build_daily_features(frame)
    latest = features.sort_values(["event_date"]).tail(1).reset_index(drop=True)

    feature_columns = json.loads(feature_columns_path.read_text())
    scoring_frame = latest.reindex(columns=feature_columns, fill_value=0)

    model = joblib.load(model_path)
    probability = float(model.predict_proba(scoring_frame)[0][1])
    risk_level = "high" if probability >= 0.65 else "medium" if probability >= 0.35 else "low"

    snapshot = latest.iloc[0].to_dict()
    reason_signals = build_reason_signals(snapshot)
    explanation = build_explanation(reason_signals)

    return {
        "riskProbability": round(probability, 4),
        "riskLevel": risk_level,
        "explanation": explanation,
        "reasonSignals": reason_signals,
        "featureSnapshot": normalize_snapshot(snapshot),
    }


def build_reason_signals(snapshot: dict) -> list[str]:
    signals: list[str] = []

    if snapshot.get("medication_missed_count", 0) >= 1:
        signals.append("missed_medication")
    if snapshot.get("avg_sleep_hours", 8) < 6:
        signals.append("sleep_drop")
    if snapshot.get("avg_glucose", 0) >= 160 or snapshot.get("high_glucose_events", 0) >= 1:
        signals.append("high_glucose")
    if snapshot.get("avg_symptom_severity", 0) >= 5 or snapshot.get("rolling_symptom_3d", 0) >= 4:
        signals.append("symptom_spike")
    if snapshot.get("avg_heart_rate", 0) >= 95 or snapshot.get("high_hr_events", 0) >= 1:
        signals.append("high_heart_rate")
    if snapshot.get("low_activity_events", 0) >= 1:
        signals.append("low_activity")
    if snapshot.get("rolling_adherence_gap_3d", 0) >= 2:
        signals.append("sustained_symptoms")

    return signals or ["baseline_monitoring"]


def build_explanation(reason_signals: list[str]) -> str:
    labels = {
        "missed_medication": "recent missed medication",
        "sleep_drop": "reduced sleep",
        "high_glucose": "elevated glucose patterns",
        "symptom_spike": "worsening symptoms",
        "high_heart_rate": "higher-than-usual heart rate",
        "low_activity": "reduced activity",
        "sustained_symptoms": "repeated short-term instability",
        "baseline_monitoring": "stable recent inputs",
    }
    reasons = [labels[signal] for signal in reason_signals[:3]]
    if len(reasons) == 1:
        return f"The model flagged risk primarily because of {reasons[0]}."
    return "The model flagged risk because of " + ", ".join(reasons[:-1]) + f", and {reasons[-1]}."


def normalize_snapshot(snapshot: dict) -> dict:
    normalized: dict[str, float | str] = {}
    for key, value in snapshot.items():
        if isinstance(value, pd.Timestamp):
            normalized[key] = value.strftime("%Y-%m-%d")
        elif hasattr(value, "item"):
            normalized[key] = value.item()
        else:
            normalized[key] = value
    return normalized


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model-path", type=Path, required=True)
    parser.add_argument("--feature-columns-path", type=Path, required=True)
    args = parser.parse_args()

    payload = json.loads(sys.stdin.read() or "{}")
    result = score_events(payload.get("events", []), args.model_path, args.feature_columns_path)
    print(json.dumps(result))


if __name__ == "__main__":
    main()
