"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Orbit,
  Sparkles,
  Trash2,
  Menu,
  X,
  Plus,
  Hourglass,
  Compass,
  ArrowUp,
  ShieldCheck,
  Heart,
  Copy,
  Check,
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
  const [streamingText, setStreamingText] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [helplineModalOpen, setHelplineModalOpen] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [safetyBanner, setSafetyBanner] = useState<{
    flag: "distress" | "crisis";
    helpline: string;
  } | null>(null);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());

  const isLocked = lockedUntil !== null && currentTime < lockedUntil;

  useEffect(() => {
    if (!lockedUntil) return;
    const interval = setInterval(() => {
      const now = Date.now();
      setCurrentTime(now);
      if (now >= lockedUntil) {
        setLockedUntil(null);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [lockedUntil]);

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
  }, [messages, isTyping, streamingText]);

  useEffect(() => {
    if (!sessionId) {
      setSessionExpired(true);
      return;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("echoverse_session_id", sessionId);
    }

    async function loadSession() {
      if (typeof window !== "undefined") {
        const storedLock = sessionStorage.getItem(`echoverse_lock_${sessionId}`);
        if (storedLock) {
          const lockTime = parseInt(storedLock, 10);
          if (lockTime > Date.now()) {
            setLockedUntil(lockTime);
          }
        }
      }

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
          const dim = (sessionData.dimension || "parallel").toLowerCase();
          let welcomeContent = `I am the version of you who took the path: "${decisionText}". I've lived through the uncertainties and the realities of this choice. What's on your mind?`;
          if (dim === "past") {
            welcomeContent = `I am your younger self right around when this was unfolding: "${decisionText}". I remember the doubts, hopes, and questions I had back then. What would you like to reflect on together?`;
          } else if (dim === "future") {
            welcomeContent = `I am one plausible projection of you from roughly a decade ahead along the trajectory of: "${decisionText}". A lot of effort and unexpected turns unfolded along the way. What's on your mind today?`;
          }

          setMessages([
            {
              id: "welcome-msg",
              role: "assistant",
              content: welcomeContent,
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

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    const trimmed = text.trim();
    if (!trimmed || isTyping || isLocked) return;

    setChatError(null);
    setLastFailedMessage(null);
    setStreamingText("");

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
          onSafety: (data) => {
            setSafetyBanner(data);
            if (data.flag === "crisis") {
              const lockUntil = Date.now() + 2 * 60 * 1000;
              setLockedUntil(lockUntil);
              if (typeof window !== "undefined") {
                sessionStorage.setItem(`echoverse_lock_${sessionId}`, String(lockUntil));
              }
            }
          },
          onToken: (token: string) => {
            streamBuffer += token;
            setStreamingText(streamBuffer);
          },
          onDone: (messageId: string) => {
            const finalContent = streamBuffer.trim();
            if (finalContent) {
              const assistantMsg: MessageItem = {
                id: messageId || `assistant-${Date.now()}`,
                role: "assistant",
                content: finalContent,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              };
              setMessages((prev) => [...prev, assistantMsg]);
            }
            setStreamingText("");
            setIsTyping(false);
          },
          onError: (err) => {
            setStreamingText("");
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
        setStreamingText("");
        setIsTyping(false);
        setLastFailedMessage(trimmed);
        setChatError("The reality connection was interrupted. Try again.");
        return;
      }
    }

    setStreamingText("");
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

  const getDimensionMeta = () => {
    const dim = (session?.dimension || "parallel").toLowerCase();
    if (dim === "past") {
      return {
        dimensionName: "Past Dimension",
        personaName: "Younger Self",
        tagline: "Memory echoes",
        badgeColor: "text-amber-300 border-amber-400/25 bg-amber-500/10",
        iconBg: "border-amber-400/30 bg-amber-500/15 text-amber-300",
        userBubble: "bg-gradient-to-br from-amber-500 to-orange-600 text-black font-medium",
        icon: <Hourglass className="h-4 w-4" />,
      };
    }
    if (dim === "future") {
      return {
        dimensionName: "Future Dimension",
        personaName: "Future Self",
        tagline: "Horizon (+10 yrs)",
        badgeColor: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
        iconBg: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300",
        userBubble: "bg-gradient-to-br from-cyan-500 to-blue-600 text-white",
        icon: <Compass className="h-4 w-4" />,
      };
    }
    return {
      dimensionName: "Parallel Dimension",
      personaName: "Parallel You",
      tagline: "Alternate timeline",
      badgeColor: "text-violet-300 border-violet-400/25 bg-violet-500/10",
      iconBg: "border-violet-400/30 bg-violet-500/15 text-violet-300",
      userBubble: "bg-gradient-to-br from-violet-600 to-indigo-600 text-white",
      icon: <Orbit className="h-4 w-4" />,
    };
  };

  const dimMeta = getDimensionMeta();
  const echoHref = sessionId ? `/echo?s=${sessionId}` : "/echo";

  return (
    <div className="relative mx-auto flex h-[100dvh] w-full max-w-7xl flex-col overflow-hidden pt-16 sm:pt-20 pb-3 sm:pb-5 px-2 sm:px-6">
      {/* Main Workspace Frame */}
      <div className="relative flex h-full w-full flex-row overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-[#0b0914]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)]">
        {/* Left Sidebar: Single-Reality Panel (Desktop) */}
        <aside className="hidden w-72 lg:w-80 flex-col justify-between border-r border-white/[0.07] bg-[#080610] p-5 md:flex">
          <div className="space-y-4 overflow-y-auto pr-1">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${dimMeta.iconBg}`}>
                  {dimMeta.icon}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    Active Reality
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400">
                    {dimMeta.dimensionName}
                  </span>
                </div>
              </div>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-slate-300">
                {messages.filter((m) => m.role === "user").length}/40
              </span>
            </div>

            {/* Decision Block */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-violet-300/90 block">
                Explored Pivot
              </span>
              <p className="text-xs leading-relaxed text-slate-200">
                &ldquo;{session?.timeline_preview?.decision || session?.decision || "What if I took an alternate path?"}&rdquo;
              </p>
            </div>

            {/* Timeline Coordinates */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                Coordinates
              </span>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 block">Trajectory</span>
                  <span className="text-slate-200 font-medium leading-snug block">
                    {session?.timeline_preview?.career || "Independent alternate practice"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Setting</span>
                  <span className="text-slate-300 leading-snug block">
                    {session?.timeline_preview?.city_or_setting || "Alternate setting"}
                  </span>
                </div>
              </div>
            </div>

            {/* Session Privacy Note */}
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <p className="text-[11px] leading-relaxed text-slate-400">
                Private sandbox. Your reality coordinates stay scoped to this session.
              </p>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-white/[0.07] pt-4 space-y-2">
            <Link
              href={echoHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(139,92,246,0.5)] hover:brightness-110 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Synthesize Echo</span>
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/choose"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] py-2 text-[11px] font-medium text-slate-300 hover:text-white hover:bg-white/[0.07] transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New</span>
              </Link>

              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 py-2 text-[11px] font-medium text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex bg-black/80 md:hidden">
            <div className="flex h-full w-80 max-w-[85vw] flex-col justify-between border-r border-white/10 bg-[#080610] p-5 shadow-2xl">
              <div className="space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg border ${dimMeta.iconBg}`}>
                      {dimMeta.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        Active Reality
                      </h3>
                      <span className="text-[10px] font-mono text-slate-400">
                        {dimMeta.dimensionName}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-violet-300 block">
                    Explored Pivot
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    &ldquo;{session?.timeline_preview?.decision || session?.decision || "Your explored decision"}&rdquo;
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Trajectory</span>
                    <span className="text-slate-200 font-medium">
                      {session?.timeline_preview?.career || "Independent alternate practice"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Setting</span>
                    <span className="text-slate-300">
                      {session?.timeline_preview?.city_or_setting || "Alternate setting"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <Link
                  href={echoHref}
                  onClick={() => setSidebarOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Synthesize Echo</span>
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/choose"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 text-xs font-medium text-slate-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>New</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      setDeleteModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 py-2 text-xs font-medium text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex-1" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* Center Chat Area */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#0b0914]">
          {/* Header Bar */}
          <div className="flex h-14 sm:h-16 w-full items-center justify-between border-b border-white/[0.07] bg-[#0b0914] px-3 sm:px-6">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white md:hidden"
                aria-label="Open Reality Info"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className={`flex h-8 w-8 sm:h-9 sm:w-9 flex-shrink-0 items-center justify-center rounded-xl border ${dimMeta.iconBg}`}>
                {dimMeta.icon}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-semibold text-white truncate">
                    {dimMeta.personaName}
                  </h2>
                  <span className={`hidden sm:inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-mono ${dimMeta.badgeColor}`}>
                    {dimMeta.tagline}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-md">
                  {session?.timeline_preview?.career || session?.timeline_preview?.decision || "Active reality conversation"}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setHelplineModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
                title="Support and Crisis Helplines"
              >
                <Heart className="h-3.5 w-3.5 text-rose-400" />
                <span className="hidden sm:inline">Helpline</span>
              </button>

              <Link
                href={echoHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-600/25 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-600/40 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                <span>Your Echo</span>
              </Link>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 space-y-5">
            <div className="mx-auto max-w-2xl space-y-5">
              {messages.map((m) => {
                const isUser = m.role === "user";

                if (isUser) {
                  return (
                    <div key={m.id} className="flex flex-col items-end">
                      <div className={`max-w-[85%] sm:max-w-[78%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-md ${dimMeta.userBubble}`}>
                        <p className="whitespace-pre-wrap">{m.content}</p>
                      </div>
                      <span className="mt-1 text-[10px] font-mono text-slate-500 px-1">
                        {m.timestamp}
                      </span>
                    </div>
                  );
                }

                return (
                  <div key={m.id} className="group flex items-start gap-2.5 sm:gap-3">
                    <div className={`flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-xl border mt-0.5 ${dimMeta.iconBg}`}>
                      {dimMeta.icon}
                    </div>

                    <div className="flex flex-col items-start max-w-[85%] sm:max-w-[82%]">
                      <div className="rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs sm:text-[13px] text-slate-100 leading-relaxed">
                        <p className="whitespace-pre-wrap">{m.content}</p>
                      </div>
                      <div className="mt-1 flex items-center gap-2 px-1">
                        <span className="text-[10px] font-mono text-slate-500">{m.timestamp}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(m.id, m.content)}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-300 transition-opacity cursor-pointer"
                          title="Copy message"
                        >
                          {copiedId === m.id ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Live Word-by-Word Streaming Bubble */}
              {isTyping && (
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <div className={`flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-xl border mt-0.5 ${dimMeta.iconBg}`}>
                    {dimMeta.icon}
                  </div>
                  <div className="flex flex-col items-start max-w-[85%] sm:max-w-[82%]">
                    {streamingText ? (
                      <div className="rounded-2xl rounded-tl-sm border border-violet-400/20 bg-white/[0.035] px-4 py-3 text-xs sm:text-[13px] text-slate-100 leading-relaxed">
                        <p className="whitespace-pre-wrap">
                          {streamingText}
                          <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-violet-400 animate-pulse" />
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-violet-300 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce" />
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:0.15s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:0.3s]" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Session Expired / Not Found Notice */}
          {sessionExpired && (
            <div className="px-4 py-2">
              <div className="mx-auto flex max-w-2xl items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                <span>This reality has faded. Start a new one.</span>
                <Link
                  href="/choose"
                  className="rounded-lg bg-amber-500/20 px-3 py-1 font-semibold text-amber-100 hover:bg-amber-500/30 transition-colors"
                >
                  New Reality
                </Link>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {chatError && (
            <div className="px-4 pb-2">
              <div className="mx-auto flex max-w-2xl items-center justify-between rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs text-red-200">
                <span>{chatError}</span>
                {lastFailedMessage && (
                  <button
                    type="button"
                    onClick={() => handleSendMessage(lastFailedMessage)}
                    className="ml-3 rounded-lg bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Safety & Crisis Helpline Banner */}
          {safetyBanner && (
            <div className="px-4 pb-2">
              <div className="mx-auto max-w-2xl rounded-2xl border border-rose-500/30 bg-rose-950/50 p-4 text-xs text-rose-100">
                <div className="flex items-center gap-2 font-semibold text-rose-300 pb-2 border-b border-rose-500/20">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Support & Crisis Resources</span>
                </div>
                <div className="mt-2.5 whitespace-pre-line leading-relaxed text-slate-200">
                  {safetyBanner.helpline}
                </div>
              </div>
            </div>
          )}

          {/* Locked Input Notice */}
          {isLocked && (
            <div className="px-4 pb-2">
              <div className="mx-auto max-w-2xl rounded-xl border border-amber-500/30 bg-amber-950/40 px-4 py-2.5 text-center text-xs text-amber-200">
                <span>
                  Input is paused for your well-being. Take a quiet breath or reach out to the resources above. Reflection will reopen shortly.
                </span>
              </div>
            </div>
          )}

          {/* Suggested Quick Prompt Chips */}
          <div className="px-3 sm:px-6 pb-2">
            <div className="mx-auto flex max-w-2xl gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleSendMessage(q)}
                  className={`flex-shrink-0 rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                    isLocked
                      ? "border-white/5 bg-white/[0.02] text-slate-600 cursor-not-allowed"
                      : "border-white/[0.08] bg-white/[0.025] text-slate-300 hover:text-white hover:bg-white/[0.06] hover:border-violet-400/30 cursor-pointer"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Modern Command Input Bar */}
          <div className="px-3 sm:px-6 pb-3 sm:pb-4 pt-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="mx-auto flex max-w-2xl items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-2 focus-within:border-violet-400/50 focus-within:bg-white/[0.05] transition-colors"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isLocked ? "Input paused for your well-being..." : "Ask your alternate self anything..."}
                disabled={isTyping || isLocked}
                className="flex-1 bg-transparent py-1 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none disabled:cursor-not-allowed"
              />

              <span className="hidden sm:inline-block text-[10px] font-mono text-slate-500">
                Enter ↵
              </span>

              <button
                type="submit"
                disabled={!input.trim() || isTyping || isLocked}
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl transition-all ${
                  input.trim() && !isTyping && !isLocked
                    ? "bg-violet-600 text-white shadow-[0_0_16px_rgba(139,92,246,0.45)] hover:bg-violet-500 active:scale-95 cursor-pointer"
                    : "bg-white/[0.06] text-slate-600 cursor-not-allowed"
                }`}
                aria-label="Send message"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Persistent Helpline Modal */}
      {helplineModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0e0b1a] p-6 text-left shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-display text-base font-semibold text-white">
                <Heart className="h-4 w-4 text-rose-400" />
                <span>Support &amp; Crisis Resources</span>
              </div>
              <button
                type="button"
                onClick={() => setHelplineModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="whitespace-pre-line text-xs sm:text-sm text-slate-200 leading-relaxed">
              If you are in danger or thinking about ending your life, please reach out now:
              {"\n"}• Tele-MANAS (India, free, 24/7): 14416 or 1-800-891-4416
              {"\n"}• Emergency: 112
              {"\n"}If you are outside India, tell me your country and I will find the right number.
            </div>
            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setHelplineModalOpen(false)}
                className="rounded-xl bg-white/10 px-5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#0e0b1a] p-6 text-center shadow-2xl">
            <h3 className="font-display text-lg font-semibold text-white">
              Sever Reality Link?
            </h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              This will permanently delete this conversation and all synthesized timeline memory.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSession}
                className="rounded-xl bg-red-600 px-5 py-2 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer"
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
      <Suspense fallback={<div className="min-h-screen" />}>
        <ChatTerminalContent />
      </Suspense>
    </Background>
  );
}
