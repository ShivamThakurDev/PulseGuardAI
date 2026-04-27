from pathlib import Path

from ml.src.training.generate_synthetic_data import generate_health_events
from ml.src.training.train import train
from pipelines.jobs.daily_feature_job import run as build_features


def run_phase1_pipeline() -> None:
    raw_path = Path("data/raw/health_events.csv")
    processed_path = Path("data/processed/daily_features.csv")
    artifacts_dir = Path("ml/artifacts")

    generate_health_events(raw_path)
    build_features(str(raw_path), str(processed_path))
    train(processed_path, artifacts_dir)


if __name__ == "__main__":
    run_phase1_pipeline()
