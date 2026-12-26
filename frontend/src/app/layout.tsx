import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EchoVerse — Every Choice Creates an Echo",
  description:
    "Explore different versions of you. Revisit. Rethink. Redefine.",
  icons: {
    icon: "/assets/echoverse-logo.jpg",
    shortcut: "/assets/echoverse-logo.jpg",
    apple: "/assets/echoverse-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#745df0]/20 selection:text-[#1e1927]">
        {children}
      </body>
    </html>
  );
}
