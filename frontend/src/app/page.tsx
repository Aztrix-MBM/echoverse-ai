"use client";

import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function LandingPage() {
  return (
    <Background>
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
    </Background>
  );
}
