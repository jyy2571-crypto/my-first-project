/**
 * Pip buddy — a small sprout-doll character (씨앗에서 자란 새싹 친구 인형).
 * Soft plush body + a green sprout + a gentle face. Flat and neutral so the
 * single yellow accent stays reserved for the CTA (docs/DESIGN.md sparse-accent
 * rule). Colors come from design tokens via CSS variables; the figure scales
 * with `size` through the viewBox. Refined illustration/motion is later work.
 */
export function BuddyAvatar({ size = 44 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-end justify-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* sprout */}
        <path
          d="M24 15 V9"
          stroke="var(--color-success)"
          strokeWidth={2.2}
        />
        <path
          d="M24 11 C 19 5 13.5 8 16.5 12.5 C 19 14 22 13 24 11 Z"
          fill="var(--color-success)"
        />
        <path
          d="M24 11 C 29 5 34.5 8 31.5 12.5 C 29 14 26 13 24 11 Z"
          fill="var(--color-success)"
        />

        {/* arms + feet (peek out from behind the body) */}
        <ellipse cx="11" cy="32" rx="3.6" ry="4.6" fill="var(--color-surface-fill)" stroke="var(--color-border-default)" strokeWidth={1.5} />
        <ellipse cx="37" cy="32" rx="3.6" ry="4.6" fill="var(--color-surface-fill)" stroke="var(--color-border-default)" strokeWidth={1.5} />
        <ellipse cx="18.5" cy="44" rx="3.6" ry="2.6" fill="var(--color-surface-fill)" stroke="var(--color-border-default)" strokeWidth={1.5} />
        <ellipse cx="29.5" cy="44" rx="3.6" ry="2.6" fill="var(--color-surface-fill)" stroke="var(--color-border-default)" strokeWidth={1.5} />

        {/* plush body */}
        <ellipse cx="24" cy="30" rx="13" ry="15" fill="var(--color-surface-fill)" stroke="var(--color-border-default)" strokeWidth={1.5} />

        {/* face */}
        <circle cx="19.6" cy="28.5" r="1.7" fill="var(--color-text-standard)" />
        <circle cx="28.4" cy="28.5" r="1.7" fill="var(--color-text-standard)" />
        <path
          d="M20.6 33 Q24 35.6 27.4 33"
          stroke="var(--color-text-standard)"
          strokeWidth={1.6}
        />
      </svg>
    </span>
  );
}
