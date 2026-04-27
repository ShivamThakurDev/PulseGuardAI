import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import { CaregiverPatientCard } from "./src/components/CaregiverPatientCard";
import { DashboardCard } from "./src/components/DashboardCard";
import { QuickLogForm } from "./src/components/QuickLogForm";
import { SectionCard } from "./src/components/SectionCard";
import { SegmentToggle } from "./src/components/SegmentToggle";
import { useDashboard } from "./src/hooks/useDashboard";

export default function App() {
  const [mode, setMode] = useState<"patient" | "caregiver">("patient");
  const { dashboard, weeklySummary, caregiverOverview, isSaving, logHealthEvent } = useDashboard("demo-user");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>PulseGuard AI</Text>
        <Text style={styles.title}>Preventive Health Intelligence</Text>
        <Text style={styles.subtitle}>
          Mobile monitoring for risk forecasting, intervention guidance, and caregiver visibility.
        </Text>
        <SegmentToggle value={mode} onChange={setMode} />

        {mode === "patient" ? (
          <>
            <View style={styles.grid}>
              <DashboardCard
                label="Health Stability"
                value={dashboard ? String(dashboard.summary.stabilityScore) : "--"}
                note="Composite score based on recent vitals, sleep, and symptoms."
              />
              <DashboardCard
                label="Adherence"
                value={dashboard ? `${dashboard.summary.adherenceScore}%` : "--"}
                note="Medication and logging consistency over the last week."
              />
              <DashboardCard
                label="Risk Forecast"
                value={dashboard ? `${Math.round(dashboard.risk.riskProbability * 100)}%` : "--"}
                note="Predicted deterioration risk in the next 24-72 hours."
              />
              <DashboardCard
                label="Weekly Logs"
                value={dashboard ? `${dashboard.summary.weeklyLogs}` : "--"}
                note="Number of captured health events in the last 7 days."
              />
            </View>

            <QuickLogForm onSubmit={logHealthEvent} />
            {isSaving ? <Text style={styles.helper}>Saving health log and refreshing scored views...</Text> : null}

            <SectionCard title="Current Risk">
              <Text style={styles.riskPill}>{dashboard?.risk.riskLevel ?? "loading"}</Text>
              <Text style={styles.bodyText}>{dashboard?.risk.explanation ?? "Waiting for backend score..."}</Text>
            </SectionCard>

            <SectionCard title="Recommended Actions">
              {(dashboard?.risk.recommendedActions ?? []).map((action) => (
                <Text key={action} style={styles.listItem}>
                  • {action}
                </Text>
              ))}
            </SectionCard>

            <SectionCard title="Weekly Summary">
              {(weeklySummary?.highlights ?? []).map((highlight) => (
                <Text key={highlight} style={styles.listItem}>
                  • {highlight}
                </Text>
              ))}
              {weeklySummary?.trend.slice(-3).map((entry) => (
                <Text key={entry.day} style={styles.bodyText}>
                  {entry.day}: adherence {entry.adherenceScore}% • sleep {entry.averageSleepHours}h • symptoms {entry.averageSymptomSeverity}/10
                </Text>
              ))}
            </SectionCard>
          </>
        ) : (
          <>
            <View style={styles.grid}>
              <DashboardCard
                label="Patients"
                value={caregiverOverview ? `${caregiverOverview.patientCount}` : "--"}
                note="Tracked patients visible to the caregiver dashboard."
              />
              <DashboardCard
                label="High Risk"
                value={caregiverOverview ? `${caregiverOverview.highRiskCount}` : "--"}
                note="Patients currently scoring in the high-risk band."
              />
            </View>

            <SectionCard title="Caregiver Overview">
              {(caregiverOverview?.patients ?? []).map((patient) => (
                <CaregiverPatientCard key={patient.userId} patient={patient} />
              ))}
            </SectionCard>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4fbff" },
  content: { padding: 24, gap: 18 },
  eyebrow: { textTransform: "uppercase", letterSpacing: 1.5, color: "#19746b", fontWeight: "700" },
  title: { fontSize: 34, fontWeight: "800", color: "#17324f" },
  subtitle: { fontSize: 15, lineHeight: 22, color: "#4f6578" },
  grid: { gap: 12 },
  helper: { color: "#19746b", fontWeight: "600" },
  riskPill: {
    alignSelf: "flex-start",
    backgroundColor: "#dff6eb",
    color: "#12724d",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    overflow: "hidden",
    textTransform: "capitalize",
    fontWeight: "700"
  },
  bodyText: { color: "#4f6578", lineHeight: 22 },
  listItem: { color: "#4f6578", lineHeight: 22 }
});
