"use client";

import { useState } from "react";
import { Microphone, PaperPlaneRight } from "@phosphor-icons/react";

/**
 * Bottom-fixed dialogue composer. Mic is display-only this sprint (P1);
 * tapping it surfaces a gentle fallback notice instead of recording.
 */
export function Composer({
  onSend,
  onMic,
  disabled,
}: {
  onSend: (text: string) => void;
  onMic: () => void;
  disabled?: boolean;
}) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (disabled) return;
    onSend(value);
    setValue("");
  };

  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <button
        type="button"
        onClick={onMic}
        disabled={disabled}
        aria-label="목소리로 말하기"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-light transition-colors duration-150 hover:bg-surface-fill disabled:opacity-40"
      >
        <Microphone size={20} />
      </button>

      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        placeholder="직접 말할래…"
        className="min-w-0 flex-1 rounded-[20px] bg-surface-fill px-4 py-2.5 text-base text-text-primary placeholder:text-text-lightest outline-none focus:ring-2 focus:ring-border-default disabled:opacity-40"
      />

      <button
        type="submit"
        disabled={disabled}
        aria-label="보내기"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-text-primary text-canvas transition-opacity duration-150 hover:opacity-90 disabled:opacity-40"
      >
        <PaperPlaneRight size={18} weight="fill" />
      </button>
    </form>
  );
}
