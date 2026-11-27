import type { GalleryId } from "@/types/artifact";

export interface Gallery {
  id: GalleryId;
  name: string;
  tagline: string;
  description: string;
}

export const GALLERIES: Record<GalleryId, Gallery> = {
  "ancient-egypt": {
    id: "ancient-egypt",
    name: "Ancient Egypt",
    tagline: "Gold, papyrus and the language of the pharaohs",
    description:
      "Three thousand years of royal power, ritual and writing along the Nile, from the masks of the dead to the stone that unlocked hieroglyphs.",
  },
  "indus-valley": {
    id: "indus-valley",
    name: "Indus Valley Civilization",
    tagline: "The planned cities of the Bronze Age",
    description:
      "Seals, bronzes and brick-built public works from Mohenjo-daro, one of the world's earliest urban civilizations.",
  },
  "medieval-india": {
    id: "medieval-india",
    name: "Medieval India",
    tagline: "Iron, bronze and towers of victory",
    description:
      "Metallurgy, devotion and monumental architecture that shaped the landscape of early and medieval India.",
  },
  "sikh-heritage": {
    id: "sikh-heritage",
    name: "Sikh Heritage",
    tagline: "Scripture, sanctuary and sovereignty",
    description:
      "The sacred centre at Amritsar, the compilation of the Sikh scripture and the court of the Sikh Empire in Lahore.",
  },
};

export const GALLERY_LIST: Gallery[] = Object.values(GALLERIES);

export function getGallery(id: GalleryId): Gallery {
  return GALLERIES[id];
}
