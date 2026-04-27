import { StyleSheet, Text, View } from "react-native";

type DashboardCardProps = {
  label: string;
  value: string;
  note: string;
};

export function DashboardCard({ label, value, note }: DashboardCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.note}>{note}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 18, padding: 18, gap: 6 },
  label: { textTransform: "uppercase", letterSpacing: 1.2, fontSize: 11, color: "#19746b", fontWeight: "700" },
  value: { fontSize: 30, fontWeight: "800", color: "#17324f" },
  note: { color: "#4f6578", lineHeight: 20 }
});
