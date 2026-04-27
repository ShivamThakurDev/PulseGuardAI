import {
  CaregiverOverviewResponse,
  DashboardResponse,
  HealthLogPayload,
  WeeklySummaryResponse
} from "../types/dashboard";

const apiBaseUrl =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";

export async function fetchDashboard(userId: string): Promise<DashboardResponse> {
  const response = await fetch(`${apiBaseUrl}/dashboard/${userId}`);
  if (!response.ok) {
    throw new Error("Failed to load dashboard");
  }

  return response.json();
}

export async function fetchRiskScore(userId: string): Promise<DashboardResponse["risk"]> {
  const response = await fetch(`${apiBaseUrl}/risk/${userId}/score`);
  if (!response.ok) {
    throw new Error("Failed to load risk score");
  }

  return response.json();
}

export async function fetchWeeklySummary(userId: string): Promise<WeeklySummaryResponse> {
  const response = await fetch(`${apiBaseUrl}/users/${userId}/weekly-summary`);
  if (!response.ok) {
    throw new Error("Failed to load weekly summary");
  }

  return response.json();
}

export async function fetchCaregiverOverview(): Promise<CaregiverOverviewResponse> {
  const response = await fetch(`${apiBaseUrl}/caregiver/overview`);
  if (!response.ok) {
    throw new Error("Failed to load caregiver overview");
  }

  return response.json();
}

export async function submitHealthLog(payload: HealthLogPayload): Promise<DashboardResponse> {
  const response = await fetch(`${apiBaseUrl}/health-logs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to submit health log");
  }

  const result = await response.json();
  return result.dashboard;
}
