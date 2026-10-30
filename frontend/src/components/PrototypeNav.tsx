"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Eye, X, ChevronDown, ChevronUp } from "lucide-react";

export function PrototypeNav() {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const screens = [
    { num: 1, label: "Landing", href: "/" },
    { num: 2, label: "Choose Dimension", href: "/choose" },
    { num: 3, label: "Setup", href: "/setup" },
    { num: 4, label: "Reality Gen", href: "/reality" },
    { num: 5, label: "Chat", href: "/chat" },
    { num: 6, label: "Echo Summary", href: "/echo" },
    { num: 7, label: "Timeline", href: "/timeline" },
    { num: 8, label: "Dashboard", href: "/dashboard" },
  ];

  return (
    <>
      {/* Floating Top Prototype Bar */}
      <div className="fixed top-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 rounded-pill border border-white/80 bg-white/85 px-3 py-1.5 text-xs shadow-lg backdrop-blur-md transition-all">
        <button
          type="button"
          onClick={() => setMinimized(!minimized)}
          className="flex items-center gap-1 font-semibold text-[#1e1927] hover:text-[#745df0] px-1"
          title="Toggle Navigation Bar"
        >
          <span className="h-2 w-2 rounded-full bg-[#745df0] animate-pulse" />
          <span className="text-[11px] font-bold tracking-tight">EchoVerse Board</span>
          {minimized ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
        </button>

        {!minimized && (
          <div className="flex items-center gap-1 border-l border-black/10 pl-2">
            {screens.map((s) => {
              const isActive =
                s.href === "/" ? pathname === "/" : pathname.startsWith(s.href);

              return (
                <Link
                  key={s.num}
                  href={s.href}
                  className={`rounded-pill px-2.5 py-1 text-[11px] font-medium transition-all ${
                    isActive
                      ? "bg-[#1b1625] text-white shadow-sm font-semibold"
                      : "text-[#5a5268] hover:bg-white/80 hover:text-[#1e1927]"
                  }`}
                >
                  <span className="opacity-60 mr-1">{s.num}.</span>
                  {s.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="ml-1 flex items-center gap-1 rounded-pill bg-gradient-to-r from-[#745df0] to-[#e88656] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
            >
              <Eye className="h-3 w-3" />
              <span>Reference Mockup</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal with Full Reference UI Board */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#745df0]" />
                <h3 className="font-display text-sm font-semibold text-[#1e1927]">
                  EchoVerse: Alternate Reality Journey UI Board (Reference Mockup)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto p-4 flex justify-center bg-[#f7ede8]">
              <div className="relative w-full max-w-4xl h-[560px]">
                <Image
                  src="/assets/reference/mockup-reference-v1.png"
                  alt="Reference Mockup Board"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

