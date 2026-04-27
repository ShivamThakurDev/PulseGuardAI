import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { HealthLogPayload } from "../types/dashboard";

type QuickLogFormProps = {
  onSubmit: (payload: HealthLogPayload) => Promise<void>;
};

export function QuickLogForm({ onSubmit }: QuickLogFormProps) {
  const [eventType, setEventType] = useState<HealthLogPayload["eventType"]>("vitals");
  const [fullName, setFullName] = useState("Aarav Sharma");
  const [heartRate, setHeartRate] = useState("82");
  const [bloodGlucose, setBloodGlucose] = useState("118");
  const [sleepHours, setSleepHours] = useState("6.5");
  const [steps, setSteps] = useState("4200");
  const [symptomSeverity, setSymptomSeverity] = useState("3");
  const [medicationTaken, setMedicationTaken] = useState(true);

  async function handleSubmit() {
    await onSubmit({
      userId: "demo-user",
      fullName,
      age: 42,
      eventType,
      timestamp: new Date().toISOString(),
      heartRate: Number(heartRate),
      bloodGlucose: Number(bloodGlucose),
      sleepHours: Number(sleepHours),
      steps: Number(steps),
      symptomSeverity: Number(symptomSeverity),
      medicationTaken
    });
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Daily Log</Text>

      <View style={styles.segmentRow}>
        {(["vitals", "sleep", "activity", "medication", "symptom"] as const).map((option) => (
          <Pressable
            key={option}
            onPress={() => setEventType(option)}
            style={[styles.segment, eventType === option && styles.segmentActive]}
          >
            <Text style={[styles.segmentLabel, eventType === option && styles.segmentLabelActive]}>
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Patient name" />
      <TextInput style={styles.input} value={heartRate} onChangeText={setHeartRate} placeholder="Heart rate" keyboardType="numeric" />
      <TextInput style={styles.input} value={bloodGlucose} onChangeText={setBloodGlucose} placeholder="Blood glucose" keyboardType="numeric" />
      <TextInput style={styles.input} value={sleepHours} onChangeText={setSleepHours} placeholder="Sleep hours" keyboardType="numeric" />
      <TextInput style={styles.input} value={steps} onChangeText={setSteps} placeholder="Steps" keyboardType="numeric" />
      <TextInput style={styles.input} value={symptomSeverity} onChangeText={setSymptomSeverity} placeholder="Symptom severity (0-10)" keyboardType="numeric" />

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Medication taken</Text>
        <Switch value={medicationTaken} onValueChange={setMedicationTaken} />
      </View>

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonLabel}>Save Daily Log</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 18, padding: 18, gap: 12 },
  title: { fontSize: 18, fontWeight: "700", color: "#17324f" },
  segmentRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  segment: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#cbdde7",
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  segmentActive: { backgroundColor: "#17324f", borderColor: "#17324f" },
  segmentLabel: { color: "#4f6578", textTransform: "capitalize" },
  segmentLabelActive: { color: "#ffffff" },
  input: {
    borderWidth: 1,
    borderColor: "#d8e4ea",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#17324f"
  },
  switchRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  switchLabel: { color: "#4f6578" },
  button: { backgroundColor: "#19746b", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  buttonLabel: { color: "#ffffff", fontWeight: "700" }
});
