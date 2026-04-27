import { Pressable, StyleSheet, Text, View } from "react-native";

type SegmentToggleProps = {
  value: "patient" | "caregiver";
  onChange: (value: "patient" | "caregiver") => void;
};

export function SegmentToggle({ value, onChange }: SegmentToggleProps) {
  return (
    <View style={styles.row}>
      {(["patient", "caregiver"] as const).map((option) => (
        <Pressable
          key={option}
          onPress={() => onChange(option)}
          style={[styles.segment, value === option && styles.segmentActive]}
        >
          <Text style={[styles.label, value === option && styles.labelActive]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
  segment: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#cbdde7",
    backgroundColor: "#ffffff"
  },
  segmentActive: { backgroundColor: "#17324f", borderColor: "#17324f" },
  label: { textTransform: "capitalize", color: "#4f6578", fontWeight: "600" },
  labelActive: { color: "#ffffff" }
});
