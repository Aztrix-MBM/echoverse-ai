"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Send,
  Trash2,
  Menu,
  X,
  Orbit,
  Sparkles,
  AlertCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
import { CosmicBackground } from "@/components/CosmicBackground";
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
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [activeError, setActiveError] = useState<ErrorStateType>("none");
  const [rateLimitCountdown, setRateLimitCountdown] = useState(0);
  const [showDevPanel, setShowDevPanel] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, isTyping]);

  // Load session & restore message history from database (Step 7 DoD)
  useEffect(() => {
    if (!sessionId) {
      router.replace("/choose");
      return;
    }

    async function initChat() {
      try {
        const sessionData = await api.getSession(sessionId!);
        setSession(sessionData);

        // Fetch persisted messages from database
        const dbMessages = await api.getMessages(sessionId!);
        if (dbMessages && dbMessages.length > 0) {
          const formatted: ChatMessage[] = dbMessages.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            timestamp: m.created_at
              ? new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : "",
          }));
          setMessages(formatted);
        } else {
          // If fresh session with 0 messages, show initial greeting hook (File 2 B3)
          const welcome: ChatMessage = {
            id: "welcome-init",
            role: "assistant",
            content: `I've been thinking about ${sessionData.decision.toLowerCase()}. In this timeline, taking that alternate leap changed everything about my path. What part of that choice lingers most for you?`,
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

  // Rate limit countdown timer
  useEffect(() => {
    if (rateLimitCountdown <= 0) return;
    const interval = setInterval(() => {
      setRateLimitCountdown((prev) => {
        if (prev <= 1) {
          if (activeError === "rate_limit") setActiveError("none");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [rateLimitCountdown, activeError]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming || activeError === "rate_limit" || !sessionId) return;

    if (trimmed.length > 2000) return;

    // Optimistically add user message to list
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setIsTyping(true);
    setIsStreaming(true);
    setStreamingContent("");
    setActiveError("none");

    let streamBuffer = "";

    await api.streamChat(sessionId, trimmed, {
      onToken: (token: string) => {
        setIsTyping(false);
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
        setIsTyping(false);
      },
      onError: (err: ApiError) => {
        setIsStreaming(false);
        setIsTyping(false);
        if (err.code === "session_turn_limit" || err.code === "http_409") {
          setActiveError("turn_limit");
        } else if (err.code === "session_not_found" || err.code === "http_404") {
          setActiveError("session_expired");
        } else if (err.code === "rate_limited" || err.code === "http_429") {
          setActiveError("rate_limit");
          setRateLimitCountdown(60);
        } else {
          setActiveError("network_error");
        }
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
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

  const triggerErrorState = (type: ErrorStateType) => {
    setActiveError(type);
    if (type === "rate_limit") {
      setRateLimitCountdown(60);
    }
  };

  return (
    <CosmicBackground>
      <div className="flex h-[100dvh] w-full flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-14 w-full flex-shrink-0 items-center justify-between border-b border-surface-border bg-bg-elev/90 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/choose"
              className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel rounded-sm px-1.5 py-1"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Exit</span>
            </Link>

            <div className="h-4 w-px bg-surface-border" />

            <div className="flex items-center gap-2">
              <Orbit className="h-4 w-4 text-accent-parallel" />
              <span className="text-xs font-medium text-text">
                Parallel <span className="text-text-muted font-normal">· Alternate Self</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Dev Simulator Trigger */}
            <button
              type="button"
              onClick={() => setShowDevPanel((p) => !p)}
              className="rounded border border-surface-border bg-surface px-2 py-1 text-[11px] text-text-muted hover:text-text"
            >
              Dev Errors
            </button>

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              className="lg:hidden rounded border border-surface-border bg-surface p-1.5 text-text-muted hover:text-text"
              aria-label="Toggle Reality Information"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            {/* Delete My Data Action */}
            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded border border-surface-border bg-surface px-2.5 py-1 text-xs text-text-muted hover:text-danger hover:border-danger/40 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Delete my data</span>
            </button>
          </div>
        </header>

        {/* Dev Error State Simulator Toolbar */}
        {showDevPanel && (
          <div className="flex flex-wrap items-center gap-2 border-b border-surface-border bg-bg-elev px-4 py-2 text-xs">
            <span className="font-mono text-text-muted">Section 11 Dev Simulator:</span>
            <button
              type="button"
              onClick={() => triggerErrorState("network_error")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              Connection Interrupted
            </button>
            <button
              type="button"
              onClick={() => triggerErrorState("timeout_error")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              LLM Timeout
            </button>
            <button
              type="button"
              onClick={() => triggerErrorState("provider_error")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              Provider Error
            </button>
            <button
              type="button"
              onClick={() => triggerErrorState("rate_limit")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              Rate Limited (429)
            </button>
            <button
              type="button"
              onClick={() => triggerErrorState("session_expired")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              Expired / 404
            </button>
            <button
              type="button"
              onClick={() => triggerErrorState("turn_limit")}
              className="rounded bg-surface px-2 py-0.5 text-text hover:bg-accent-parallel/20"
            >
              Turn Limit (409)
            </button>
            <button
              type="button"
              onClick={() => setActiveError("none")}
              className="rounded bg-accent-parallel/20 px-2 py-0.5 text-accent-parallel hover:bg-accent-parallel/30"
            >
              Reset
            </button>
          </div>
        )}

        {/* Main Body (Sidebar + Chat Area) */}
        <div className="relative flex flex-1 overflow-hidden">
          {/* Desktop Left Sidebar (≥ 1024px) */}
          <aside className="hidden lg:flex w-72 flex-col justify-between border-r border-surface-border bg-bg-elev/40 p-6 overflow-y-auto">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-parallel">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Locked Trajectory</span>
              </div>

              {session ? (
                <div className="mt-4 space-y-4 text-xs">
                  <div>
                    <span className="text-text-muted">Pivotal Decision</span>
                    <p className="mt-1 font-medium text-text leading-relaxed">
                      {session.decision}
                    </p>
                  </div>

                  <div>
                    <span className="text-text-muted">Alternate Career</span>
                    <p className="mt-1 font-medium text-text leading-relaxed">
                      {session.timeline_preview?.career}
                    </p>
                  </div>

                  <div>
                    <span className="text-text-muted">Setting</span>
                    <p className="mt-1 font-medium text-text leading-relaxed">
                      {session.timeline_preview?.city_or_setting}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 text-xs text-text-muted">Loading trajectory...</div>
              )}
            </div>

            <div className="pt-4 border-t border-surface-border text-[11px] text-text-muted/70 leading-relaxed">
              Reflective space. The alternate self cannot know what your actual life became.
            </div>
          </aside>

          {/* Mobile / Tablet Collapsible Drawer (< 1024px) */}
          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="absolute inset-y-0 left-0 z-30 w-72 border-r border-surface-border bg-bg-elev p-6 shadow-2xl lg:hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                    <span className="text-xs font-mono uppercase tracking-wider text-accent-parallel">
                      Alternate Reality Details
                    </span>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="text-text-muted hover:text-text"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {session && (
                    <div className="mt-4 space-y-4 text-xs">
                      <div>
                        <span className="text-text-muted">Pivotal Decision</span>
                        <p className="mt-1 font-medium text-text">{session.decision}</p>
                      </div>
                      <div>
                        <span className="text-text-muted">Alternate Career</span>
                        <p className="mt-1 font-medium text-text">{session.timeline_preview?.career}</p>
                      </div>
                      <div>
                        <span className="text-text-muted">Setting</span>
                        <p className="mt-1 font-medium text-text">{session.timeline_preview?.city_or_setting}</p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setDeleteModalOpen(true);
                  }}
                  className="w-full rounded border border-danger/40 bg-surface py-2 text-xs text-danger"
                >
                  Delete this session
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center Chat Feed Area */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
            {/* Scrollable Message List */}
            <div
              className="flex-1 overflow-y-auto px-4 py-6 md:px-8"
              aria-live="polite"
              aria-atomic="false"
            >
              <div className="mx-auto max-w-2xl space-y-6">
                {messages.map((m) => {
                  const isUser = m.role === "user";

                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      {/* Speaker Label */}
                      <span className="mb-1 text-[11px] font-mono tracking-wider uppercase text-text-muted">
                        {isUser ? "You" : "Your Other Self"}
                      </span>

                      {/* Chat Bubble */}
                      <div
                        className={`group relative max-w-[85%] rounded-md px-4 py-3 text-sm leading-relaxed transition-all duration-fast ${
                          isUser
                            ? "bg-bg-elev text-text border border-surface-border rounded-tr-none"
                            : "panel-glass text-text border-l-2 border-l-accent-parallel rounded-tl-none"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{m.content}</p>

                        {/* Hover / Tap Timestamp */}
                        <span className="mt-1.5 block text-[10px] text-text-muted/60 text-right opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus:opacity-100">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Active Streaming Node (Step 7 SSE) */}
                {isStreaming && (
                  <div className="flex flex-col items-start">
                    <span className="mb-1 text-[11px] font-mono tracking-wider uppercase text-accent-parallel">
                      Your Other Self
                    </span>
                    <div className="panel-glass max-w-[85%] rounded-md border-l-2 border-l-accent-parallel rounded-tl-none px-4 py-3 text-sm leading-relaxed text-text">
                      <p className="whitespace-pre-wrap">
                        {streamingContent}
                        <span className="inline-block h-3.5 w-1.5 animate-pulse bg-accent-parallel ml-1 align-middle" />
                      </p>
                    </div>
                  </div>
                )}

                {/* Typing Indicator (Only prior to first token per Section 10.3) */}
                {isTyping && !streamingContent && (
                  <div className="flex items-center gap-1.5 px-2 py-1 text-xs text-text-muted">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent-parallel animate-bounce" />
                    <div className="h-1.5 w-1.5 rounded-full bg-accent-parallel animate-bounce [animation-delay:0.15s]" />
                    <div className="h-1.5 w-1.5 rounded-full bg-accent-parallel animate-bounce [animation-delay:0.3s]" />
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Error States Grounded Banner (Section 11) */}
            {activeError !== "none" && (
              <div className="border-t border-surface-border bg-bg-elev/95 px-4 py-3">
                <div className="mx-auto max-w-2xl">
                  {activeError === "network_error" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-danger">
                        <AlertCircle className="h-4 w-4" />
                        <span>The reality connection was interrupted. Try again.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveError("none")}
                        className="rounded border border-surface-border bg-surface px-3 py-1 font-medium text-text hover:bg-accent-parallel/20 cursor-pointer"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  {activeError === "timeout_error" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-text-muted">
                        <Clock className="h-4 w-4 text-accent-parallel" />
                        <span>The reflection took too long.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveError("none")}
                        className="rounded border border-surface-border bg-surface px-3 py-1 font-medium text-text hover:bg-accent-parallel/20 cursor-pointer"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  {activeError === "provider_error" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-danger">
                        <AlertCircle className="h-4 w-4" />
                        <span>Something went wrong on our side. Please try again.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveError("none")}
                        className="rounded border border-surface-border bg-surface px-3 py-1 text-text hover:bg-surface"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {activeError === "rate_limit" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-accent-parallel">
                        <Clock className="h-4 w-4" />
                        <span>Slow down a little. Try again in {rateLimitCountdown}s.</span>
                      </div>
                      <span className="text-[11px] text-text-muted font-mono">Send paused</span>
                    </div>
                  )}

                  {activeError === "session_expired" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-text-muted">
                        <AlertCircle className="h-4 w-4 text-accent-parallel" />
                        <span>This reality has faded. Start a new one.</span>
                      </div>
                      <Link
                        href="/choose"
                        className="rounded bg-accent-parallel px-3 py-1 font-medium text-bg hover:shadow"
                      >
                        Start New
                      </Link>
                    </div>
                  )}

                  {activeError === "turn_limit" && (
                    <div className="flex items-center justify-between text-xs text-text">
                      <div className="flex items-center gap-2 text-text-muted">
                        <Sparkles className="h-4 w-4 text-accent-parallel" />
                        <span>This conversation has reached its limit.</span>
                      </div>
                      <Link
                        href={`/echo?s=${sessionId}`}
                        className="rounded bg-accent-parallel px-3 py-1 font-medium text-bg"
                      >
                        Generate Echo
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Sticky Mobile Input Bar (Anchored at bottom, 100dvh compliant) */}
            <div className="border-t border-surface-border bg-bg-elev/95 px-4 py-3 md:px-8">
              <div className="mx-auto max-w-2xl">
                <form onSubmit={handleSendMessage} className="relative flex flex-col">
                  {/* Warning / Character Counter at 80% */}
                  {input.length >= 1600 && (
                    <div className="mb-1.5 flex justify-end">
                      <span
                        className={`text-[11px] font-mono ${
                          input.length > 2000 ? "text-danger font-medium" : "text-text-muted"
                        }`}
                      >
                        {input.length}/2000 chars
                        {input.length > 2000 && " (message exceeds limit)"}
                      </span>
                    </div>
                  )}

                  <div className="flex items-end gap-2 rounded-md border border-surface-border bg-bg px-3 py-2 focus-within:border-accent-parallel focus-within:ring-1 focus-within:ring-accent-parallel">
                    <textarea
                      ref={textareaRef}
                      rows={1}
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        e.target.style.height = "auto";
                        e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={
                        activeError === "rate_limit"
                          ? `Paused for ${rateLimitCountdown}s...`
                          : "Type your reflection... (Enter to send, Shift+Enter for newline)"
                      }
                      disabled={isStreaming || activeError === "rate_limit" || activeError === "turn_limit"}
                      className="max-h-36 min-h-[38px] flex-1 resize-none bg-transparent text-sm text-text placeholder:text-text-muted/50 focus:outline-none"
                    />

                    <button
                      type="submit"
                      disabled={
                        !input.trim() ||
                        isStreaming ||
                        input.length > 2000 ||
                        activeError === "rate_limit" ||
                        activeError === "turn_limit"
                      }
                      className={`inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-sm transition-all duration-fast ${
                        input.trim() && !isStreaming && input.length <= 2000 && activeError !== "rate_limit"
                          ? "bg-accent-parallel text-bg hover:shadow-[0_0_16px_rgba(143,123,255,0.4)] cursor-pointer"
                          : "bg-surface text-text-muted/40 cursor-not-allowed"
                      } focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel`}
                      aria-label="Send reflection"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>

                <p className="mt-1.5 text-center text-[11px] text-text-muted/50">
                  Reflective simulation · Enter to send
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal (Section 9.4) */}
        <AnimatePresence>
          {deleteModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="panel-glass max-w-md rounded-md p-6 text-left"
              >
                <div className="flex items-center gap-2 text-danger">
                  <Trash2 className="h-5 w-5" />
                  <h3 className="text-base font-medium text-text">Delete My Data</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-text-muted">
                  This will immediately and permanently erase this reality session and all
                  exchanged messages from our database. This action cannot be undone.
                </p>
                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeleteModalOpen(false)}
                    className="rounded border border-surface-border px-4 py-2 text-xs font-medium text-text hover:bg-surface cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteSession}
                    className="rounded bg-danger px-4 py-2 text-xs font-medium text-bg hover:bg-danger/90 cursor-pointer"
                  >
                    Confirm Permanent Deletion
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </CosmicBackground>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-[100dvh] bg-bg" />}>
      <ChatContent />
    </Suspense>
  );
}
