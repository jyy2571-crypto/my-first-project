import type { ChatMessage } from "./types";
import { BuddyAvatar } from "./BuddyAvatar";

/**
 * Dialogue bubble — the design system's visual DNA.
 * yellow = child (right), white-bordered = buddy (left), pill = system notice.
 */
export function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.speaker === "system") {
    return (
      <div className="animate-bubble-in flex justify-center">
        <span className="rounded-full bg-surface-fill px-3 py-1 text-xs text-text-light">
          {message.text}
        </span>
      </div>
    );
  }

  const isChild = message.speaker === "child";

  return (
    <div
      className={`animate-bubble-in flex items-end gap-2 ${
        isChild ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {!isChild && <BuddyAvatar size={48} />}
      <div
        className={[
          "max-w-[78%] px-3 py-2 text-sm leading-relaxed",
          message.display ? "font-display" : "font-sans",
          isChild
            ? "rounded-[18px_4px_18px_18px] bg-pip-yellow text-text-standard"
            : "rounded-[4px_18px_18px_18px] border border-border-default bg-canvas text-text-standard",
        ].join(" ")}
      >
        {message.text}
      </div>
    </div>
  );
}
