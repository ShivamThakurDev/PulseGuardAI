# PulseGuard AI Architecture

## High-Level Flow

```text
Mobile App
-> Event & health data collection
-> Node.js backend API
-> Stream / batch ingestion layer
-> PostgreSQL raw data store
-> Feature store / ETL jobs
-> ML risk model + recommendation engine
-> Alerts API + dashboard
-> User app / caregiver portal
```

## Services

- React Native mobile app: patient logging, alerts, daily dashboard
- Node.js backend: ingestion, dashboard, alert, and recommendation APIs
- PostgreSQL: raw events, normalized entities, feature snapshots, predictions
- ETL layer: Airflow DAGs or scheduled Python jobs for aggregation and feature tables
- ML service: pandas/scikit-learn/XGBoost training and scoring workflow
- Caregiver portal: later phase mobile/web surface for dependent users

## ML Layers

- `RiskModel`: binary classification for short-term deterioration risk
- `RecommendationRanker`: next-best action ranking
- optional `AnomalyDetector`: unusual physiological pattern detection
