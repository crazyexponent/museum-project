export const GALLERY_IDS = [
  "ancient-egypt",
  "indus-valley",
  "medieval-india",
  "sikh-heritage",
] as const;

export const CATEGORIES = [
  "Sculpture",
  "Jewellery",
  "Inscription",
  "Architecture",
  "Manuscript",
  "Seal",
  "Weapon",
  "Coin",
  "Pottery",
  "Furniture",
] as const;

export type GalleryId = (typeof GALLERY_IDS)[number];
export type Category = (typeof CATEGORIES)[number];

export interface ArtifactImage {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  license: string;
}

export interface Artifact {
  id: string;
  name: string;
  gallery: GalleryId;
  period: string;
  category: Category;
  origin: string;
  date: string;
  yearSort: number;
  summary: string;
  description: string;
  significance: string;
  facts: string[];
  image: ArtifactImage;
  model?: string;
  relatedIds: string[];
  featured?: boolean;
}
