import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ShopNext",
    template: "%s | ShopNext",
  },
  description: "精選 3C 科技商品，快速到貨。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-100 mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-zinc-400">
            <span>© 2025 ShopNext</span>
            <span>隱私權政策 · 退換貨說明 · 聯絡我們</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
