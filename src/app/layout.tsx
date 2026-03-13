import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mascot Video Generator",
  description: "Generate pixel-art mascot videos with lip sync from your audio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
