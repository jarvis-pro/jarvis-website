import type { Metadata } from "next"
import {
  Cormorant_Garamond,
  Geist_Mono,
  Inter,
  Noto_Serif_SC,
} from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// 标题：Cormorant Garamond 负责拉丁字母与数字，中文字形回落到 Noto Serif SC
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
})

const notoSerifSC = Noto_Serif_SC({
  weight: ["400", "500"],
  variable: "--font-noto-serif-sc",
  preload: false,
})

// 正文：Inter + 系统中文黑体
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

// 图注、编号等元信息
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth antialiased",
        cormorant.variable,
        notoSerifSC.variable,
        inter.variable,
        geistMono.variable
      )}
    >
      <body>
        <ThemeProvider defaultTheme="light">{children}</ThemeProvider>
      </body>
    </html>
  )
}
