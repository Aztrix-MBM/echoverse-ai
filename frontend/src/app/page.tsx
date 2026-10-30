"use client";

import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function LandingPage() {
  return (
    <Background>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-3 sm:p-6 md:p-8 lg:p-10 pt-16">
        <Navbar />
        <Hero />
      </div>
    </Background>
  );
}
