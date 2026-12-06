import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "ATELIER — Premium Menswear & Tailoring",
  description:
    "Discover a world where timeless elegance meets modern sophistication. Explore our carefully curated collection of premium menswear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
