import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RoboLab - Học robotics tương tác cho người mới bắt đầu",
  description:
    "Lộ trình học robotics từ con số 0 bằng tiếng Việt: bài học ngắn, bài kiểm tra có giải thích và phòng lab mô phỏng robot tương tác.",
  keywords: ["robotics", "học robotics", "người mới bắt đầu", "mô phỏng robot", "Next.js", "RoboLab"],
  authors: [{ name: "Vincentius-Vu" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "RoboLab - Học robotics cho người mới bắt đầu",
    description: "Bài học tiếng Việt + bài kiểm tra + phòng lab mô phỏng robot tương tác",
    siteName: "RoboLab",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
