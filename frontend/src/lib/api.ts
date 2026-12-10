const ENV_API_URL = process.env.NEXT_PUBLIC_API_URL;

function resolveApiBaseUrl(): string {
  if (
    ENV_API_URL &&
    !ENV_API_URL.includes("localhost") &&
    !ENV_API_URL.includes("127.0.0.1")
  ) {
    return ENV_API_URL.replace(/\/$/, "");
  }
  if (typeof window !== "undefined" && window.location.hostname) {
    return `http://${window.location.hostname}:8000`;
  }
  return ENV_API_URL || "http://localhost:8000";
}

const API_BASE_URL = resolveApiBaseUrl();

export interface ApiError {
  code: string;
  message: string;
  helpline?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}

export interface HealthResponse {
  status: string;
  provider: string;
}

export interface CreateSessionRequest {
  dimension: "parallel" | "past" | "future";
  display_name?: string;
  age?: number;
  current_goal: string;
  decision: string;
  explore_focus?: string;
}

export interface TimelinePreview {
  decision?: string;
  career: string;
  city_or_setting: string;
}

export interface CreateSessionResponse {
  session_id: string;
  timeline_preview: TimelinePreview;
}

export interface SessionResponse {
  id: string;
  dimension: string;
  display_name?: string;
  age?: number;
  current_goal: string;
  decision: string;
  explore_focus?: string;
  turn_count: number;
  timeline_preview?: TimelinePreview;
}

export interface MessageItem {
  id: string;
  session_id: string;
  role: "user" | "assistant";
  content: string;
  safety_flag?: string | null;
  created_at: string;
}

export interface EchoResponse {
  title: string;
  body: string;
  explored: string;
  alternate_revealed: string;
  takeaway: string;
}

export interface SafetyEventData {
  flag: "distress" | "crisis";
  helpline: string;
}

export interface ChatStreamCallbacks {
  onToken: (text: string) => void;
  onDone: (messageId: string) => void;
  onError: (error: ApiError) => void;
  onSafety?: (data: SafetyEventData) => void;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 204) {
    return {} as T;
  }

  const json = await response.json();

  if (!response.ok) {
    const error: ApiError = json.error || {
      code: `http_${response.status}`,
      message: response.statusText || "Request failed",
    };
    throw error;
  }

  return json as T;
}

export const api = {
  async getHealth(): Promise<HealthResponse> {
    return request<HealthResponse>("/api/health");
  },

  async createSession(
    payload: CreateSessionRequest
  ): Promise<CreateSessionResponse> {
    return request<CreateSessionResponse>("/api/sessions", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async getSession(id: string): Promise<SessionResponse> {
    return request<SessionResponse>(`/api/sessions/${id}`);
  },

  async getMessages(id: string, limit = 50): Promise<MessageItem[]> {
    return request<MessageItem[]>(`/api/sessions/${id}/messages?limit=${limit}`);
  },

  async createEcho(session_id: string): Promise<EchoResponse> {
    return request<EchoResponse>("/api/echo", {
      method: "POST",
      body: JSON.stringify({ session_id }),
    });
  },

  async generateEcho(sessionId: string): Promise<EchoResponse> {
    return request<EchoResponse>("/api/echo", {
      method: "POST",
      body: JSON.stringify({ session_id: sessionId }),
    });
  },

  async deleteSession(id: string): Promise<void> {
    await request<void>(`/api/sessions/${id}`, {
      method: "DELETE",
    });
  },

  async streamChat(
    sessionId: string,
    message: string,
    callbacks: ChatStreamCallbacks
  ): Promise<void> {
    const url = `${API_BASE_URL}/api/chat`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ session_id: sessionId, message }),
    });

    if (!response.ok) {
      let err: ApiError;
      try {
        const json = await response.json();
        err = json.error || { code: `http_${response.status}`, message: "Chat request failed" };
      } catch {
        err = { code: `http_${response.status}`, message: "Chat request failed" };
      }
      callbacks.onError(err);
      return;
    }

    if (!response.body) {
      callbacks.onError({ code: "no_body", message: "No response body received" });
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;

          let eventName = "message";
          let dataText = "";

          const parts = line.split("\n");
          for (const p of parts) {
            if (p.startsWith("event: ")) {
              eventName = p.slice(7).trim();
            } else if (p.startsWith("data: ")) {
              dataText = p.slice(6).trim();
            }
          }

          if (dataText) {
            try {
              const data = JSON.parse(dataText);
              if (eventName === "token") {
                callbacks.onToken(data.text || "");
              } else if (eventName === "safety") {
                callbacks.onSafety?.({
                  flag: data.flag,
                  helpline: data.helpline || "",
                });
              } else if (eventName === "done") {
                callbacks.onDone(data.message_id || "");
              } else if (eventName === "error") {
                callbacks.onError({ code: data.code || "stream_error", message: data.message || "Streaming failed" });
              }
            } catch {
              // Ignore partial JSON
            }
          }
        }
      }
    } catch (e: unknown) {
      const err = e as { message?: string };
      callbacks.onError({ code: "stream_aborted", message: err.message || "Connection was interrupted." });
    }
  },
};
