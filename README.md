# PulseGuard AI

PulseGuard AI is a portfolio-grade preventive health intelligence platform that predicts short-term deterioration risk for chronic patients and recommends timely interventions through a web/mobile product.

## What This Repo Includes

- `backend/`: Node.js + Express API for ingestion, dashboard, and alerts
- `frontend/`: React Native mobile app scaffold using Expo
- `ml/`: feature engineering, training, and model artifacts workflow
- `pipelines/`: SQL transforms, scheduled ETL jobs, and Airflow-ready logic
- `data/`: local raw and processed data placeholders
- `infra/`: Docker and Azure deployment scaffolding
- `docs/`: architecture, roadmap, and presentation-ready notes

## Core Product Capabilities

- Daily health logging
- Risk scoring for the next 24-72 hours
- Personalized intervention recommendations
- Medication adherence and habit tracking
- Caregiver-facing summaries
- Explainable alerts based on recent signals

## Suggested MVP Stack

- Frontend: React Native + Expo
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL
- ML: pandas, scikit-learn, XGBoost
- Orchestration: scheduled Python jobs or Airflow
- Deployment: Docker locally, Azure for cloud deployment

## Repo Structure

```text
PulseGuardAI/
├── backend/
├── frontend/
├── ml/
├── pipelines/
├── data/
├── infra/
└── docs/
```

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run start
```

### 3. ML and Pipeline Jobs

```bash
cd ml
pip install -r requirements.txt
```

From the repo root, feature generation can run like this once raw events exist:

```bash
python -m pipelines.jobs.daily_feature_job
```

### 4. Environment

Copy:

- `.env.example` -> `.env` in `backend/`
- `.env.example` -> `.env` in `frontend/`

## Target Architecture

```text
Mobile App
-> Event & Health Data Collection
-> Backend API
-> Stream/Batch Ingestion Layer
-> Raw Data Store
-> Feature Store / ETL
-> ML Risk Model + Recommendation Engine
-> Alerts API + Dashboard
-> User App / Caregiver Portal
```

## MVP Milestones

1. Ingest wearable and self-reported health data
2. Build daily feature table and health stability score
3. Train deterioration-risk classifier
4. Serve predictions and recommendations via API
5. Show alerts, trends, and explanations in the app

## Resume Summary

Built PulseGuard AI, a chronic-care monitoring platform that combines health event ingestion, ML-based risk prediction, intervention recommendation, and web/mobile dashboards to detect deterioration risk early and drive preventive action.
