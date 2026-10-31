"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Orbit, Sparkles, Menu, X, ArrowRight, GitBranch, Layers } from "lucide-react";
import { FLAGS } from "@/lib/flags";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Choose Dimension", href: "/choose" },
    ...(FLAGS.ENABLE_TIMELINE ? [{ label: "Timeline", href: "/timeline" }] : []),
    ...(FLAGS.ENABLE_DASHBOARD ? [{ label: "Dashboard", href: "/dashboard" }] : []),
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="glass-panel mx-auto flex items-center justify-between rounded-full px-5 sm:px-7 py-3 transition-all duration-300">
        {/* Brand Logo & Aura */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] transition-transform duration-300 group-hover:scale-110">
            <Orbit className="h-4 w-4 animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight gradient-text-cosmic">
              EchoVerse
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 sm:gap-2 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/10 text-white shadow-sm font-semibold border border-white/15"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/choose"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 p-[1px] font-medium transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:scale-105 active:scale-95"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-[#0c0a17] px-4 py-1.5 text-xs text-white transition-colors group-hover:bg-opacity-80">
              <Sparkles className="h-3 w-3 text-purple-400" />
              <span>Enter Multiverse</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white md:hidden"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="glass-panel mt-2 rounded-3xl p-5 shadow-2xl flex flex-col gap-2 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10">
            <Link
              href="/choose"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-purple-600 py-2.5 text-xs font-semibold text-white shadow-lg shadow-purple-600/30"
            >
              <span>Enter Multiverse</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
