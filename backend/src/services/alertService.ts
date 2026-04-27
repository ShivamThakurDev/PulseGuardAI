import crypto from "node:crypto";

import { query } from "../db";
import { getLatestMemoryAlert, isDatabaseAvailable, setMemoryAlert, updateMemoryAlert } from "../store";
import { AlertCase, AlertStatus, RiskResponse } from "../types";

type AlertRow = {
  id: string;
  user_id: string;
  status: AlertStatus;
  risk_level: "low" | "medium" | "high";
  risk_probability: number;
  reason_signals: string[];
  summary: string;
  created_at: string;
  updated_at: string;
  acknowledged_at: string | null;
  resolved_at: string | null;
};

export async function syncAlertState(risk: RiskResponse): Promise<AlertCase | null> {
  const latest = await getLatestAlert(risk.userId);

  if (risk.riskLevel === "high") {
    if (!latest || latest.status === "resolved") {
      const created = createAlertFromRisk(risk);
      await persistAlert(created);
      return created;
    }

    const updated: AlertCase = {
      ...latest,
      riskLevel: risk.riskLevel,
      riskProbability: risk.riskProbability,
      reasonSignals: risk.reasonSignals,
      summary: risk.explanation,
      updatedAt: new Date().toISOString()
    };
    await persistAlert(updated);
    return updated;
  }

  if (latest && latest.status !== "resolved") {
    const resolved: AlertCase = {
      ...latest,
      status: "resolved",
      riskLevel: risk.riskLevel,
      riskProbability: risk.riskProbability,
      reasonSignals: risk.reasonSignals,
      summary: `Resolved after risk dropped to ${risk.riskLevel}. ${risk.explanation}`,
      updatedAt: new Date().toISOString(),
      resolvedAt: new Date().toISOString()
    };
    await persistAlert(resolved);
    return resolved;
  }

  return latest;
}

export async function updateAlertStatus(
  userId: string,
  status: Extract<AlertStatus, "acknowledged" | "resolved">
): Promise<AlertCase | null> {
  const latest = await getLatestAlert(userId);
  if (!latest || latest.status === status) {
    return latest;
  }

  const timestamp = new Date().toISOString();
  const updated: AlertCase = {
    ...latest,
    status,
    updatedAt: timestamp,
    acknowledgedAt: status === "acknowledged" ? timestamp : latest.acknowledgedAt,
    resolvedAt: status === "resolved" ? timestamp : latest.resolvedAt
  };

  await persistAlert(updated);
  return updated;
}

export async function getLatestAlert(userId: string): Promise<AlertCase | null> {
  if (!isDatabaseAvailable()) {
    return getLatestMemoryAlert(userId);
  }

  const result = await query<AlertRow>(
    `
      select
        id,
        user_id,
        status,
        risk_level,
        risk_probability,
        reason_signals,
        summary,
        created_at::text,
        updated_at::text,
        acknowledged_at::text,
        resolved_at::text
      from alert_cases
      where user_id = $1
      order by updated_at desc
      limit 1
    `,
    [userId]
  );

  return result.rows[0] ? mapAlertRow(result.rows[0]) : null;
}

async function persistAlert(alert: AlertCase): Promise<void> {
  if (!isDatabaseAvailable()) {
    const existing = getLatestMemoryAlert(alert.userId);
    if (existing) {
      updateMemoryAlert(alert);
    } else {
      setMemoryAlert(alert);
    }
    return;
  }

  await query(
    `
      insert into alert_cases (
        id,
        user_id,
        status,
        risk_level,
        risk_probability,
        reason_signals,
        summary,
        created_at,
        updated_at,
        acknowledged_at,
        resolved_at
      )
      values ($1, $2, $3, $4, $5, $6::jsonb, $7, $8::timestamptz, $9::timestamptz, $10::timestamptz, $11::timestamptz)
      on conflict (id) do update
      set status = excluded.status,
          risk_level = excluded.risk_level,
          risk_probability = excluded.risk_probability,
          reason_signals = excluded.reason_signals,
          summary = excluded.summary,
          updated_at = excluded.updated_at,
          acknowledged_at = excluded.acknowledged_at,
          resolved_at = excluded.resolved_at
    `,
    [
      alert.id,
      alert.userId,
      alert.status,
      alert.riskLevel,
      alert.riskProbability,
      JSON.stringify(alert.reasonSignals),
      alert.summary,
      alert.createdAt,
      alert.updatedAt,
      alert.acknowledgedAt,
      alert.resolvedAt
    ]
  );
}

function createAlertFromRisk(risk: RiskResponse): AlertCase {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    userId: risk.userId,
    status: "active",
    riskLevel: risk.riskLevel,
    riskProbability: risk.riskProbability,
    reasonSignals: risk.reasonSignals,
    summary: risk.explanation,
    createdAt: now,
    updatedAt: now,
    acknowledgedAt: null,
    resolvedAt: null
  };
}

function mapAlertRow(row: AlertRow): AlertCase {
  return {
    id: row.id,
    userId: row.user_id,
    status: row.status,
    riskLevel: row.risk_level,
    riskProbability: Number(row.risk_probability),
    reasonSignals: Array.isArray(row.reason_signals) ? row.reason_signals : [],
    summary: row.summary,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    acknowledgedAt: row.acknowledged_at,
    resolvedAt: row.resolved_at
  };
}
