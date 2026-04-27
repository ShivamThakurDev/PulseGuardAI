from pathlib import Path

import joblib
import pandas as pd
from sklearn.metrics import accuracy_score, roc_auc_score
from sklearn.model_selection import train_test_split

from ml.src.models.risk_model import build_baseline_model


def train(features_path: Path, artifacts_dir: Path) -> None:
    data = pd.read_csv(features_path)
    target = data["deterioration_label"]
    predictors = data.drop(columns=["deterioration_label", "user_id", "event_date"], errors="ignore")

    model = build_baseline_model()
    x_train, x_test, y_train, y_test = train_test_split(
        predictors, target, test_size=0.2, random_state=42, stratify=target
    )
    model.fit(x_train, y_train)

    probabilities = model.predict_proba(x_test)[:, 1]
    predictions = model.predict(x_test)
    metrics = {
        "accuracy": round(float(accuracy_score(y_test, predictions)), 4),
        "roc_auc": round(float(roc_auc_score(y_test, probabilities)), 4),
        "train_rows": int(len(x_train)),
        "test_rows": int(len(x_test)),
    }

    artifacts_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, artifacts_dir / "risk_model.pkl")
    (artifacts_dir / "metrics.json").write_text(pd.Series(metrics).to_json(indent=2))
    (artifacts_dir / "feature_columns.json").write_text(
        pd.Series(list(predictors.columns)).to_json(orient="values", indent=2)
    )


if __name__ == "__main__":
    train(Path("data/processed/daily_features.csv"), Path("ml/artifacts"))
