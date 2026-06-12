export type Speaker = "buddy" | "child" | "system";

export interface ChatMessage {
  id: string;
  speaker: Speaker;
  text: string;
  /** Render in Gowun Dodum (buddy's warmest lines). */
  display?: boolean;
}

export interface MoodChip {
  id: string;
  /** The child's own words shown on the chip and echoed into a yellow bubble. */
  label: string;
  /** Pip's single-turn 되묻기 — beside-you first, never a label. */
  retort: string;
  /** "잘 모르겠어" style fallback — eases straight into the default mission. */
  isFallback?: boolean;
}

export type ChatPhase = "asking" | "typing" | "answered";
