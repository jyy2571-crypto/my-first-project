import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

/*
 * S004 — 미션 제안 (placeholder).
 * This route is a minimal landing target so the S003 → S004 flow is real and
 * reviewable. The full mission screen is built in a later mockup-build pass.
 */
export default function MissionPage() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[30rem] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="rounded-full bg-surface-fill px-3 py-1 text-xs text-text-light">
        S004 · 미션 제안
      </span>
      <p className="font-display text-xl text-text-primary">
        여기서 딱 5분, 같이 할 일을 정할 거야.
      </p>
      <p className="text-sm text-text-secondary">
        이 화면은 다음 단계에서 만들어질 거예요.
      </p>
      <Link
        href="/chat"
        className="mt-2 inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-standard"
      >
        <ArrowLeft size={16} />
        대화로 돌아가기
      </Link>
    </div>
  );
}
