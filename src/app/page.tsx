import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/*
 * Temporary entry placeholder. The real entry (S001 회원가입 → S002 아이 프로필)
 * is not built yet; this gives reviewers a way into the S003 버디 대화 화면.
 */
export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[30rem] flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-display text-2xl text-text-primary">
        막막한 순간, 딱 5분을 같이.
      </p>
      <p className="text-sm text-text-secondary">
        Pip 목업 — 지금은 버디 대화 화면(S003)부터 볼 수 있어요.
      </p>
      <Link
        href="/chat"
        className="inline-flex items-center gap-1.5 rounded-xl bg-pip-yellow px-5 py-3 text-base font-semibold text-text-standard transition-opacity duration-150 hover:opacity-95"
      >
        버디랑 시작하기
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
