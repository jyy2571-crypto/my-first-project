import type { Metadata } from "next";
import "./globals.css";
import { Agentation } from "agentation";
import { DeviceFrame } from "@/components/DeviceFrame";

export const metadata: Metadata = {
  title: "Pip — 막막한 순간, 딱 5분을 같이",
  description: "막막한 순간, 딱 5분을 같이 시작하는 친구 Pip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="antialiased">
      <head>
        {/* Pretendard (everyday UI) + Gowun Dodum (buddy's warm moments) per docs/DESIGN.md.
            Loaded via CDN so the build never blocks on font fetching. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full bg-surface-fill">
        <DeviceFrame>{children}</DeviceFrame>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
