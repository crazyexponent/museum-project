import { artifactSchema } from "@/lib/artifact-schema";
import { CATEGORIES, GALLERY_IDS } from "@/types/artifact";
import type { Artifact } from "@/types/artifact";

export interface ArtifactFormValues {
  id: string;
  name: string;
  gallery: string;
  category: string;
  period: string;
  origin: string;
  date: string;
  yearSort: string;
  summary: string;
  description: string;
  significance: string;
  facts: string;
  imageSrc: string;
  imageAlt: string;
  imageCredit: string;
  imageSourceUrl: string;
  imageLicense: string;
  model: string;
  relatedIds: string[];
  featured: boolean;
}

const IMAGE_FIELD_NAMES: Record<string, string> = {
  src: "imageSrc",
  alt: "imageAlt",
  credit: "imageCredit",
  sourceUrl: "imageSourceUrl",
  license: "imageLicense",
};

export const emptyArtifactValues: ArtifactFormValues = {
  id: "",
  name: "",
  gallery: GALLERY_IDS[0],
  category: CATEGORIES[0],
  period: "",
  origin: "",
  date: "",
  yearSort: "",
  summary: "",
  description: "",
  significance: "",
  facts: "",
  imageSrc: "",
  imageAlt: "",
  imageCredit: "",
  imageSourceUrl: "",
  imageLicense: "",
  model: "",
  relatedIds: [],
  featured: false,
};

export function artifactToValues(artifact: Artifact): ArtifactFormValues {
  return {
    id: artifact.id,
    name: artifact.name,
    gallery: artifact.gallery,
    category: artifact.category,
    period: artifact.period,
    origin: artifact.origin,
    date: artifact.date,
    yearSort: String(artifact.yearSort),
    summary: artifact.summary,
    description: artifact.description,
    significance: artifact.significance,
    facts: artifact.facts.join("\n"),
    imageSrc: artifact.image.src,
    imageAlt: artifact.image.alt,
    imageCredit: artifact.image.credit,
    imageSourceUrl: artifact.image.sourceUrl,
    imageLicense: artifact.image.license,
    model: artifact.model ?? "",
    relatedIds: artifact.relatedIds,
    featured: Boolean(artifact.featured),
  };
}

export function formDataToValues(formData: FormData): ArtifactFormValues {
  const text = (key: string) => String(formData.get(key) ?? "");
  return {
    id: text("id"),
    name: text("name"),
    gallery: text("gallery"),
    category: text("category"),
    period: text("period"),
    origin: text("origin"),
    date: text("date"),
    yearSort: text("yearSort"),
    summary: text("summary"),
    description: text("description"),
    significance: text("significance"),
    facts: text("facts"),
    imageSrc: text("imageSrc"),
    imageAlt: text("imageAlt"),
    imageCredit: text("imageCredit"),
    imageSourceUrl: text("imageSourceUrl"),
    imageLicense: text("imageLicense"),
    model: text("model"),
    relatedIds: formData.getAll("relatedIds").map(String),
    featured: formData.get("featured") === "on",
  };
}

export function valuesToCandidate(values: ArtifactFormValues): unknown {
  const yearText = values.yearSort.trim();
  return {
    id: values.id,
    name: values.name,
    gallery: values.gallery,
    period: values.period,
    category: values.category,
    origin: values.origin,
    date: values.date,
    yearSort: yearText === "" ? Number.NaN : Number(yearText),
    summary: values.summary,
    description: values.description,
    significance: values.significance,
    facts: values.facts
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    image: {
      src: values.imageSrc,
      alt: values.imageAlt,
      credit: values.imageCredit,
      sourceUrl: values.imageSourceUrl,
      license: values.imageLicense,
    },
    model: values.model.trim() === "" ? undefined : values.model,
    relatedIds: values.relatedIds,
    featured: values.featured ? true : undefined,
  };
}

export function validateArtifactValues(values: ArtifactFormValues) {
  const result = artifactSchema.safeParse(valuesToCandidate(values));
  if (result.success) return { data: result.data, fieldErrors: null };

  const fieldErrors: Record<string, string[]> = {};
  for (const issue of result.error.issues) {
    const [first, second] = issue.path;
    const key =
      first === "image"
        ? (IMAGE_FIELD_NAMES[String(second)] ?? "imageSrc")
        : String(first ?? "form");
    fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message];
  }
  return { data: null, fieldErrors };
}
