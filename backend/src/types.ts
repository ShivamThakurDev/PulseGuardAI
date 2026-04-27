export type UserProfile = {
  id: string;
  fullName: string;
  age?: number;
  carePlan?: string;
};

export type DashboardSummary = {
  stabilityScore: number;
  adherenceScore: number;
  last7DayAvgSleep: number;
  weeklyLogs: number;
};

export type RiskResponse = {
  userId: string;
  riskLevel: "low" | "medium" | "high";
  riskProbability: number;
  explanation: string;
  reasonSignals: string[];
  recommendedActions: string[];
  featureSnapshot: Record<string, number | string>;
};

export type WeeklySummaryResponse = {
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
  generatedAt: string;
};

export type AlertStatus = "active" | "acknowledged" | "resolved";

export type AlertCase = {
  id: string;
  userId: string;
  status: AlertStatus;
  riskLevel: "low" | "medium" | "high";
  riskProbability: number;
  reasonSignals: string[];
  summary: string;
  createdAt: string;
  updatedAt: string;
  acknowledgedAt: string | null;
  resolvedAt: string | null;
};
