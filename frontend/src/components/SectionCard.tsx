import { StyleSheet, Text, View } from "react-native";

type SectionCardProps = {
  title: string;
  children: React.ReactNode;
};

export function SectionCard({ title, children }: SectionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 18, padding: 18, gap: 10 },
  title: { fontSize: 18, fontWeight: "700", color: "#17324f" }
});
