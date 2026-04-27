import { query } from "../db";
import { getMemoryWeeklySummary, isDatabaseAvailable, listMemoryUsers } from "../store";
import { getLatestAlert } from "./alertService";
import { scoreUserRisk } from "./scoringService";

type UserRow = {
  id: string;
  full_name: string;
  age: number | null;
  care_plan: string | null;
};

type PatientAggregateRow = {
  user_id: string;
  weekly_logs: string;
  adherence_score: number | null;
  avg_sleep_hours: number | null;
  last_event_at: string | null;
};

export async function getCaregiverOverview() {
  const users = isDatabaseAvailable()
    ? (
        await query<UserRow>(
          `
            select id, full_name, age, care_plan
            from app_users
            order by created_at desc
            limit 10
          `
        )
      ).rows
    : listMemoryUsers().map((user) => ({
        id: user.id,
        full_name: user.fullName,
        age: user.age ?? null,
        care_plan: user.carePlan ?? "general"
      }));

  const aggregateByUser = isDatabaseAvailable()
    ? new Map(
        (
          await query<PatientAggregateRow>(
            `
              select
                user_id,
                count(*) filter (where event_time >= now() - interval '7 days')::text as weekly_logs,
                100.0 * avg(case when medication_taken = true then 1.0 when medication_taken = false then 0.0 end)
                  filter (where event_type = 'medication' and event_time >= now() - interval '7 days') as adherence_score,
                avg(sleep_hours) filter (where event_time >= now() - interval '7 days') as avg_sleep_hours,
                max(event_time)::text as last_event_at
              from health_events
              group by user_id
            `
          )
        ).rows.map((row) => [row.user_id, row])
      )
    : new Map(
        listMemoryUsers().map((user) => {
          const events = getMemoryWeeklySummary(user.id);
          const medEvents = events.filter((event) => event.eventType === "medication");
          const sleepValues = events
            .map((event) => event.sleepHours)
            .filter((value): value is number => value !== null);
          const lastEvent = events[0]?.timestamp ?? null;

          return [
            user.id,
            {
              user_id: user.id,
              weekly_logs: String(events.length),
              adherence_score:
                medEvents.length > 0
                  ? (100 * medEvents.filter((event) => event.medicationTaken === true).length) /
                    medEvents.length
                  : null,
              avg_sleep_hours: sleepValues.length
                ? sleepValues.reduce((sum, value) => sum + value, 0) / sleepValues.length
                : null,
              last_event_at: lastEvent
            }
          ] as const;
        })
      );

  const patients = await Promise.all(
    users.map(async (user) => {
      const aggregate = aggregateByUser.get(user.id);
      const risk = await scoreUserRisk(user.id);
      const alert = await getLatestAlert(user.id);

      return {
        userId: user.id,
        fullName: user.full_name,
        age: user.age,
        carePlan: user.care_plan ?? "general",
        weeklyLogs: Number(aggregate?.weekly_logs ?? 0),
        adherenceScore: Math.round(aggregate?.adherence_score ?? 0),
        averageSleepHours: Number((aggregate?.avg_sleep_hours ?? 0).toFixed(1)),
        lastEventAt: aggregate?.last_event_at,
        risk,
        alert
      };
    })
  );

  return {
    patientCount: patients.length,
    highRiskCount: patients.filter((patient) => patient.risk.riskLevel === "high").length,
    activeAlertCount: patients.filter((patient) => patient.alert?.status === "active").length,
    acknowledgedAlertCount: patients.filter((patient) => patient.alert?.status === "acknowledged").length,
    resolvedAlertCount: patients.filter((patient) => patient.alert?.status === "resolved").length,
    patients
  };
}
