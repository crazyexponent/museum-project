import type { GalleryId } from "@/types/artifact";

export type ChapterTheme = "egypt" | "indus" | "medieval" | "sikh";

export interface ChapterStory {
  title: string;
  text: string;
}

export interface Chapter {
  id: GalleryId;
  numeral: string;
  theme: ChapterTheme;
  title: string;
  span: string;
  epigraph: string;
  epigraphSource: string;
  introduction: string[];
  timeline: { year: string; event: string }[];
  stories: ChapterStory[];
  facts: string[];
  heroArtifactId: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: "ancient-egypt",
    numeral: "I",
    theme: "egypt",
    title: "Ancient Egypt",
    span: "c. 3100 BCE – 30 BCE",
    epigraph: "To speak the name of the dead is to make him live again.",
    epigraphSource: "An Egyptian belief",
    introduction: [
      "For three thousand years a single river shaped a single civilization. Each summer the Nile flooded, and each autumn it left behind black silt that fed the fields. From that rhythm grew a kingdom of pharaohs, priests and scribes.",
      "The Egyptians built tombs to outlast time, painted books to guide the dead, and carved their decrees in stone. What survives of them is not only gold and monument, but a written language that took the modern world nearly two millennia to read again.",
    ],
    timeline: [
      { year: "c. 3100 BCE", event: "Upper and Lower Egypt are united under one crown" },
      { year: "c. 2560 BCE", event: "The Great Pyramid of Giza is completed" },
      { year: "c. 1345 BCE", event: "Akhenaten and Nefertiti rule from Amarna" },
      { year: "196 BCE", event: "The decree of Memphis is carved in three scripts" },
      { year: "30 BCE", event: "Egypt becomes a province of Rome" },
    ],
    stories: [
      {
        title: "The boy who became a god",
        text: "Tutankhamun took the throne as a child and died young, around 1323 BCE. His tomb in the Valley of the Kings escaped the robbers who emptied almost every other royal burial. When Howard Carter opened it in 1922, the gold mask still lay over the king's face.",
      },
      {
        title: "Weighing the heart",
        text: "In the Book of the Dead, the heart of the deceased is set on a scale against the feather of Maat, the principle of truth. A heart made heavy by wrongdoing would be devoured. The scribe Ani had this scene painted so that his own heart would pass.",
      },
      {
        title: "A key made of stone",
        text: "By late antiquity, no one could read hieroglyphs. Then in 1799 soldiers found a slab carrying the same decree in three scripts. Jean-François Champollion used the Greek to unlock the rest, and Egypt began to speak again.",
      },
    ],
    facts: [
      "Egyptian scribes wrote on papyrus, made from the pith of a reed that grew along the Nile.",
      "Hieroglyphs could be written left to right, right to left or top to bottom; the direction faced by the figures shows how to read them.",
      "The Egyptians had one of the earliest known solar calendars, with a year of 365 days.",
    ],
    heroArtifactId: "tutankhamun-mask",
  },
  {
    id: "indus-valley",
    numeral: "II",
    theme: "indus",
    title: "Indus Valley Civilization",
    span: "c. 3300 – 1300 BCE",
    epigraph: "A city that planned its streets four and a half thousand years ago.",
    epigraphSource: "On Mohenjo-daro",
    introduction: [
      "Along the Indus and its tributaries, in what is now Pakistan and north-west India, a Bronze Age people built some of the first planned cities in the world. Mohenjo-daro, Harappa and Dholavira rose in baked brick, with straight streets and covered drains.",
      "They traded as far as Mesopotamia, weighed goods in standard units and stamped their wares with seals. Yet their script has never been deciphered, so the Indus people still speak to us only through the objects they left behind.",
    ],
    timeline: [
      { year: "c. 3300 BCE", event: "Early Harappan villages and towns take shape" },
      { year: "c. 2600 BCE", event: "The mature phase begins; great cities rise" },
      { year: "1922", event: "Excavation begins at Mohenjo-daro" },
      { year: "c. 1900 BCE", event: "Cities decline as rivers shift and trade fades" },
      { year: "c. 1300 BCE", event: "The late Harappan settlements are abandoned" },
    ],
    stories: [
      {
        title: "A dancer in bronze",
        text: "Cast by the lost-wax method, the small bronze Dancing Girl stands with one hand on her hip and her arm covered in bangles. Her ease and confidence, shaped four and a half thousand years ago, still feels startlingly alive.",
      },
      {
        title: "The tank in the citadel",
        text: "At the heart of Mohenjo-daro sits the Great Bath, a pool lined with fine brick and sealed with bitumen. Steps lead down at either end. Whether for ritual or for civic life, nothing like it survives from so early.",
      },
      {
        title: "Writing no one can read",
        text: "More than four thousand Indus seals have been found, each carrying a short line of signs and often an animal such as a bull or unicorn-like beast. The signs remain undeciphered, and the mystery is part of why the seals fascinate us.",
      },
    ],
    facts: [
      "Many houses at Mohenjo-daro had their own bathing rooms and drains linked to covered street sewers.",
      "Indus bricks were made in a consistent ratio, which suggests shared standards across distant cities.",
      "Indus-style seals have been found in Mesopotamia, evidence of long-distance trade.",
    ],
    heroArtifactId: "dancing-girl",
  },
  {
    id: "medieval-india",
    numeral: "III",
    theme: "medieval",
    title: "Medieval India",
    span: "c. 400 – 1500 CE",
    epigraph: "Metal that does not rust, bronze that dances, a tower that touches the sky.",
    epigraphSource: "On the marvels of the age",
    introduction: [
      "After the great empires of antiquity, India entered an age of regional kingdoms, temple building and new ideas. Gupta craftsmen perfected metallurgy, Chola kings cast bronze for their temples, and the sultans of Delhi raised towers of red sandstone.",
      "These centuries layered cultures one over another. Sanskrit, Persian and regional languages met in court and market, and the monuments they left behind carry that meeting in their stone, their iron and their inscriptions.",
    ],
    timeline: [
      { year: "c. 400 CE", event: "The iron pillar is raised in the Gupta age" },
      { year: "c. 850 CE", event: "The Chola dynasty rises in southern India" },
      { year: "c. 1050 CE", event: "Chola bronze casting reaches its height" },
      { year: "1199 CE", event: "Construction of the Qutb Minar begins in Delhi" },
      { year: "1526 CE", event: "The Mughal era begins at Panipat" },
    ],
    stories: [
      {
        title: "The pillar that would not rust",
        text: "Standing in Delhi for about sixteen centuries, the wrought-iron pillar has endured monsoon after monsoon with little corrosion. A thin protective layer on its surface is thought to be the secret, the work of a metalworker whose name is lost.",
      },
      {
        title: "Shiva in a ring of fire",
        text: "Chola bronzes were cast one at a time by the lost-wax method, then carried in temple processions. In the Nataraja, Shiva dances creation and destruction within a circle of flames, one foot lifted, one planted on a dwarf of ignorance.",
      },
      {
        title: "A tower of victory",
        text: "Begun in 1199, the Qutb Minar climbs in fluted storeys of red sandstone, bands of Arabic calligraphy wrapped around each level. Later rulers added to it, so the tower records the work of many hands across generations.",
      },
    ],
    facts: [
      "The Chola navy and traders carried Indian culture across the Bay of Bengal to South-East Asia.",
      "Chola bronze workers followed iconographic rules laid down in ancient texts, yet each image was shaped by the individual artist.",
      "The Qutb complex includes the Quwwat-ul-Islam mosque, one of the earliest in India.",
    ],
    heroArtifactId: "chola-nataraja",
  },
  {
    id: "sikh-heritage",
    numeral: "IV",
    theme: "sikh",
    title: "Sikh Heritage",
    span: "1469 – 1849 CE",
    epigraph: "There is one Creator; truth is His name.",
    epigraphSource: "Mool Mantar, Guru Granth Sahib",
    introduction: [
      "Sikhism began in Punjab with Guru Nanak, born in 1469, who taught devotion to one God, honest labour, sharing with others and equality among all people. Nine Gurus followed him, shaping a faith, a scripture and a community.",
      "From the sacred pool at Amritsar to the court at Lahore, Sikh heritage joins spiritual depth with a tradition of service and courage. Its treasures include the scripture that is revered as a living Guru and the sanctuary that welcomes people of every background.",
    ],
    timeline: [
      { year: "1469", event: "Guru Nanak is born at Talwandi, present-day Nankana Sahib" },
      { year: "1604", event: "The Adi Granth is installed at Harmandir Sahib" },
      { year: "1699", event: "Guru Gobind Singh founds the Khalsa" },
      { year: "1801", event: "Ranjit Singh is proclaimed Maharaja at Lahore" },
      { year: "1849", event: "The Sikh Empire is annexed by the British" },
    ],
    stories: [
      {
        title: "A door open on four sides",
        text: "Guru Arjan built Harmandir Sahib in a sacred pool and placed it lower than the surrounding ground, so that visitors descend to enter. Its four doors face four directions, welcoming people of every faith and background.",
      },
      {
        title: "The eternal Guru",
        text: "Guru Arjan compiled the Adi Granth in 1604, gathering hymns of the Sikh Gurus alongside verses of saints from different traditions. In 1708 Guru Gobind Singh declared the scripture the eternal Guru of the Sikhs, the Guru Granth Sahib.",
      },
      {
        title: "A throne in the shape of a lotus",
        text: "Made in Lahore for Maharaja Ranjit Singh, the golden throne is covered in gold sheet and shaped like a lotus blossom. Ranjit Singh ruled from a court famed for its skilled craftsmen, its tolerance and its wealth.",
      },
    ],
    facts: [
      "The Guru Ka Langar at Harmandir Sahib serves a free meal to tens of thousands of visitors every day.",
      "The Guru Granth Sahib is written in the Gurmukhi script and is arranged by raga, the musical mode of each hymn.",
      "The upper floors of Harmandir Sahib were gilded in the early nineteenth century under Maharaja Ranjit Singh.",
    ],
    heroArtifactId: "harmandir-sahib",
  },
];

export function getChapter(id: GalleryId): Chapter {
  return CHAPTERS.find((chapter) => chapter.id === id) ?? CHAPTERS[0];
}
