import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | 오중록",
  description: "사용자 경험을 최우선으로 생각하는 Full Stack Developer의 포트폴리오입니다.",
  keywords: ["포트폴리오", "개발자", "웹 개발", "프론트엔드", "백엔드"],
  authors: [{ name: "오중록" }],
  openGraph: {
    title: "Portfolio | 오중록",
    description: "사용자 경험을 최우선으로 생각하는 Full Stack Developer의 포트폴리오입니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
