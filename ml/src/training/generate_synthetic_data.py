from pathlib import Path

import numpy as np
import pandas as pd


def generate_health_events(output_path: Path, num_users: int = 24, days: int = 21) -> None:
    rng = np.random.default_rng(42)
    rows: list[dict[str, object]] = []
    event_types = ["vitals", "sleep", "activity", "medication", "symptom"]

    for user_index in range(num_users):
        user_id = f"user-{user_index + 1:03d}"
        baseline_hr = rng.integers(68, 92)
        baseline_glucose = rng.integers(95, 165)
        baseline_sleep = rng.uniform(5.8, 8.3)

        for day_offset in range(days):
            date = pd.Timestamp.utcnow().normalize() - pd.Timedelta(days=day_offset)
            worsening = rng.random() < 0.18

            for event_type in event_types:
                heart_rate = int(baseline_hr + rng.normal(0, 6) + (12 if worsening else 0))
                glucose = round(float(baseline_glucose + rng.normal(0, 18) + (45 if worsening else 0)), 1)
                sleep_hours = round(float(baseline_sleep + rng.normal(0, 0.6) - (1.7 if worsening else 0)), 1)
                steps = int(max(500, rng.integers(2200, 9500) - (1800 if worsening else 0)))
                symptom_severity = int(np.clip(rng.normal(2.5, 1.6) + (4 if worsening else 0), 0, 10))
                medication_taken = bool(rng.random() > (0.45 if worsening else 0.12))
                stress_level = int(np.clip(rng.normal(4.2, 1.7) + (2 if worsening else 0), 0, 10))

                rows.append(
                    {
                        "user_id": user_id,
                        "timestamp": (date + pd.Timedelta(hours=int(rng.integers(6, 21)))).isoformat(),
                        "event_type": event_type,
                        "heart_rate": heart_rate if event_type in {"vitals", "symptom"} else np.nan,
                        "blood_glucose": glucose if event_type in {"vitals", "medication"} else np.nan,
                        "sleep_hours": sleep_hours if event_type == "sleep" else np.nan,
                        "steps": steps if event_type == "activity" else np.nan,
                        "symptom_severity": symptom_severity if event_type == "symptom" else np.nan,
                        "medication_taken": medication_taken if event_type == "medication" else np.nan,
                        "stress_level": stress_level,
                    }
                )

    frame = pd.DataFrame(rows).sort_values(["user_id", "timestamp"])
    output_path.parent.mkdir(parents=True, exist_ok=True)
    frame.to_csv(output_path, index=False)


if __name__ == "__main__":
    generate_health_events(Path("data/raw/health_events.csv"))
