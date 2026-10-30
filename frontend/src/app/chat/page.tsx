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
  MoreHorizontal,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Sidebar } from "@/components/Sidebar";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { api, SessionResponse } from "@/lib/api";

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function ChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("s");

  const [session, setSession] = useState<SessionResponse | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: "msg-1",
      role: "assistant",
      content:
        "Hey! I'm a future version of you — from 2032. I've lived the life you're working towards. Feel free to ask me anything.",
      timestamp: "10:24 AM",
    },
    {
      id: "msg-2",
      role: "user",
      content: "What does my daily life look like?",
      timestamp: "10:25 AM",
    },
    {
      id: "msg-3",
      role: "assistant",
      content:
        "In 2032, you're working as a backend developer in Switzerland. You start around 8:30 AM, work remotely, and spend evenings on personal projects. You've built a life with stability, freedom and meaningful work. But it wasn't always easy...",
      timestamp: "10:26 AM",
    },
  ]);

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!sessionId) return;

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
              ? new Date(m.created_at).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "10:24 AM",
          }));
          setMessages(formatted);
        }
      } catch {
        // graceful offline fallback with default dialogue
      }
    }

    loadSession();
  }, [sessionId]);

  const handleSendMessage = async (text: string) => {
    const userMsg: MessageItem = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    if (sessionId && sessionId !== "demo-session") {
      try {
        let streamBuffer = "";
        await api.streamChat(sessionId, text, {
          onToken: (token: string) => {
            streamBuffer += token;
          },
          onDone: (messageId: string) => {
            const assistantMsg: MessageItem = {
              id: messageId || `assistant-${Date.now()}`,
              role: "assistant",
              content: streamBuffer.trim(),
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            };
            setMessages((prev) => [...prev, assistantMsg]);
            setIsTyping(false);
          },
          onError: () => {
            respondSimulated(text);
          },
        });
        return;
      } catch {
        respondSimulated(text);
        return;
      }
    }

    respondSimulated(text);
  };

  const respondSimulated = (query: string) => {
    setTimeout(() => {
      let reply =
        "Looking back at that moment, taking the first courageous step changed the entire momentum of my journey. What are you most curious about?";
      if (query.toLowerCase().includes("regret")) {
        reply =
          "I didn't regret the pivots. Every detour taught me something indispensable about resilience and what truly matters to me.";
      } else if (query.toLowerCase().includes("career") || query.toLowerCase().includes("job")) {
        reply =
          "The skills you're learning right now laid the foundation for the freedom and autonomy I enjoy today. Trust the compounding effort.";
      }

      const assistantMsg: MessageItem = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200);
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
    <Background showFloatingShapes={false}>
      <div className="flex h-[100dvh] w-full flex-col overflow-hidden p-3 md:p-6 lg:p-8 pt-16">
        {/* Main Conversation Shell (Screen 5 Mockup Match) */}
        <div className="clay-surface relative flex h-full w-full flex-row overflow-hidden rounded-[36px] shadow-2xl">
          {/* Desktop Left Sidebar: "Your Journeys" */}
          <div className="hidden md:block">
            <Sidebar
              activeId="future-2032"
              onDeleteData={() => setDeleteModalOpen(true)}
            />
          </div>

          {/* Mobile Drawer */}
          {mobileDrawerOpen && (
            <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm md:hidden">
              <div className="relative w-72 bg-white/95 p-4 shadow-2xl">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="absolute right-3 top-3 rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
                <Sidebar
                  activeId="future-2032"
                  onDeleteData={() => {
                    setMobileDrawerOpen(false);
                    setDeleteModalOpen(true);
                  }}
                />
              </div>
            </div>
          )}

          {/* Center Chat Area */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-white/40">
            {/* Top Chat Header */}
            <div className="flex h-16 w-full items-center justify-between border-b border-white/60 bg-white/70 px-6 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  className="md:hidden text-[#5a5268] hover:text-[#1e1927]"
                  aria-label="Open sidebar"
                >
                  <Menu className="h-5 w-5" />
                </button>

                {/* Avatar with glowing orbit */}
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#745df0] to-[#e88656] text-white shadow-sm">
                  <Orbit className="h-4 w-4" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-sm font-semibold text-[#1e1927]">
                      {session?.timeline_preview?.career ? "Parallel You" : "Future You - 2032"}
                    </h2>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Online
                    </span>
                  </div>
                  <p className="text-[10px] text-[#8c839c]">
                    {session?.timeline_preview?.career || "Backend Developer in Switzerland"}
                  </p>
                </div>
              </div>

              {/* Quick Actions (Timeline, Echo, Delete) */}
              <div className="flex items-center gap-2">
                <Link
                  href="/timeline"
                  className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-[#1e1927] hover:bg-white shadow-sm border border-white/80 transition-all hover:scale-105"
                >
                  <GitBranch className="h-3 w-3 text-[#745df0]" />
                  <span>Timeline</span>
                </Link>
                <Link
                  href="/echo"
                  className="inline-flex items-center gap-1 rounded-full bg-[#745df0] px-3 py-1 text-[11px] font-semibold text-white shadow-sm hover:bg-[#6049de] transition-all hover:scale-105"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Your Echo</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className="rounded-full p-2 text-[#8c839c] hover:bg-white/80 hover:text-red-600 transition-colors"
                  aria-label="Delete Session"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Chat Stream */}
            <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
              <div className="mx-auto max-w-2xl space-y-5">
                {messages.map((m) => (
                  <ChatMessage
                    key={m.id}
                    id={m.id}
                    role={m.role}
                    content={m.content}
                    timestamp={m.timestamp}
                  />
                ))}

                {/* Assistant Typing Bubble */}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#745df0] to-[#e88656] text-white shadow-sm mt-0.5 animate-pulse">
                      <Orbit className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-[26px] rounded-tl-md border border-white/90 bg-white/90 px-5 py-3 text-xs text-[#5a5268] shadow-sm flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#745df0] animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#745df0] animate-bounce [animation-delay:0.2s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#745df0] animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom Floating Pill Input Bar (Exact Mockup Match) */}
            <div className="p-4 md:p-6 pt-0">
              <ChatInput
                onSendMessage={handleSendMessage}
                disabled={isTyping}
                placeholder="Type your question..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="clay-surface w-full max-w-sm rounded-[32px] p-6 shadow-2xl text-center">
            <h3 className="font-display text-lg font-semibold text-[#1e1927]">
              Delete Journey Data?
            </h3>
            <p className="mt-2 text-xs text-[#5a5268]">
              This will permanently delete this conversation and its memory. This action cannot be undone.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#1e1927] border border-gray-200 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSession}
                className="rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white shadow-md hover:bg-red-700"
              >
                Delete Data
              </button>
            </div>
          </div>
        </div>
      )}
    </Background>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-[100dvh]" />}>
      <ChatContent />
    </Suspense>
  );
}
