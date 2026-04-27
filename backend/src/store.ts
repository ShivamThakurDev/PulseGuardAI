import { HealthLogInput } from "./schemas/health";
import { AlertCase, UserProfile, WeeklySummaryResponse } from "./types";

type MemoryHealthEvent = {
  userId: string;
  eventType: HealthLogInput["eventType"];
  timestamp: string;
  heartRate: number | null;
  bloodGlucose: number | null;
  systolicBp: number | null;
  diastolicBp: number | null;
  sleepHours: number | null;
  steps: number | null;
  symptomSeverity: number | null;
  medicationTaken: boolean | null;
  stressLevel: number | null;
};

const users = new Map<string, UserProfile>();
const healthEvents: MemoryHealthEvent[] = [];
const alertCases = new Map<string, AlertCase>();
const weeklySummaries = new Map<string, WeeklySummaryResponse>();

let databaseAvailable = true;

export function setDatabaseAvailability(value: boolean) {
  databaseAvailable = value;
}

export function isDatabaseAvailable() {
  return databaseAvailable;
}

export function upsertMemoryUser(user: UserProfile): UserProfile {
  const normalized = {
    id: user.id,
    fullName: user.fullName?.trim() || "Demo Patient",
    age: user.age,
    carePlan: user.carePlan?.trim() || "general"
  };
  users.set(normalized.id, normalized);
  return normalized;
}

export function listMemoryUsers(): UserProfile[] {
  return Array.from(users.values());
}

export function addMemoryHealthEvent(payload: HealthLogInput) {
  healthEvents.push({
    userId: payload.userId,
    eventType: payload.eventType,
    timestamp: payload.timestamp,
    heartRate: payload.heartRate ?? null,
    bloodGlucose: payload.bloodGlucose ?? null,
    systolicBp: payload.systolicBp ?? null,
    diastolicBp: payload.diastolicBp ?? null,
    sleepHours: payload.sleepHours ?? null,
    steps: payload.steps ?? null,
    symptomSeverity: payload.symptomSeverity ?? null,
    medicationTaken: payload.medicationTaken ?? null,
    stressLevel: payload.stressLevel ?? null
  });
}

export function getMemoryHealthEvents(userId: string): MemoryHealthEvent[] {
  return healthEvents
    .filter((event) => event.userId === userId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function getMemoryWeeklySummary(userId: string) {
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return getMemoryHealthEvents(userId).filter(
    (event) => new Date(event.timestamp).getTime() >= cutoff
  );
}

export function getLatestMemoryAlert(userId: string): AlertCase | null {
  return alertCases.get(userId) ?? null;
}

export function setMemoryAlert(alert: AlertCase) {
  alertCases.set(alert.userId, alert);
}

export function updateMemoryAlert(alert: AlertCase) {
  alertCases.set(alert.userId, alert);
}

export function getMemoryStoredWeeklySummary(userId: string): WeeklySummaryResponse | null {
  return weeklySummaries.get(userId) ?? null;
}

export function setMemoryStoredWeeklySummary(userId: string, summary: WeeklySummaryResponse) {
  weeklySummaries.set(userId, summary);
}
