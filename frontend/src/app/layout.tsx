import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EchoVerse AI — Every Choice Creates an Echo",
  description:
    "EchoVerse lets you explore a parallel version of your life, reflect on one decision, and leave with a personal Echo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] bg-bg text-text antialiased selection:bg-accent-parallel/30 selection:text-text">
        {children}
      </body>
    </html>
  );
}
