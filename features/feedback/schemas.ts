import { z } from "zod";

export const feedbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(60, "Keep your name under 60 characters"),
  email: z.email("Enter a valid email address").max(120),
  rating: z
    .number({ error: "Choose a rating" })
    .int("Choose a rating")
    .min(1, "Choose a rating")
    .max(5, "Choose a rating"),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters")
    .max(1000, "Keep your message under 1000 characters"),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;
