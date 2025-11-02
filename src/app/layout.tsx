import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "お笑いタイプ診断16",
  description:
    "4つの軸からあなたの“お笑いタイプ”を16分類で診断。直感的に答えるだけで、得意な笑いのスタイルが見えてくる！",
  openGraph: {
    title: "お笑いタイプ診断16",
    description:
      "4つの軸からあなたの“お笑いタイプ”を16分類で診断。直感的に答えるだけで、得意な笑いのスタイルが見えてくる！",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "お笑いタイプ診断16",
    description:
      "4つの軸からあなたの“お笑いタイプ”を16分類で診断。直感的に答えるだけで、得意な笑いのスタイルが見えてくる！",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-dvh flex flex-col">
          <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/70 backdrop-blur-sm dark:border-zinc-800 dark:bg-black/40">
            <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
              <a href="/" className="text-lg font-semibold">お笑いタイプ診断16</a>
              <nav className="text-sm text-zinc-600 dark:text-zinc-300">
                <a className="hover:underline" href="/quiz">診断をはじめる</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-zinc-200 dark:border-zinc-800">
            <div className="mx-auto max-w-4xl px-4 py-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
              <p>本サイトは参考サイトの構成をもとに独自に作成したオリジナルコンテンツです。</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
