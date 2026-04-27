import { query } from "../db";
import { getMemoryWeeklySummary, isDatabaseAvailable } from "../store";
import { WeeklySummaryResponse } from "../types";
import { persistWeeklySummary } from "./weeklySummaryPersistenceService";

type WeeklyTrendRow = {
  day: string;
  adherence_score: number | null;
  avg_sleep_hours: number | null;
  avg_symptom_severity: number | null;
  event_count: string;
};

export async function getWeeklySummary(userId: string) {
  const rows = isDatabaseAvailable()
    ? (
        await query<WeeklyTrendRow>(
          `
            select
              to_char(date_trunc('day', event_time), 'YYYY-MM-DD') as day,
              100.0 * avg(case when medication_taken = true then 1.0 when medication_taken = false then 0.0 end)
                filter (where event_type = 'medication') as adherence_score,
              avg(sleep_hours) as avg_sleep_hours,
              avg(symptom_severity) as avg_symptom_severity,
              count(*)::text as event_count
            from health_events
            where user_id = $1
              and event_time >= now() - interval '7 days'
            group by date_trunc('day', event_time)
            order by date_trunc('day', event_time)
          `,
          [userId]
        )
      ).rows
    : buildWeeklyRowsFromMemory(userId);

  const trend = rows.map((row) => ({
    day: row.day,
    adherenceScore: Math.round(row.adherence_score ?? 0),
    averageSleepHours: Number((row.avg_sleep_hours ?? 0).toFixed(1)),
    averageSymptomSeverity: Number((row.avg_symptom_severity ?? 0).toFixed(1)),
    eventCount: Number(row.event_count)
  }));

  const avgAdherence =
    trend.length > 0
      ? Math.round(trend.reduce((sum, item) => sum + item.adherenceScore, 0) / trend.length)
      : 0;
  const avgSleep =
    trend.length > 0
      ? Number(
          (
            trend.reduce((sum, item) => sum + item.averageSleepHours, 0) / trend.length
          ).toFixed(1)
        )
      : 0;
  const avgSymptoms =
    trend.length > 0
      ? Number(
          (
            trend.reduce((sum, item) => sum + item.averageSymptomSeverity, 0) / trend.length
          ).toFixed(1)
        )
      : 0;

  const highlights: string[] = [];
  if (avgAdherence > 0) {
    highlights.push(`Medication adherence averaged ${avgAdherence}% this week.`);
  }
  if (avgSleep > 0) {
    highlights.push(`Average sleep was ${avgSleep} hours.`);
  }
  if (avgSymptoms > 0) {
    highlights.push(`Average symptom severity held at ${avgSymptoms}/10.`);
  }
  if (trend.length === 0) {
    highlights.push("No weekly summary is available yet. Continue logging to unlock trend analysis.");
  }

  const summary: WeeklySummaryResponse = {
    userId,
    trend,
    totals: {
      averageAdherenceScore: avgAdherence,
      averageSleepHours: avgSleep,
      averageSymptomSeverity: avgSymptoms,
      daysTracked: trend.length
    },
    highlights,
    generatedAt: new Date().toISOString()
  };

  await persistWeeklySummary(summary);
  return summary;
}

function buildWeeklyRowsFromMemory(userId: string): WeeklyTrendRow[] {
  const events = getMemoryWeeklySummary(userId);
  const byDay = new Map<string, typeof events>();

  for (const event of events) {
    const day = event.timestamp.slice(0, 10);
    byDay.set(day, [...(byDay.get(day) ?? []), event]);
  }

  return Array.from(byDay.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, dailyEvents]) => {
      const medEvents = dailyEvents.filter((event) => event.eventType === "medication");
      const adherence =
        medEvents.length > 0
          ? (100 * medEvents.filter((event) => event.medicationTaken === true).length) / medEvents.length
          : null;
      const sleepValues = dailyEvents.map((event) => event.sleepHours).filter((value): value is number => value !== null);
      const symptomValues = dailyEvents
        .map((event) => event.symptomSeverity)
        .filter((value): value is number => value !== null);

      return {
        day,
        adherence_score: adherence,
        avg_sleep_hours: sleepValues.length ? sleepValues.reduce((sum, value) => sum + value, 0) / sleepValues.length : null,
        avg_symptom_severity: symptomValues.length ? symptomValues.reduce((sum, value) => sum + value, 0) / symptomValues.length : null,
        event_count: String(dailyEvents.length)
      };
    });
}
