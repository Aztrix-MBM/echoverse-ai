"use client";

import { useState } from "react";
import { Paperclip, Mic, ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSendMessage,
  disabled = false,
  placeholder = "Type your question...",
}: ChatInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSendMessage(trimmed);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-white/90 bg-white/95 px-5 py-2.5 shadow-[0_12px_32px_-6px_rgba(112,89,145,0.18)] backdrop-blur-md transition-all focus-within:shadow-[0_15px_36px_-4px_rgba(116,93,240,0.25)]"
      style={{
        boxShadow:
          "0 12px 32px -6px rgba(112, 89, 145, 0.18), inset 0 2px 3px rgba(255, 255, 255, 1)",
      }}
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 bg-transparent text-xs sm:text-[13px] text-[#1e1927] placeholder:text-[#8c839c] focus:outline-none"
      />

      <div className="flex items-center gap-2 text-[#8c839c]">
        {/* Paperclip */}
        <button
          type="button"
          className="rounded-full p-1.5 hover:bg-black/5 hover:text-[#1e1927] transition-colors"
          title="Attach note"
        >
          <Paperclip className="h-4 w-4" />
        </button>

        {/* Microphone */}
        <button
          type="button"
          className="rounded-full p-1.5 hover:bg-black/5 hover:text-[#1e1927] transition-colors"
          title="Voice input"
        >
          <Mic className="h-4 w-4" />
        </button>

        {/* Purple Circular Arrow Up Button */}
        <button
          type="submit"
          disabled={!text.trim() || disabled}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
            text.trim() && !disabled
              ? "bg-[#745df0] text-white shadow-md hover:bg-[#6046e8] hover:scale-105 active:scale-95"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
          title="Send message"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

