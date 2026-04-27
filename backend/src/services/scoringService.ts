import { spawn } from "node:child_process";

import { config } from "../config";
import { query } from "../db";
import { getMemoryHealthEvents, isDatabaseAvailable } from "../store";
import { buildRecommendations } from "./recommendationService";

type EventRow = {
  timestamp: string;
  event_type: string;
  heart_rate: number | null;
  blood_glucose: number | null;
  sleep_hours: number | null;
  steps: number | null;
  symptom_severity: number | null;
  medication_taken: boolean | null;
  stress_level: number | null;
};

type PythonScore = {
  riskProbability: number;
  riskLevel: "low" | "medium" | "high";
  explanation: string;
  reasonSignals: string[];
  featureSnapshot: Record<string, number | string>;
};

export async function scoreUserRisk(userId: string) {
  const rows = isDatabaseAvailable()
    ? (
        await query<EventRow>(
          `
            select
              event_time::text as timestamp,
              event_type,
              heart_rate,
              blood_glucose,
              sleep_hours,
              steps,
              symptom_severity,
              medication_taken,
              stress_level
            from health_events
            where user_id = $1
            order by event_time desc
            limit 250
          `,
          [userId]
        )
      ).rows
    : getMemoryHealthEvents(userId).slice(0, 250).map((event) => ({
        timestamp: event.timestamp,
        event_type: event.eventType,
        heart_rate: event.heartRate,
        blood_glucose: event.bloodGlucose,
        sleep_hours: event.sleepHours,
        steps: event.steps,
        symptom_severity: event.symptomSeverity,
        medication_taken: event.medicationTaken,
        stress_level: event.stressLevel
      }));

  if (rows.length === 0) {
    return {
      userId,
      riskLevel: "low" as const,
      riskProbability: 0.12,
      explanation: "Not enough recent health events are available yet. Continue daily logging to unlock scoring.",
      reasonSignals: ["baseline_monitoring"],
      recommendedActions: buildRecommendations({
        riskLevel: "low",
        reasonSignals: ["baseline_monitoring"]
      }),
      featureSnapshot: {}
    };
  }

  const score = await runPythonScoring(rows);

  return {
    userId,
    riskLevel: score.riskLevel,
    riskProbability: score.riskProbability,
    explanation: score.explanation,
    reasonSignals: score.reasonSignals,
    recommendedActions: buildRecommendations({
      riskLevel: score.riskLevel,
      reasonSignals: score.reasonSignals
    }),
    featureSnapshot: score.featureSnapshot
  };
}

async function runPythonScoring(events: EventRow[]): Promise<PythonScore> {
  return new Promise((resolve, reject) => {
    const process = spawn(
      config.pythonExecutable,
      ["-m", "ml.src.scoring.score", "--model-path", config.modelPath, "--feature-columns-path", config.featureColumnsPath],
      { cwd: config.workspaceRoot }
    );

    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    process.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    process.on("error", (error) => {
      reject(error);
    });

    process.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(stderr || `Python scoring exited with code ${code}`));
        return;
      }

      resolve(JSON.parse(stdout) as PythonScore);
    });

    process.stdin.write(JSON.stringify({ events }));
    process.stdin.end();
  });
}
