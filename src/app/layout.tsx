import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Newsreader,
  Noto_Sans_JP,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans-en",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISHIKEN LEXICON — by C³ Creators | 好奇心から生まれた言葉のギャラリー",
  description:
    "FIVE、AI Square、MAI、T2W、Explorarityなど、人生哲学・認知・AI技術・創造を横断する独自概念のポートフォリオ兼、生きている概念辞典。Keep Touching Childlike.",
  keywords: [
    "ISHIKEN LEXICON",
    "C³ Creators",
    "FIVE",
    "T2W",
    "MAI",
    "AI Square",
    "Explorarity",
    "Keep Touching Childlike",
  ],
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('ishiken-lexicon-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansJp.variable} ${jetbrainsMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23111827'/%3E%3Cpath d='M18 24L32 16L46 24V40L32 48L18 40Z' fill='none' stroke='%2338BDF8' stroke-width='3'/%3E%3Cpath d='M18 24L32 32L46 24M32 32V48' fill='none' stroke='%23FBBF24' stroke-width='2.5'/%3E%3C/svg%3E"
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-sky-200 selection:text-slate-900 dark:selection:bg-sky-800 dark:selection:text-white">
        {children}
      </body>
    </html>
  );
}
