import { query } from "../db";
import { DashboardSummary } from "../types";
import { syncAlertState } from "./alertService";
import { scoreUserRisk } from "./scoringService";

type AggregateRow = {
  avg_sleep_hours: number | null;
  adherence_pct: number | null;
  symptom_avg: number | null;
  avg_heart_rate: number | null;
  avg_glucose: number | null;
  weekly_logs: string;
};

export async function getDashboard(userId: string) {
  const aggregate = await query<AggregateRow>(
    `
      select
        avg(sleep_hours) filter (where event_time >= now() - interval '7 days') as avg_sleep_hours,
        100.0 * avg(case when medication_taken = true then 1.0 when medication_taken = false then 0.0 end)
          filter (where event_type = 'medication' and event_time >= now() - interval '7 days') as adherence_pct,
        avg(symptom_severity) filter (where event_time >= now() - interval '7 days') as symptom_avg,
        avg(heart_rate) filter (where event_time >= now() - interval '7 days') as avg_heart_rate,
        avg(blood_glucose) filter (where event_time >= now() - interval '7 days') as avg_glucose,
        count(*) filter (where event_time >= now() - interval '7 days')::text as weekly_logs
      from health_events
      where user_id = $1
    `,
    [userId]
  );

  const row = aggregate.rows[0];

  const adherenceScore = Math.round(row?.adherence_pct ?? 80);
  const avgSleep = Number((row?.avg_sleep_hours ?? 6.5).toFixed(1));
  const symptomPenalty = (row?.symptom_avg ?? 2) * 6;
  const heartRatePenalty = Math.max(0, (row?.avg_heart_rate ?? 76) - 78);
  const glucosePenalty = Math.max(0, (row?.avg_glucose ?? 110) - 125) / 4;

  const stabilityScore = Math.max(
    0,
    Math.min(100, Math.round(100 - symptomPenalty - heartRatePenalty - glucosePenalty))
  );

  const summary: DashboardSummary = {
    stabilityScore,
    adherenceScore,
    last7DayAvgSleep: avgSleep,
    weeklyLogs: Number(row?.weekly_logs ?? 0)
  };

  const risk = await scoreUserRisk(userId);
  const alert = await syncAlertState(risk);

  return {
    userId,
    summary,
    risk,
    alert
  };
}
