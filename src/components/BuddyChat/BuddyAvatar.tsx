/**
 * Pip buddy placeholder — a calm rounded-square (12px) seedling face.
 * Per docs/mockups/plan.md the character is a simple shape placeholder this
 * sprint; refined illustration/motion is later work.
 */
export function BuddyAvatar({ size = 40 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-surface-elevated border border-border-default"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        width={size * 0.6}
        height={size * 0.6}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-text-standard"
      >
        {/* tiny sprout */}
        <path d="M12 6.5c0-1.2-.9-2.2-2.1-2.2" className="text-success" />
        {/* eyes */}
        <circle cx="9" cy="13" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="15" cy="13" r="0.9" fill="currentColor" stroke="none" />
        {/* gentle smile */}
        <path d="M9.5 16.2c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" />
      </svg>
    </span>
  );
}
