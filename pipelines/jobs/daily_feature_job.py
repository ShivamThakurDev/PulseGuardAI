from pathlib import Path

import pandas as pd

from ml.src.features.build_features import build_daily_features


def run(input_csv: str, output_csv: str) -> None:
    events = pd.read_csv(input_csv)
    features = build_daily_features(events)
    Path(output_csv).parent.mkdir(parents=True, exist_ok=True)
    features.to_csv(output_csv, index=False)


if __name__ == "__main__":
    run("data/raw/health_events.csv", "data/processed/daily_features.csv")
