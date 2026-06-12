import { BuddyAvatar } from "./BuddyAvatar";

/** Loading state: buddy is composing the 되묻기 (three gentle dots). */
export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" aria-label="Pip이 말을 고르는 중" role="status">
      <BuddyAvatar size={36} />
      <div className="flex items-center gap-1 rounded-[4px_18px_18px_18px] border border-border-default bg-canvas px-3 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-text-light"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>
    </div>
  );
}
