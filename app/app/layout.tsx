import type { Metadata } from "next";
import { Inter_Tight, Noto_Sans_JP } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NWA Coding Lab — 業種別・模写コーディング練習",
  description:
    "クラウドワークス案件を見据えた28課題。業種×難易度マトリクスで、実案件に直結するコーディングスキルを身につけよう。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${interTight.variable} ${notoSansJP.variable}`}
    >
      <body className="m-0 p-0 overflow-x-hidden">
        <Header />
        <main className="m-0 p-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
