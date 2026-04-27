import { query } from "../db";
import { HealthLogInput } from "../schemas/health";
import { addMemoryHealthEvent, isDatabaseAvailable } from "../store";

export async function createHealthEvent(payload: HealthLogInput) {
  const adherenceStatus =
    payload.eventType === "medication"
      ? payload.medicationTaken
        ? "taken"
        : "missed"
      : null;

  if (!isDatabaseAvailable()) {
    addMemoryHealthEvent(payload);
    return;
  }

  await query(
    `
      insert into health_events (
        user_id,
        event_type,
        event_time,
        heart_rate,
        blood_glucose,
        systolic_bp,
        diastolic_bp,
        sleep_hours,
        steps,
        symptom_severity,
        medication_taken,
        stress_level,
        adherence_status
      )
      values ($1, $2, $3::timestamptz, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    `,
    [
      payload.userId,
      payload.eventType,
      payload.timestamp,
      payload.heartRate ?? null,
      payload.bloodGlucose ?? null,
      payload.systolicBp ?? null,
      payload.diastolicBp ?? null,
      payload.sleepHours ?? null,
      payload.steps ?? null,
      payload.symptomSeverity ?? null,
      payload.medicationTaken ?? null,
      payload.stressLevel ?? null,
      adherenceStatus
    ]
  );
}
