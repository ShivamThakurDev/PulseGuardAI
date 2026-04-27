import { Router } from "express";

import { healthLogSchema } from "./schemas/health";
import { getLatestAlert, updateAlertStatus } from "./services/alertService";
import { getCaregiverOverview } from "./services/caregiverService";
import { getDashboard } from "./services/dashboardService";
import { createHealthEvent } from "./services/healthEventService";
import { scoreUserRisk } from "./services/scoringService";
import { ensureUser } from "./services/userService";
import { getStoredWeeklySummary } from "./services/weeklySummaryPersistenceService";
import { getWeeklySummary } from "./services/weeklySummaryService";

export const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

router.get("/api/dashboard/:userId", async (req, res) => {
  const { userId } = req.params;
  const dashboard = await getDashboard(userId);
  res.json(dashboard);
});

router.get("/api/risk/:userId", async (req, res) => {
  res.json(await scoreUserRisk(req.params.userId));
});

router.get("/api/risk/:userId/score", async (req, res) => {
  res.json(await scoreUserRisk(req.params.userId));
});

router.get("/api/users/:userId/weekly-summary", async (req, res) => {
  res.json(await getWeeklySummary(req.params.userId));
});

router.get("/api/users/:userId/weekly-summary/stored", async (req, res) => {
  const stored = await getStoredWeeklySummary(req.params.userId);
  if (!stored) {
    return res.status(404).json({ error: "No stored weekly summary found." });
  }

  res.json(stored);
});

router.get("/api/caregiver/overview", async (_req, res) => {
  res.json(await getCaregiverOverview());
});

router.get("/api/alerts/:userId", async (req, res) => {
  res.json(await getLatestAlert(req.params.userId));
});

router.post("/api/alerts/:userId/acknowledge", async (req, res) => {
  res.json(await updateAlertStatus(req.params.userId, "acknowledged"));
});

router.post("/api/alerts/:userId/resolve", async (req, res) => {
  res.json(await updateAlertStatus(req.params.userId, "resolved"));
});

router.post("/api/health-logs", async (req, res) => {
  const parsed = healthLogSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }

  await ensureUser({
    id: parsed.data.userId,
    fullName: parsed.data.fullName ?? "Mobile Patient",
    age: parsed.data.age,
    carePlan: "general"
  });
  await createHealthEvent(parsed.data);
  const dashboard = await getDashboard(parsed.data.userId);

  return res.status(202).json({
    message: "Health log accepted for ingestion",
    payload: parsed.data,
    dashboard
  });
});
