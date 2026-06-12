import type { MoodChip } from "./types";
import { MOOD_CHIPS } from "./dummy";

/**
 * Mood chips in the child's own words. Neutral bordered pills (not the yellow
 * accent) — the single sparse accent is reserved for the forward CTA.
 */
export function StateChips({
  onSelect,
  disabled,
}: {
  onSelect: (chip: MoodChip) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {MOOD_CHIPS.map((chip) => (
        <button
          key={chip.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(chip)}
          className="rounded-full border border-border-default bg-canvas px-4 py-2 text-sm text-text-standard transition-colors duration-150 hover:bg-surface-elevated active:bg-surface-fill disabled:opacity-40"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
