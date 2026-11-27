import { z } from "zod";
import { CATEGORIES, GALLERY_IDS } from "@/types/artifact";

const imageSourceSchema = z
  .string()
  .trim()
  .refine(
    (value) => value.startsWith("/") || /^https?:\/\//.test(value),
    "Use a path starting with / or an http(s) URL",
  );

export const artifactImageSchema = z.object({
  src: imageSourceSchema,
  alt: z.string().trim().min(5, "Describe the image in at least 5 characters").max(200),
  credit: z.string().trim().min(2, "Credit is required").max(200),
  sourceUrl: z.url("Enter a valid URL"),
  license: z.string().trim().min(2, "License is required").max(120),
});

export const artifactSchema = z.object({
  id: z
    .string()
    .trim()
    .min(3, "Id must be at least 3 characters")
    .max(60)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens only",
    ),
  name: z.string().trim().min(2, "Name is required").max(120),
  gallery: z.enum(GALLERY_IDS),
  period: z.string().trim().min(2, "Period is required").max(80),
  category: z.enum(CATEGORIES),
  origin: z.string().trim().min(2, "Origin is required").max(120),
  date: z.string().trim().min(2, "Date is required").max(60),
  yearSort: z
    .number({ error: "Enter a year as a whole number (negative for BCE)" })
    .int("Enter a whole number")
    .min(-10000)
    .max(2100),
  summary: z.string().trim().min(20, "Summary needs at least 20 characters").max(300),
  description: z
    .string()
    .trim()
    .min(50, "Description needs at least 50 characters")
    .max(2000),
  significance: z
    .string()
    .trim()
    .min(30, "Significance needs at least 30 characters")
    .max(1200),
  facts: z
    .array(z.string().trim().min(5, "Each fact needs at least 5 characters").max(300))
    .min(3, "Add at least 3 facts")
    .max(5, "Add at most 5 facts"),
  image: artifactImageSchema,
  model: z.string().trim().min(1).optional(),
  relatedIds: z.array(z.string().trim().min(1)).max(6),
  featured: z.boolean().optional(),
});

export const artifactsFileSchema = z.array(artifactSchema);

export type ArtifactInput = z.infer<typeof artifactSchema>;
