export interface DashboardResponse {
  userId: string;
  summary: {
    stabilityScore: number;
    adherenceScore: number;
    last7DayAvgSleep: number;
    weeklyLogs: number;
  };
  risk: {
    userId: string;
    riskLevel: "low" | "medium" | "high";
    riskProbability: number;
    explanation: string;
    reasonSignals: string[];
    recommendedActions: string[];
    featureSnapshot: Record<string, number | string>;
  };
}

export interface WeeklySummaryResponse {
  userId: string;
  trend: Array<{
    day: string;
    adherenceScore: number;
    averageSleepHours: number;
    averageSymptomSeverity: number;
    eventCount: number;
  }>;
  totals: {
    averageAdherenceScore: number;
    averageSleepHours: number;
    averageSymptomSeverity: number;
    daysTracked: number;
  };
  highlights: string[];
}

export interface CaregiverOverviewResponse {
  patientCount: number;
  highRiskCount: number;
  patients: Array<{
    userId: string;
    fullName: string;
    age: number | null;
    carePlan: string;
    weeklyLogs: number;
    adherenceScore: number;
    averageSleepHours: number;
    lastEventAt: string | null;
    risk: DashboardResponse["risk"];
  }>;
}

export interface HealthLogPayload {
  userId: string;
  fullName?: string;
  age?: number;
  eventType: "vitals" | "medication" | "symptom" | "activity" | "sleep";
  timestamp: string;
  heartRate?: number;
  bloodGlucose?: number;
  systolicBp?: number;
  diastolicBp?: number;
  sleepHours?: number;
  steps?: number;
  symptomSeverity?: number;
  medicationTaken?: boolean;
  stressLevel?: number;
}
