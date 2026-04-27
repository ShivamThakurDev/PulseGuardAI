type RecommendationInput = {
  riskLevel: "low" | "medium" | "high";
  reasonSignals: string[];
};

const actionMap: Record<string, string> = {
  missed_medication: "Confirm medication adherence now and log the result.",
  sleep_drop: "Prioritize a recovery sleep window tonight and avoid late exertion.",
  high_glucose: "Check blood glucose again within 2 hours and follow the care plan threshold.",
  symptom_spike: "Log symptom details and consider a clinician escalation if severity rises.",
  high_heart_rate: "Take a seated vitals recheck and reduce physical strain for the next few hours.",
  low_activity: "Do a light movement check-in if medically appropriate, or note fatigue as a symptom.",
  sustained_symptoms: "Schedule an additional monitoring check tomorrow morning.",
  baseline_monitoring: "Continue routine logging and maintain the current care plan."
};

export function buildRecommendations(input: RecommendationInput): string[] {
  const actions = input.reasonSignals
    .map((signal) => actionMap[signal])
    .filter((action): action is string => Boolean(action));

  if (input.riskLevel === "high") {
    actions.unshift("Escalate to a caregiver or clinician if readings continue to worsen.");
  }

  return Array.from(new Set(actions)).slice(0, 4);
}
