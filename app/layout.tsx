import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CityPulse | 发现身边的精彩线下活动",
  description: "提供近期最优质的线下展演、运动户外、艺术市集信息",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>
        <Navbar />
        <div className="pt-16"> {/* 为固定导航栏留出空间 */}
          {children}
        </div>
        {/* 这里未来可以加 Footer */}
      </body>
    </html>
  );
}