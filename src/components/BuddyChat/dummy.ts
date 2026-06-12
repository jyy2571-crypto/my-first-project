import type { MoodChip } from "./types";

/* Mockup placeholder — in the real flow this comes from S002 (아이 프로필). */
export const CHILD_NICKNAME = "민준";

export const GREETING = `${CHILD_NICKNAME}아, 안녕! 지금 기분 어때?`;

/* Child's-words chips, not diagnostic labels. Each maps to one warm 되묻기. */
export const MOOD_CHIPS: MoodChip[] = [
  {
    id: "excited",
    label: "들떠 있어",
    retort: "오, 좋은 기운이다. 그 기운 그대로 같이 가보자.",
  },
  {
    id: "stuck",
    label: "답답해",
    retort: "답답했구나. 천천히 말해줘, 내가 여기 있어.",
  },
  {
    id: "blank",
    label: "멍해",
    retort: "멍할 때 있지. 괜찮아, 같이 천천히 깨워보자.",
  },
  {
    id: "dunno",
    label: "잘 모르겠어",
    retort: "괜찮아, 잘 몰라도 돼. 같이 천천히 해보자.",
    isFallback: true,
  },
];

/* Free-text input gets one gentle generic 되묻기. */
export const FREE_INPUT_RETORT = "그랬구나. 말해줘서 고마워. 우리 같이 해보자.";

/* Empty send → still no pressure, fold into the default mission flow. */
export const EMPTY_INPUT_NUDGE = "괜찮아, 말 안 해도 돼. 같이 천천히 시작해보자.";

/* Voice button is display-only this sprint (P1). */
export const VOICE_NOTICE = "목소리로 말하는 건 곧 만들 거야. 지금은 글이나 칩으로 말해줘.";

export const FORWARD_CTA = "응, 같이 하자";
