const AUDIO_FILES: Record<string, string> = {
  "rosetta-stone": "rosetta-stone",
  "tutankhamun-mask": "tutankhamun-mask",
  "papyrus-of-ani": "papyrus-of-ani",
  "nefertiti-bust": "bust-of-nefertiti",
  "dancing-girl": "dancing-girl",
  "priest-king": "priest-king",
  "pashupati-seal": "pashupati-seal",
  "great-bath": "great-bath",
  "iron-pillar-delhi": "iron-pillar",
  "chola-nataraja": "chola-nataraja",
  "qutb-minar": "qutb-minar",
  "harmandir-sahib": "harmandir-sahib",
  "golden-throne": "golden-throne",
  "guru-granth-sahib": "guru-granth-sahib",
};

export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5] as const;

export function getAudioSrc(artifactId: string): string | null {
  const file = AUDIO_FILES[artifactId];
  return file ? `/audio/${file}.mp3` : null;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
