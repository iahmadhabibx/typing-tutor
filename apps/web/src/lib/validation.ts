import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  display_name: z.string().min(1).max(120),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const attemptSchema = z.object({
  exercise_id: z.string().min(1),
  lesson_id: z.string().min(1),
  wpm: z.number().min(0),
  gross_wpm: z.number().min(0),
  accuracy: z.number().min(0).max(100),
  correct_chars: z.number().int().min(0),
  incorrect_chars: z.number().int().min(0),
  duration_ms: z.number().int().min(0),
  mastered: z.boolean(),
});
