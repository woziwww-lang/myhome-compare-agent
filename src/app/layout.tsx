import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyHome Compare Agent",
  description: "Japanese home-buying property comparison agent"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
