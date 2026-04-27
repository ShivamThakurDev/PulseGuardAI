import { z } from "zod";

export const healthLogSchema = z.object({
  userId: z.string(),
  fullName: z.string().min(2).optional(),
  age: z.number().int().min(1).max(120).optional(),
  eventType: z.enum(["vitals", "medication", "symptom", "activity", "sleep"]),
  timestamp: z.string(),
  heartRate: z.number().int().optional(),
  bloodGlucose: z.number().optional(),
  systolicBp: z.number().int().optional(),
  diastolicBp: z.number().int().optional(),
  sleepHours: z.number().optional(),
  steps: z.number().int().optional(),
  symptomSeverity: z.number().min(0).max(10).optional(),
  medicationTaken: z.boolean().optional(),
  stressLevel: z.number().min(0).max(10).optional()
});

export type HealthLogInput = z.infer<typeof healthLogSchema>;
