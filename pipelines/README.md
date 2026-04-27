# Data Pipelines

This folder contains batch jobs and SQL transforms for creating model-ready daily features.

## Jobs

- ingest wearable data
- normalize manual logs
- compute rolling health metrics
- populate daily feature table
- score active users daily

## Phase 1 Local Flow

```bash
python -m pipelines.jobs.phase1_pipeline
```

That command will:

1. generate synthetic raw health events
2. build daily feature tables
3. train the baseline deterioration-risk model
4. write artifacts to `ml/artifacts/`
