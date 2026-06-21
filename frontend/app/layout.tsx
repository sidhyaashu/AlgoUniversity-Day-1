import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Product Intelligence Engine",
  description:
    "Upload a product image and instantly get AI-generated category, description, keywords, and similar product suggestions powered by CLIP and BLIP.",
  keywords: ["AI", "product classification", "e-commerce", "CLIP", "BLIP", "image analysis"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ background: "#0a0a0f" }}>
      <body style={{ margin: 0, background: "#0a0a0f" }}>{children}</body>
    </html>
  );
}
