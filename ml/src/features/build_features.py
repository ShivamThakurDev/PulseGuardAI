import pandas as pd


def build_daily_features(events: pd.DataFrame) -> pd.DataFrame:
    if events.empty:
        return pd.DataFrame()

    features = events.copy()
    features["timestamp"] = pd.to_datetime(features["timestamp"])
    features["event_date"] = features["timestamp"].dt.date
    features["medication_missed"] = features["medication_taken"].map({True: 0, False: 1}).fillna(0)
    features["high_glucose_flag"] = (
        features["blood_glucose"].notna() & (features["blood_glucose"] >= 180)
    ).astype(int)
    features["high_stress_flag"] = (
        features["stress_level"].notna() & (features["stress_level"] >= 7)
    ).astype(int)
    features["sleep_debt_flag"] = (
        features["sleep_hours"].notna() & (features["sleep_hours"] < 6)
    ).astype(int)
    features["low_activity_flag"] = (
        features["steps"].notna() & (features["steps"] < 3000)
    ).astype(int)
    features["high_hr_flag"] = (
        features["heart_rate"].notna() & (features["heart_rate"] >= 95)
    ).astype(int)

    grouped = (
        features.groupby(["user_id", "event_date"])
        .agg(
            avg_heart_rate=("heart_rate", "mean"),
            avg_glucose=("blood_glucose", "mean"),
            avg_sleep_hours=("sleep_hours", "mean"),
            total_steps=("steps", "sum"),
            avg_symptom_severity=("symptom_severity", "mean"),
            medication_missed_count=("medication_missed", "sum"),
            high_glucose_events=("high_glucose_flag", "sum"),
            high_stress_events=("high_stress_flag", "sum"),
            sleep_debt_events=("sleep_debt_flag", "sum"),
            low_activity_events=("low_activity_flag", "sum"),
            high_hr_events=("high_hr_flag", "sum"),
            log_count=("event_type", "count"),
        )
        .reset_index()
    )

    grouped["event_date"] = pd.to_datetime(grouped["event_date"])
    grouped = grouped.sort_values(["user_id", "event_date"]).reset_index(drop=True)

    grouped["rolling_glucose_3d"] = (
        grouped.groupby("user_id")["avg_glucose"].transform(lambda s: s.rolling(3, min_periods=1).mean())
    )
    grouped["rolling_sleep_3d"] = (
        grouped.groupby("user_id")["avg_sleep_hours"].transform(lambda s: s.rolling(3, min_periods=1).mean())
    )
    grouped["rolling_symptom_3d"] = (
        grouped.groupby("user_id")["avg_symptom_severity"].transform(lambda s: s.rolling(3, min_periods=1).mean())
    )
    grouped["rolling_adherence_gap_3d"] = (
        grouped.groupby("user_id")["medication_missed_count"].transform(lambda s: s.rolling(3, min_periods=1).sum())
    )

    risk_signal = (
        (grouped["avg_symptom_severity"].fillna(0) >= 6).astype(int)
        + (grouped["avg_glucose"].fillna(0) >= 180).astype(int)
        + (grouped["avg_sleep_hours"].fillna(8) < 5.5).astype(int)
        + (grouped["medication_missed_count"].fillna(0) >= 1).astype(int)
        + (grouped["avg_heart_rate"].fillna(0) >= 100).astype(int)
    )
    grouped["deterioration_label"] = (risk_signal >= 2).astype(int)

    grouped["event_date"] = grouped["event_date"].dt.strftime("%Y-%m-%d")
    return grouped.fillna(0)
