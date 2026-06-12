"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react";
import { BuddyAvatar } from "./BuddyAvatar";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { StateChips } from "./StateChips";
import { Composer } from "./Composer";
import {
  EMPTY_INPUT_NUDGE,
  FORWARD_CTA,
  FREE_INPUT_RETORT,
  GREETING,
  VOICE_NOTICE,
} from "./dummy";
import type { ChatMessage, ChatPhase, MoodChip } from "./types";

const RETORT_DELAY = 800;

let seq = 0;
const nextId = () => `m${seq++}`;

export function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextId(), speaker: "buddy", text: GREETING, display: true },
  ]);
  const [phase, setPhase] = useState<ChatPhase>("asking");
  const [voiceNoticeShown, setVoiceNoticeShown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollAnchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollAnchor.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, phase]);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const append = (msg: Omit<ChatMessage, "id">) =>
    setMessages((prev) => [...prev, { id: nextId(), ...msg }]);

  // child line (optional) → typing → buddy 되묻기 → answered (forward CTA reveals)
  const runTurn = (childText: string | null, retort: string) => {
    if (phase !== "asking") return;
    if (childText) append({ speaker: "child", text: childText });
    setPhase("typing");
    timer.current = setTimeout(() => {
      append({ speaker: "buddy", text: retort });
      setPhase("answered");
    }, RETORT_DELAY);
  };

  const handleChip = (chip: MoodChip) => runTurn(chip.label, chip.retort);

  const handleSend = (raw: string) => {
    const text = raw.trim();
    // Empty input still moves forward without pressure (fallback).
    if (!text) return runTurn(null, EMPTY_INPUT_NUDGE);
    runTurn(text, FREE_INPUT_RETORT);
  };

  const handleMic = () => {
    if (voiceNoticeShown) return;
    append({ speaker: "system", text: VOICE_NOTICE });
    setVoiceNoticeShown(true);
  };

  const answered = phase === "answered";

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[30rem] flex-col">
      {/* Buddy header */}
      <header className="flex items-center gap-2 border-b border-border-default px-4 py-3">
        <BuddyAvatar size={32} />
        <span className="font-display text-base text-text-primary">Pip</span>
      </header>

      {/* Conversation */}
      <main className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {phase === "typing" && <TypingIndicator />}
        <div ref={scrollAnchor} />
      </main>

      {/* Bottom area: chips (asking) → forward CTA (answered), then composer */}
      <footer className="space-y-3 border-t border-border-default px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        {!answered && (
          <StateChips onSelect={handleChip} disabled={phase === "typing"} />
        )}

        {answered && (
          <button
            type="button"
            onClick={() => router.push("/mission")}
            className="animate-fade-up flex w-full items-center justify-center gap-1.5 rounded-xl bg-pip-yellow px-5 py-3 text-base font-semibold text-text-standard transition-opacity duration-150 hover:opacity-95"
          >
            {FORWARD_CTA}
            <ArrowRight size={18} />
          </button>
        )}

        {!answered && (
          <Composer
            onSend={handleSend}
            onMic={handleMic}
            disabled={phase === "typing"}
          />
        )}
      </footer>
    </div>
  );
}
