"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  Trash2,
  Menu,
  X,
  Orbit,
  Sparkles,
  Paperclip,
  Mic,
  Share2,
  MoreHorizontal,
  Plus,
  Compass,
  Hourglass,
  AlertCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";
import { api, SessionResponse, ApiError } from "@/lib/api";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

type ErrorStateType =
  | "none"
  | "network_error"
  | "timeout_error"
  | "provider_error"
  | "rate_limit"
  | "session_expired"
  | "turn_limit";

function ChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("s");

  const [session, setSession] = useState<SessionResponse | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [activeError, setActiveError] = useState<ErrorStateType>("none");
  const [rateLimitCountdown, setRateLimitCountdown] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent]);

  useEffect(() => {
    if (!sessionId) {
      router.replace("/choose");
      return;
    }

    async function initChat() {
      try {
        const sessionData = await api.getSession(sessionId!);
        setSession(sessionData);

        const dbMessages = await api.getMessages(sessionId!);
        if (dbMessages && dbMessages.length > 0) {
          const formatted: ChatMessage[] = dbMessages.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            timestamp: m.created_at
              ? new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : "10:24 AM",
          }));
          setMessages(formatted);
        } else {
          // Initial greeting matching Mockup Screen 5 style
          const welcome: ChatMessage = {
            id: "welcome-init",
            role: "assistant",
            content: `Hey! I'm your alternate self from that other path. I've lived the choice you've been thinking about regarding ${sessionData.decision.toLowerCase()}. Feel free to ask me anything about how life unfolded here.`,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
          setMessages([welcome]);
        }
      } catch (err: unknown) {
        const apiErr = err as { code?: string };
        if (apiErr.code === "session_not_found" || apiErr.code === "http_404") {
          setActiveError("session_expired");
        } else {
          setActiveError("network_error");
        }
      }
    }

    initChat();
  }, [sessionId, router]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming || !sessionId) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsStreaming(true);
    setStreamingContent("");

    let streamBuffer = "";

    await api.streamChat(sessionId, trimmed, {
      onToken: (token: string) => {
        streamBuffer += token;
        setStreamingContent(streamBuffer);
      },
      onDone: (messageId: string) => {
        const assistantMsg: ChatMessage = {
          id: messageId || `assistant-${Date.now()}`,
          role: "assistant",
          content: streamBuffer.trim(),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setStreamingContent("");
        setIsStreaming(false);
      },
      onError: (err: ApiError) => {
        setIsStreaming(false);
        if (err.code === "session_turn_limit") {
          setActiveError("turn_limit");
        } else {
          setActiveError("network_error");
        }
      },
    });
  };

  const handleDeleteSession = async () => {
    if (!sessionId) return;
    try {
      await api.deleteSession(sessionId);
      setDeleteModalOpen(false);
      router.replace("/choose");
    } catch {
      setActiveError("network_error");
    }
  };

  return (
    <MockupBackground>
      <div className="flex h-[100dvh] w-full flex-col overflow-hidden p-3 md:p-6 lg:p-8 pt-16">
        {/* Main Glass Card Shell (Screen 5 Mockup Layout) */}
        <div className="glass-card relative flex h-full w-full flex-row overflow-hidden rounded-[36px] shadow-card">
          {/* Left Sidebar: "Your Journeys" (Exact Mockup Match) */}
          <aside className="hidden w-72 flex-col justify-between border-r border-white/60 bg-white/40 p-5 md:flex">
            <div>
              {/* Header */}
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-text-primary text-white">
                  <Orbit className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-medium text-text-primary">
                  Your Journeys
                </h3>
              </div>

              {/* + New Conversation Button */}
              <Link
                href="/choose"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-pill bg-cta-dark py-2.5 text-xs font-medium text-white shadow-sm hover:bg-cta-dark-hover transition-all"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New Conversation</span>
              </Link>

              {/* Recent Journeys List (Screen 5 Exact Match) */}
              <div className="mt-6 space-y-2">
                {/* Active Reality Item */}
                <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-2.5 shadow-sm border border-white/80">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-parallel/20 text-accent-parallel">
                    <Orbit className="h-4 w-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-xs font-semibold text-text-primary">
                      Future You - 2032
                    </p>
                    <span className="text-[10px] text-accent-parallel font-medium">
                      Active · Today
                    </span>
                  </div>
                </div>

                {/* Mocked previous journeys matching mockup screen 5 */}
                <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/40 transition-colors cursor-pointer">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fcedde] text-[#e88656]">
                    <Hourglass className="h-4 w-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-xs font-medium text-text-primary">
                      What if I chose Design?
                    </p>
                    <span className="text-[10px] text-text-tertiary">Dec 9</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/40 transition-colors cursor-pointer">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e4f6fc] text-[#38b6db]">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-xs font-medium text-text-primary">
                      My Younger Self
                    </p>
                    <span className="text-[10px] text-text-tertiary">Dec 8</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/40 transition-colors cursor-pointer">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fae8e0] text-[#e88656]">
                    <Orbit className="h-4 w-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-xs font-medium text-text-primary">
                      Startup Reality
                    </p>
                    <span className="text-[10px] text-text-tertiary">Dec 1</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/40 transition-colors cursor-pointer">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef0fc] text-[#745df0]">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-xs font-medium text-text-primary">
                      Moving Abroad
                    </p>
                    <span className="text-[10px] text-text-tertiary">Nov 24</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Links & Delete */}
            <div className="border-t border-white/50 pt-3 space-y-2">
              <Link
                href="/echo"
                className="flex w-full items-center justify-center gap-1.5 rounded-pill bg-white/70 py-2 text-[11px] font-semibold text-[#745df0] hover:bg-white border border-white/80 transition-colors"
              >
                <Sparkles className="h-3 w-3" />
                <span>View Echo Summary</span>
              </Link>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                className="flex w-full items-center justify-center gap-1.5 rounded-pill border border-red-200 bg-white/60 py-2 text-[11px] font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                <span>Delete my data</span>
              </button>
            </div>
          </aside>

          {/* Center Chat Area */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-white/30">
            {/* Top Chat Header (Exact Mockup Match) */}
            <div className="flex h-16 w-full items-center justify-between border-b border-white/60 bg-white/60 px-6 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => router.push("/choose")}
                  className="md:hidden text-text-secondary hover:text-text-primary"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                {/* Avatar with glowing orbit */}
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-accent-parallel to-accent-past text-white shadow-sm">
                  <Orbit className="h-4 w-4" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-sm font-semibold text-text-primary">
                      Future You - 2032
                    </h2>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Online
                    </span>
                  </div>
                  <p className="text-[10px] text-text-tertiary">
                    {session?.timeline_preview?.career || "Alternate Timeline"}
                  </p>
                </div>
              </div>

              {/* Action Icons & Fast Travel */}
              <div className="flex items-center gap-2 text-text-secondary">
                <Link
                  href="/timeline"
                  className="hidden sm:inline-flex rounded-pill bg-white/80 px-3 py-1 text-[11px] font-medium text-[#1e1927] hover:bg-white shadow-sm border border-white/70"
                >
                  Timeline
                </Link>
                <Link
                  href="/echo"
                  className="hidden sm:inline-flex rounded-pill bg-[#745df0] px-3 py-1 text-[11px] font-semibold text-white shadow-sm hover:opacity-90"
                >
                  Your Echo
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className="rounded-full p-2 hover:bg-white/80 transition-colors"
                  aria-label="Delete Session"
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </button>
              </div>
            </div>

            {/* Scrollable Chat Message Stream */}
            <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
              <div className="mx-auto max-w-2xl space-y-5">
                {messages.map((m) => {
                  const isUser = m.role === "user";

                  if (isUser) {
                    return (
                      <div key={m.id} className="flex flex-col items-end">
                        <div className="max-w-[78%] rounded-[24px] rounded-tr-md bg-[#846ef3] px-5 py-3 text-xs leading-relaxed text-white shadow-md">
                          <p className="whitespace-pre-wrap">{m.content}</p>
                        </div>
                        <span className="mt-1 text-[10px] text-text-tertiary px-1">
                          {m.timestamp}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={m.id} className="flex items-start gap-3">
                      {/* Avatar */}
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-accent-parallel to-accent-past text-white shadow-sm mt-0.5">
                        <Orbit className="h-3.5 w-3.5" />
                      </div>

                      <div className="flex flex-col items-start max-w-[80%]">
                        <div className="rounded-[24px] rounded-tl-md border border-white/80 bg-white/85 px-5 py-3 text-xs leading-relaxed text-text-primary shadow-sm backdrop-blur-sm">
                          <p className="whitespace-pre-wrap">{m.content}</p>
                        </div>
                        <span className="mt-1 text-[10px] text-text-tertiary px-1">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Streaming Assistant Node */}
                {isStreaming && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-accent-parallel to-accent-past text-white shadow-sm mt-0.5 animate-pulse">
                      <Orbit className="h-3.5 w-3.5" />
                    </div>
                    <div className="max-w-[80%] rounded-[24px] rounded-tl-md border border-white/80 bg-white/85 px-5 py-3 text-xs leading-relaxed text-text-primary shadow-sm">
                      <p className="whitespace-pre-wrap">
                        {streamingContent}
                        <span className="inline-block h-3 w-1.5 animate-pulse bg-accent-parallel ml-1 align-middle" />
                      </p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Error Notification Banner if any */}
            {activeError !== "none" && (
              <div className="mx-4 mb-2 rounded-2xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center justify-between">
                <span>The reality connection was interrupted. Please try again.</span>
                <button
                  type="button"
                  onClick={() => setActiveError("none")}
                  className="rounded-full bg-red-100 px-3 py-1 font-semibold text-red-800"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Bottom Floating Pill Input Bar (Exact Mockup Match) */}
            <div className="p-4 md:p-6 pt-0">
              <form
                onSubmit={handleSendMessage}
                className="mx-auto flex max-w-2xl items-center gap-3 rounded-pill border border-white/80 bg-white/90 px-4 py-2.5 shadow-card backdrop-blur-md"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  disabled={isStreaming}
                  className="flex-1 bg-transparent text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none"
                />

                <div className="flex items-center gap-2 text-text-tertiary">
                  <button
                    type="button"
                    className="p-1 hover:text-text-primary transition-colors"
                    aria-label="Attach"
                  >
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="p-1 hover:text-text-primary transition-colors"
                    aria-label="Voice input"
                  >
                    <Mic className="h-4 w-4" />
                  </button>
                </div>

                {/* Circular Purple Arrow Send Button (Exact Mockup Match) */}
                <button
                  type="submit"
                  disabled={!input.trim() || isStreaming}
                  className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-all duration-fast ${
                    input.trim() && !isStreaming
                      ? "bg-[#846ef3] text-white shadow-md hover:bg-[#725ae8] cursor-pointer hover:scale-105"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                  aria-label="Send"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card max-w-md rounded-[32px] p-6 text-left shadow-2xl"
              >
                <div className="flex items-center gap-2 text-red-600">
                  <Trash2 className="h-5 w-5" />
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    Delete My Data
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                  This will permanently erase this reality session and all messages from our database.
                </p>
                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeleteModalOpen(false)}
                    className="rounded-pill border border-gray-300 bg-white/80 px-4 py-2 text-xs font-medium text-text-primary hover:bg-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteSession}
                    className="rounded-pill bg-red-600 px-4 py-2 text-xs font-medium text-white shadow-md hover:bg-red-700"
                  >
                    Confirm Permanent Deletion
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </MockupBackground>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-[100dvh] bg-[#f7ede8]" />}>
      <ChatContent />
    </Suspense>
  );
}
