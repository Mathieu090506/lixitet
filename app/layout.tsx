import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google"; // Premium fonts
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin", "vietnamese"], variable: '--font-playfair' });
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "Gieo Quẻ 2026 - Vạn Sự Như Ý",
  description: "Trò chơi gieo quẻ may mắn đầu xuân",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
