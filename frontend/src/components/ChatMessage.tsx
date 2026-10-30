"use client";

import { Orbit } from "lucide-react";

interface ChatMessageProps {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="flex flex-col items-end">
        <div
          className="max-w-[78%] rounded-[26px] rounded-tr-md bg-[#846ef3] px-5 py-3.5 text-xs sm:text-[13px] leading-relaxed text-white shadow-md"
          style={{
            boxShadow:
              "0 8px 20px -4px rgba(132, 110, 243, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.3)",
          }}
        >
          <p className="whitespace-pre-wrap">{content}</p>
        </div>
        <span className="mt-1 text-[10px] text-[#8c839c] px-2">{timestamp}</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      {/* Avatar with glowing orbit */}
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#745df0] to-[#e88656] text-white shadow-sm mt-0.5">
        <Orbit className="h-3.5 w-3.5" />
      </div>

      <div className="flex flex-col items-start max-w-[80%]">
        <div
          className="rounded-[26px] rounded-tl-md border border-white/90 bg-white/90 px-5 py-3.5 text-xs sm:text-[13px] leading-relaxed text-[#1e1927] shadow-sm backdrop-blur-sm"
          style={{
            boxShadow:
              "0 10px 25px -5px rgba(112, 93, 145, 0.08), inset 0 2px 3px rgba(255, 255, 255, 0.95)",
          }}
        >
          <p className="whitespace-pre-wrap">{content}</p>
        </div>
        <span className="mt-1 text-[10px] text-[#8c839c] px-2">{timestamp}</span>
      </div>
    </div>
  );
}

