"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Orbit, Sparkles, Menu, X, ArrowRight } from "lucide-react";
import { FLAGS } from "@/lib/flags";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Dimensions", href: "/choose" },
    ...(FLAGS.ENABLE_TIMELINE ? [{ label: "Timeline", href: "/timeline" }] : []),
    ...(FLAGS.ENABLE_DASHBOARD ? [{ label: "Dashboard", href: "/dashboard" }] : []),
  ];

  return (
    <header className="fixed top-3 left-0 right-0 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="mx-auto flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0b0914]/95 px-4 sm:px-6 py-2.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-tr from-violet-600/30 to-indigo-500/20 text-violet-200 transition-transform duration-200 group-hover:scale-105">
            <Orbit className="h-4 w-4" />
          </div>
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
            Echo<span className="text-violet-300">Verse</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-white/[0.08] text-white border border-white/[0.10]"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center">
          <Link
            href="/choose"
            className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/15 px-3.5 py-1.5 text-xs font-medium text-violet-100 transition-colors duration-150 hover:border-violet-400/50 hover:bg-violet-500/25 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            <span>Enter Multiverse</span>
            <ArrowRight className="h-3 w-3 text-violet-300 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white md:hidden"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mt-2 rounded-2xl border border-white/10 bg-[#0b0914]/98 p-4 shadow-2xl flex flex-col gap-1.5 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-white/10">
            <Link
              href="/choose"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-600/25 py-2.5 text-xs font-semibold text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span>Enter Multiverse</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
