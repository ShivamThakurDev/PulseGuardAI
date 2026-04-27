import { useEffect, useState } from "react";

import {
  fetchCaregiverOverview,
  fetchDashboard,
  fetchRiskScore,
  fetchWeeklySummary,
  submitHealthLog
} from "../services/api";
import {
  CaregiverOverviewResponse,
  DashboardResponse,
  HealthLogPayload,
  WeeklySummaryResponse
} from "../types/dashboard";

export function useDashboard(userId: string) {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [weeklySummary, setWeeklySummary] = useState<WeeklySummaryResponse | null>(null);
  const [caregiverOverview, setCaregiverOverview] = useState<CaregiverOverviewResponse | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    void refreshAll();
    async function refreshAll() {
      try {
        const [dashboardData, riskData, weeklyData, caregiverData] = await Promise.all([
          fetchDashboard(userId),
          fetchRiskScore(userId),
          fetchWeeklySummary(userId),
          fetchCaregiverOverview()
        ]);
        setDashboard({ ...dashboardData, risk: riskData });
        setWeeklySummary(weeklyData);
        setCaregiverOverview(caregiverData);
      } catch {
        setDashboard(null);
        setWeeklySummary(null);
        setCaregiverOverview(null);
      }
    }
  }, [userId]);

  async function logHealthEvent(payload: HealthLogPayload) {
    setIsSaving(true);
    try {
      await submitHealthLog(payload);
      const [dashboardData, riskData, weeklyData, caregiverData] = await Promise.all([
        fetchDashboard(userId),
        fetchRiskScore(userId),
        fetchWeeklySummary(userId),
        fetchCaregiverOverview()
      ]);
      setDashboard({ ...dashboardData, risk: riskData });
      setWeeklySummary(weeklyData);
      setCaregiverOverview(caregiverData);
    } finally {
      setIsSaving(false);
    }
  }

  return { dashboard, weeklySummary, caregiverOverview, isSaving, logHealthEvent };
}
