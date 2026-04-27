import { StyleSheet, Text, View } from "react-native";

import { CaregiverOverviewResponse } from "../types/dashboard";

type CaregiverPatientCardProps = {
  patient: CaregiverOverviewResponse["patients"][number];
};

export function CaregiverPatientCard({ patient }: CaregiverPatientCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <Text style={styles.name}>{patient.fullName}</Text>
          <Text style={styles.meta}>
            {patient.carePlan} • {patient.weeklyLogs} weekly logs
          </Text>
        </View>
        <Text style={[styles.pill, styles[`pill_${patient.risk.riskLevel}` as const]]}>{patient.risk.riskLevel}</Text>
      </View>
      <Text style={styles.meta}>Adherence {patient.adherenceScore}% • Avg sleep {patient.averageSleepHours}h</Text>
      <Text style={styles.body}>{patient.risk.explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: "#d8e4ea", borderRadius: 14, padding: 14, gap: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  name: { fontSize: 16, fontWeight: "700", color: "#17324f" },
  meta: { color: "#4f6578" },
  body: { color: "#4f6578", lineHeight: 20 },
  pill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, overflow: "hidden", fontWeight: "700", textTransform: "capitalize" },
  pill_low: { backgroundColor: "#e5f6eb", color: "#156f49" },
  pill_medium: { backgroundColor: "#fff2d9", color: "#9a6200" },
  pill_high: { backgroundColor: "#fde3e3", color: "#a11c1c" }
});
