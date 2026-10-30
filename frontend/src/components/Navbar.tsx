"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Orbit, Menu, X, ArrowRight } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Journey", href: "/choose" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-full clay-pill px-6 sm:px-8 py-3 z-30 transition-all">
      {/* Brand Logo & Text */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#745df0] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
          <Orbit className="h-4 w-4" />
        </div>
        <span className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#1e1927]">
          EchoVerse
        </span>
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden items-center gap-8 text-xs font-medium text-[#5a5268] md:flex">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={`transition-colors hover:text-[#745df0] ${
                isActive ? "text-[#1e1927] font-semibold" : ""
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Right Desktop CTA Button */}
      <div className="hidden sm:flex items-center gap-3">
        <Link
          href="/choose"
          className="rounded-full bg-white px-5 py-2 text-xs font-medium text-[#1e1927] shadow-sm border border-white/90 transition-all hover:bg-white/90 hover:shadow hover:scale-105 active:scale-95"
          style={{
            boxShadow:
              "0 4px 12px rgba(112, 93, 145, 0.1), inset 0 1px 2px rgba(255, 255, 255, 1)",
          }}
        >
          Get Started
        </Link>
      </div>

      {/* Mobile Hamburger Toggle Button */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#1e1927] shadow-sm md:hidden"
        aria-label="Toggle navigation menu"
      >
        {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-14 left-0 right-0 rounded-3xl clay-surface p-5 shadow-2xl flex flex-col gap-3 md:hidden z-50">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-[#1e1927] hover:bg-white/60 rounded-xl transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-black/5">
            <Link
              href="/choose"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-[#1b1625] py-2.5 text-xs font-semibold text-white shadow-md"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
