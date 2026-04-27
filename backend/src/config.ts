import dotenv from "dotenv";
import path from "node:path";

dotenv.config();

const workspaceRoot = path.resolve(process.cwd(), "..");

export const config = {
  appName: process.env.APP_NAME ?? "PulseGuard AI API",
  port: Number(process.env.PORT ?? 8000),
  databaseUrl:
    process.env.DATABASE_URL ??
    "postgresql://pulseguard:pulseguard@localhost:5432/pulseguard",
  pythonExecutable: process.env.PYTHON_EXECUTABLE ?? "python",
  workspaceRoot,
  modelPath:
    process.env.MODEL_PATH ?? path.join(workspaceRoot, "ml", "artifacts", "risk_model.pkl"),
  featureColumnsPath:
    process.env.FEATURE_COLUMNS_PATH ??
    path.join(workspaceRoot, "ml", "artifacts", "feature_columns.json")
};
