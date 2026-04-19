import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neural DOT Architecture Atlas",
  description:
    "An interactive English walkthrough of the lubricant recipe model architecture: fallback logic, tokenization, FiLM-conditioned transformer, multi-pooling, and mixture-of-experts outputs."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
