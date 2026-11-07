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
  ShieldCheck,
  Heart,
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
  }, [messages, isTyping]);

  useEffect(() => {
    if (!sessionId) {
      setSessionExpired(true);
      return;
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

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    const trimmed = text.trim();
    if (!trimmed || isTyping || isLocked) return;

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

  const getDimensionMeta = () => {
    const dim = (session?.dimension || "parallel").toLowerCase();
    if (dim === "past") {
      return {
        dimensionName: "Past Dimension",
        personaName: "Younger Self",
        tagline: "Connected to memory echoes",
        badgeColor: "text-amber-400",
        iconBg: "bg-gradient-to-tr from-amber-600 to-orange-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]",
        icon: <Hourglass className="h-4 w-4" />,
      };
    }
    if (dim === "future") {
      return {
        dimensionName: "Future Dimension",
        personaName: "Future Horizon Self",
        tagline: "Connected to plausible horizon (+10 yrs)",
        badgeColor: "text-cyan-400",
        iconBg: "bg-gradient-to-tr from-cyan-600 to-blue-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]",
        icon: <Compass className="h-4 w-4" />,
      };
    }
    return {
      dimensionName: "Parallel Dimension",
      personaName: "Parallel You",
      tagline: "Connected to alternate timeline",
      badgeColor: "text-purple-300",
      iconBg: "bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-[0_0_15px_rgba(139,92,246,0.5)]",
      icon: <Orbit className="h-4 w-4" />,
    };
  };

  const dimMeta = getDimensionMeta();

  return (
    <div className="relative mx-auto flex h-[100dvh] w-full max-w-7xl flex-col overflow-hidden pt-20 pb-4 px-3 sm:px-6">
      {/* Main Conversation Glass Shell */}
      <div className="glass-panel relative flex h-full w-full flex-row overflow-hidden rounded-[36px] border border-white/15 shadow-2xl">
        {/* Left Sidebar: Single-Reality Panel (Desktop) */}
        <aside className="hidden w-80 flex-col justify-between border-r border-white/10 bg-[#090812]/90 p-5 md:flex">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${dimMeta.iconBg}`}>
                  {dimMeta.icon}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Active Reality
                  </h3>
                  <span className={`text-[10px] font-medium ${dimMeta.badgeColor}`}>
                    {dimMeta.dimensionName}
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono text-slate-300">
                Turn {messages.filter((m) => m.role === "user").length}/40
              </span>
            </div>

            {/* Decision Block */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-300 block">
                The Explored Decision
              </span>
              <p className="text-xs leading-relaxed text-slate-200 font-medium">
                &ldquo;{session?.timeline_preview?.decision || session?.decision || "What if I took an alternate path?"}&rdquo;
              </p>
            </div>

            {/* Timeline Coordinates */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                Counterfactual Timeline
              </span>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Alternate Trajectory:</span>
                  <span className="text-slate-200 font-medium">
                    {session?.timeline_preview?.career || "Independent alternate practice"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Setting:</span>
                  <span className="text-slate-200 font-medium">
                    {session?.timeline_preview?.city_or_setting || "Alternate setting"}
                  </span>
                </div>
              </div>
            </div>

            {/* Session Privacy Note */}
            <div className="rounded-xl bg-purple-500/5 border border-purple-500/20 p-3">
              <p className="text-[11px] leading-relaxed text-purple-200/80">
                Anonymous session. Your conversation and reality coordinates remain private to this device.
              </p>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-white/10 pt-4 space-y-2.5">
            <Link
              href="/echo"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Synthesize Echo Reflection</span>
            </Link>

            <Link
              href="/choose"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Explore New Reality</span>
            </Link>

            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 py-2 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete Reality</span>
            </button>
          </div>
        </aside>

        {/* Mobile Single-Reality Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex bg-black/70 backdrop-blur-md md:hidden">
            <div className="flex h-full w-80 max-w-[85vw] flex-col justify-between border-r border-white/15 bg-[#090812] p-5 shadow-2xl">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-6 w-6 items-center justify-center rounded-full text-white ${dimMeta.iconBg}`}>
                      {dimMeta.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white">
                        Active Reality
                      </h3>
                      <span className={`text-[10px] font-medium ${dimMeta.badgeColor}`}>
                        {dimMeta.dimensionName}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-full p-1 text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-300 block">
                    Your Explored Choice
                  </span>
                  <p className="text-xs text-slate-200">
                    &ldquo;{session?.timeline_preview?.decision || session?.decision || "Your explored decision"}&rdquo;
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Alternate Trajectory:</span>
                    <span className="text-slate-200 font-medium">
                      {session?.timeline_preview?.career || "Independent alternate practice"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Setting:</span>
                    <span className="text-slate-200 font-medium">
                      {session?.timeline_preview?.city_or_setting || "Alternate setting"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <Link
                  href="/echo"
                  onClick={() => setSidebarOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-purple-600 py-2.5 text-xs font-semibold text-white shadow-lg"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Synthesize Echo</span>
                </Link>
                <Link
                  href="/choose"
                  onClick={() => setSidebarOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 text-xs font-medium text-slate-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Reality</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    setDeleteModalOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 py-2 text-xs font-medium text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Reality</span>
                </button>
              </div>
            </div>
            <div className="flex-1" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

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

              <div className={`relative flex h-9 w-9 items-center justify-center rounded-full text-white ${dimMeta.iconBg}`}>
                {dimMeta.icon}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-bold text-white">
                    {dimMeta.personaName}
                  </h2>
                  <span className={`text-[10px] font-medium ${dimMeta.badgeColor}`}>
                    {dimMeta.tagline}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  {session?.timeline_preview?.career || session?.timeline_preview?.decision || "Active reality conversation"}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHelplineModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-all cursor-pointer"
                title="Support and Crisis Helplines"
              >
                <Heart className="h-3.5 w-3.5 text-rose-400" />
                <span className="hidden sm:inline">Helpline</span>
              </button>

              <Link
                href="/echo"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:brightness-110 transition-all"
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

          {/* Safety & Crisis Helpline Banner (Spec 7.2) */}
          {safetyBanner && (
            <div className="px-4 pb-2">
              <div className="mx-auto max-w-2xl rounded-2xl border border-rose-500/30 bg-rose-950/40 p-4 text-xs text-rose-100 shadow-xl backdrop-blur-md">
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

          {/* Locked Input Notice (Spec 7.2: Lock input for 2 minutes, visible countdown-free notice) */}
          {isLocked && (
            <div className="px-4 pb-2">
              <div className="mx-auto max-w-2xl rounded-2xl border border-amber-500/30 bg-amber-950/40 px-4 py-2.5 text-center text-xs text-amber-200">
                <span>
                  Input is paused for your well-being. Take a quiet breath or reach out to the resources above. Reflection will reopen shortly.
                </span>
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
                  disabled={isLocked}
                  onClick={() => handleSendMessage(q)}
                  className={`flex-shrink-0 rounded-full border border-white/10 px-3 py-1 text-[11px] transition-all ${
                    isLocked
                      ? "bg-white/5 text-slate-600 cursor-not-allowed"
                      : "bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-purple-500/30 cursor-pointer"
                  }`}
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
                placeholder={isLocked ? "Input paused for your well-being..." : "Ask your alternate self anything..."}
                disabled={isTyping || isLocked}
                className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none disabled:cursor-not-allowed"
              />

              <div className="flex items-center gap-1.5 text-slate-400">
                <button
                  type="button"
                  disabled={isLocked}
                  className="rounded-full p-1.5 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={isLocked}
                  className="rounded-full p-1.5 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Voice input"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping || isLocked}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                    input.trim() && !isTyping && !isLocked
                      ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:scale-105 active:scale-95 cursor-pointer"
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

      {/* Persistent Helpline Modal (Spec 7.2) */}
      {helplineModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <div className="glass-panel w-full max-w-md rounded-[32px] p-6 text-left border border-white/20 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                <Heart className="h-4 w-4 text-rose-400" />
                <span>Support &amp; Crisis Resources</span>
              </div>
              <button
                type="button"
                onClick={() => setHelplineModalOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:text-white"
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
                className="rounded-full bg-white/10 px-5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
