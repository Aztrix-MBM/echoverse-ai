const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface ApiError {
  code: string;
  message: string;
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

  async deleteSession(id: string): Promise<void> {
    await request<void>(`/api/sessions/${id}`, {
      method: "DELETE",
    });
  },
};
