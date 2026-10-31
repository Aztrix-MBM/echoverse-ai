"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Orbit,
  Sparkles,
  GitBranch,
  Trash2,
  Menu,
  X,
  Share2,
  Plus,
  Hourglass,
  Compass,
  ArrowUp,
  Paperclip,
  Mic,
  MessageSquare,
  Bookmark,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { api, SessionResponse } from "@/lib/api";

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function ChatTerminalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("s");

  const [session, setSession] = useState<SessionResponse | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const suggestedQuestions = [
    "What does your daily routine look like here?",
    "What unexpected tradeoffs did you discover?",
    "What do you wonder about the path I took?",
    "How did this choice shape your priorities?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!sessionId) {
      setSessionExpired(true);
      return;
    }

    async function loadSession() {
      try {
        const sessionData = await api.getSession(sessionId!);
        setSession(sessionData);

        const dbMessages = await api.getMessages(sessionId!);
        if (dbMessages && dbMessages.length > 0) {
          const formatted: MessageItem[] = dbMessages.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            timestamp: m.created_at
              ? new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : "Just now",
          }));
          setMessages(formatted);
        } else {
          const decisionText =
            sessionData.timeline_preview?.decision || sessionData.decision;
          setMessages([
            {
              id: "welcome-msg",
              role: "assistant",
              content: `I am the version of you who took the path: "${decisionText}". I've lived through the uncertainties and the realities of this choice. What's on your mind?`,
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
          ]);
        }
      } catch (err: unknown) {
        const apiErr = err as { code?: string; message?: string };
        if (apiErr?.code === "session_not_found" || apiErr?.code === "http_404") {
          setSessionExpired(true);
        } else {
          setChatError("The reality connection was interrupted. Try again.");
        }
      }
    }

    loadSession();
  }, [sessionId]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setChatError(null);
    setLastFailedMessage(null);

    const userMsg: MessageItem = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (sessionId) {
      try {
        let streamBuffer = "";
        await api.streamChat(sessionId, trimmed, {
          onToken: (token: string) => {
            streamBuffer += token;
          },
          onDone: (messageId: string) => {
            const assistantMsg: MessageItem = {
              id: messageId || `assistant-${Date.now()}`,
              role: "assistant",
              content: streamBuffer.trim(),
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            };
            setMessages((prev) => [...prev, assistantMsg]);
            setIsTyping(false);
          },
          onError: (err) => {
            setIsTyping(false);
            setLastFailedMessage(trimmed);
            if (err?.code === "session_turn_limit") {
              setChatError("This conversation has reached its limit. Generate your Echo or start a new reality.");
            } else {
              setChatError("The reality connection was interrupted. Try again.");
            }
          },
        });
        return;
      } catch {
        setIsTyping(false);
        setLastFailedMessage(trimmed);
        setChatError("The reality connection was interrupted. Try again.");
        return;
      }
    }

    setIsTyping(false);
    setLastFailedMessage(trimmed);
    setChatError("The reality connection was interrupted. Try again.");
  };

  const handleDeleteSession = async () => {
    if (sessionId) {
      try {
        await api.deleteSession(sessionId);
      } catch {
        // fallback
      }
    }
    setDeleteModalOpen(false);
    router.replace("/choose");
  };

  return (
    <div className="relative mx-auto flex h-[100dvh] w-full max-w-7xl flex-col overflow-hidden pt-20 pb-4 px-3 sm:px-6">
      {/* Main Conversation Glass Shell */}
      <div className="glass-panel relative flex h-full w-full flex-row overflow-hidden rounded-[36px] border border-white/15 shadow-2xl">
        {/* Left Sidebar: "Your Realities" (Desktop) */}
        <aside className="hidden w-72 flex-col justify-between border-r border-white/10 bg-[#090812]/80 p-5 md:flex">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                  <Orbit className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-bold text-white">
                  Realities
                </h3>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">5 SAVED</span>
            </div>

            {/* + New Conversation */}
            <Link
              href="/choose"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Divergence</span>
            </Link>

            {/* Recent Realities List */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-2.5 border border-purple-500/30 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/20 text-purple-300">
                  <Orbit className="h-4 w-4" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-xs font-semibold text-white">Parallel You</p>
                  <span className="text-[10px] text-purple-300 font-medium">Active · Today</span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/5 transition-colors cursor-pointer text-slate-400 hover:text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
                  <Hourglass className="h-4 w-4" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-xs font-medium text-slate-200">What if I chose Design?</p>
                  <span className="text-[10px] text-slate-500">Dec 9</span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-white/5 transition-colors cursor-pointer text-slate-400 hover:text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                  <Compass className="h-4 w-4" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-xs font-medium text-slate-200">Future Self · 2035</p>
                  <span className="text-[10px] text-slate-500">Dec 8</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Fast Travel */}
          <div className="border-t border-white/10 pt-3 space-y-2">
            <Link
              href="/echo"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white/5 py-2 text-[11px] font-semibold text-purple-300 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <Sparkles className="h-3 w-3" />
              <span>Synthesize Echo Summary</span>
            </Link>
            <Link
              href="/timeline"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white/5 py-2 text-[11px] font-semibold text-slate-300 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <GitBranch className="h-3 w-3 text-cyan-400" />
              <span>Explore Timeline Map</span>
            </Link>
            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 py-1.5 text-[11px] font-medium text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              <span>Delete Reality Data</span>
            </button>
          </div>
        </aside>

        {/* Center Chat Area */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#07060c]/60">
          {/* Header Bar */}
          <div className="flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#0d0b17]/80 px-4 sm:px-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-slate-400 hover:text-white"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                <Orbit className="h-4 w-4" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-bold text-white">
                    {session?.timeline_preview?.career ? "Parallel You" : "Parallel You · Creative Director"}
                  </h2>
                  <span className="text-[10px] font-medium text-purple-300/80">
                    Connected to alternate timeline
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  {session?.timeline_preview?.career || "Diverged 5 Years Ago · Amsterdam"}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <Link
                href="/timeline"
                className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                <GitBranch className="h-3 w-3 text-cyan-400" />
                <span>Timeline</span>
              </Link>
              <Link
                href="/echo"
                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:brightness-110 transition-all"
              >
                <Sparkles className="h-3 w-3" />
                <span>Your Echo</span>
              </Link>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 space-y-5">
            <div className="mx-auto max-w-2xl space-y-5">
              {messages.map((m) => {
                const isUser = m.role === "user";

                if (isUser) {
                  return (
                    <div key={m.id} className="flex flex-col items-end">
                      <div className="max-w-[80%] rounded-[26px] rounded-tr-md bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-xs sm:text-sm text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)]">
                        <p className="whitespace-pre-wrap">{m.content}</p>
                      </div>
                      <span className="mt-1 text-[10px] text-slate-500 px-2">{m.timestamp}</span>
                    </div>
                  );
                }

                return (
                  <div key={m.id} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/40 mt-0.5">
                      <Orbit className="h-4 w-4" />
                    </div>

                    <div className="flex flex-col items-start max-w-[82%]">
                      <div className="rounded-[26px] rounded-tl-md border border-white/10 bg-[#12101f]/90 px-5 py-3.5 text-xs sm:text-sm text-slate-100 shadow-xl backdrop-blur-md">
                        <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                      </div>
                      <span className="mt-1 text-[10px] text-slate-500 px-2">{m.timestamp}</span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-600/30 text-purple-300 border border-purple-500/40 animate-pulse mt-0.5">
                    <Orbit className="h-4 w-4" />
                  </div>
                  <div className="rounded-[24px] rounded-tl-md border border-white/10 bg-[#12101f]/80 px-4 py-2.5 text-xs text-purple-300 flex items-center gap-1.5 shadow-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Session Expired / Not Found Notice */}
          {sessionExpired && (
            <div className="px-4 py-3">
              <div className="mx-auto flex max-w-2xl items-center justify-between rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                <span>This reality has faded. Start a new one.</span>
                <Link
                  href="/choose"
                  className="rounded-full bg-amber-500/20 px-3 py-1 font-semibold text-amber-100 hover:bg-amber-500/30 transition-all"
                >
                  New Reality
                </Link>
              </div>
            </div>
          )}

          {/* Section 11 Error Banner */}
          {chatError && (
            <div className="px-4 pb-2">
              <div className="mx-auto flex max-w-2xl items-center justify-between rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs text-red-200">
                <span>{chatError}</span>
                {lastFailedMessage && (
                  <button
                    type="button"
                    onClick={() => handleSendMessage(lastFailedMessage)}
                    className="ml-3 rounded-full bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Suggested Quick Prompt Chips */}
          <div className="px-4 pb-2">
            <div className="mx-auto flex max-w-2xl gap-2 overflow-x-auto pb-1 scrollbar-none">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(q)}
                  className="flex-shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300 hover:text-white hover:bg-white/10 hover:border-purple-500/30 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Floating Pill Input Box */}
          <div className="p-4 pt-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-white/15 bg-[#120f22]/90 px-4 py-2.5 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.7)] backdrop-blur-xl focus-within:border-purple-500/50"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your alternate self anything..."
                disabled={isTyping}
                className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />

              <div className="flex items-center gap-1.5 text-slate-400">
                <button
                  type="button"
                  className="rounded-full p-1.5 hover:bg-white/10 hover:text-white transition-colors"
                  title="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-full p-1.5 hover:bg-white/10 hover:text-white transition-colors"
                  title="Voice input"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                    input.trim() && !isTyping
                      ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95"
                      : "bg-white/10 text-slate-600 cursor-not-allowed"
                  }`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <div className="glass-panel w-full max-w-sm rounded-[32px] p-6 text-center border border-white/20 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-white">
              Sever Reality Link?
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              This will permanently delete this conversation and all synthesized timeline memory.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSession}
                className="rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white shadow-lg hover:bg-red-500"
              >
                Delete Timeline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChatPage() {
  return (
    <Background>
      <Navbar />
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <ChatTerminalContent />
      </Suspense>
    </Background>
  );
}
