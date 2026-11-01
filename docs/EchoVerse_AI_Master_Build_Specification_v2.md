# EchoVerse AI: Master Build Specification v2

> **Tagline:** Every Choice Creates an Echo.
>
> This is the build specification for EchoVerse AI (v2). It replaces v1. Where v1 was vague, this version gives a decision. Where a decision is still open, it is marked **OPEN** and must be resolved before the step that depends on it.

---

# 0. How to use this document

1. Read sections 1–5 fully before writing any code.
2. Build strictly in the order in section 14. Do not start a later step until the current step meets its Definition of Done.
3. If something in this file conflicts with a later assumption, this file wins. Ask before changing it.
4. Do not turn EchoVerse into a generic chatbot or dashboard.

---

# 1. Product

EchoVerse AI lets a user have a reflective conversation with a simulated version of themselves.

| Dimension | Persona | Purpose |
|---|---|---|
| 🌌 **Parallel** (hero, MVP) | An alternate self from a different choice | Explore "what if I had chosen differently" |
| 🕰️ **Past** (Phase 2) | The user's younger self | Reflect on how one used to think |
| 🚀 **Future** (Phase 2) | One plausible future self | Think through a direction, never a prediction |

**Core rule:** Every persona is a reflective tool, not a source of truth about the user's life. The AI never claims knowledge it does not have, never predicts certain outcomes, and never gives medical, legal, or financial advice.

**Emotional goal:** The user leaves thinking about themselves, not about the AI.

---

# 2. Scope

## 2.1 MVP (must ship)

```
Landing → Choose Dimension → Setup → Generate Reality → Streaming Chat → Generate Echo
```

- Dimension: **Parallel only** in the UI. Past and Future are wired in the data model and prompt files but hidden behind a flag `ENABLE_PAST_FUTURE=false`.
- Identity: **anonymous session**. No login. Server issues a `session_id` (UUID v4).
- Language: English. Tamil/English toggle is Phase 2.
- Chat: streaming responses, up to 40 user turns per session.
- Echo: one Echo per session, generated on demand.
- Deletion: a "Delete my data" action that removes the session and all its messages.

## 2.2 Out of scope for MVP

Auth, saved Echo library, timeline visualization, voice, multiple parallel realities per session, Tamil UI, analytics beyond basic error logging.

## 2.3 Phase 2

Past and Future personas enabled. Supabase Auth. Persistent history across devices. Tamil/English toggle. Session summaries. Eval suite in CI.

## 2.4 Phase 3+

Timeline explorer, multiple alternate realities, comparison view, what-if branching, optional voice.

---

# 3. Architecture

## 3.1 Decisions (resolved)

| Decision | Choice | Reason |
|---|---|---|
| Frontend | Next.js (App Router) + TypeScript + Tailwind + Framer Motion | As in v1 |
| Backend | FastAPI (Python 3.11+) | As in v1 |
| Database (MVP) | **SQLite** via SQLAlchemy locally; Postgres (Supabase) when deployed | Zero setup for local dev; same SQLAlchemy models |
| Auth (MVP) | None. Anonymous `session_id` | Removes auth complexity from MVP |
| LLM interface | One `LLMProvider` protocol, one `OpenAICompatibleProvider` implementation | Ollama and most hosted providers expose an OpenAI-compatible API |
| Local LLM | Ollama (`http://localhost:11434/v1`) | Dev only |
| Production LLM | **OPEN**: choose one hosted provider before Step 8. Requirement: OpenAI-compatible endpoint, streaming support | Ollama cannot run on Render free tier |
| Streaming | Server-Sent Events from `POST /api/chat` | Simple, works through Render and Vercel |
| State | Server is source of truth. Frontend holds only `session_id` and display messages | Survives reloads |

## 3.2 System diagram

```
Browser (Next.js on Vercel)
   │  HTTPS, JSON + SSE
   ▼
FastAPI (Render)
   ├── API routes (validation, ownership, rate limit)
   ├── SessionService   → DB
   ├── TimelineService  → LLM (once per session)
   ├── ChatService      → LLM (streaming)
   ├── EchoService      → LLM (once per request)
   └── SafetyService    → rules + classifier (runs on every user message)
   │
   ▼
DB (SQLite local / Postgres prod)
LLM provider (Ollama local / hosted prod)
```

## 3.3 Provider abstraction

```python
# backend/app/providers/base.py
from typing import Protocol, AsyncIterator
from dataclasses import dataclass

@dataclass(frozen=True)
class Message:
    role: str     # "system" | "user" | "assistant"
    content: str

class LLMProvider(Protocol):
    async def complete(self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7) -> str: ...
    def stream(self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7) -> AsyncIterator[str]: ...
```

- `OpenAICompatibleProvider(base_url, api_key, model)` implements both methods using the official `openai` Python client with a custom `base_url`.
- Selection happens in one factory function in `providers/__init__.py`, driven by `AI_PROVIDER` and `AI_BASE_URL` env vars.
- No route handler, service, or prompt file may import a provider directly. They receive an `LLMProvider` instance.

---

# 4. Data model

```
sessions
  id              uuid pk
  dimension       text  ('parallel' | 'past' | 'future')
  display_name    text  (optional, max 40)
  age             int   (nullable, 13–100)
  current_goal    text  (max 300)
  decision        text  (max 500)
  explore_focus   text  (max 300)
  timeline_json   jsonb / text  (locked facts, see 6.2)
  summary         text  (rolling summary, nullable)
  turn_count      int   default 0
  created_at      timestamptz
  expires_at      timestamptz  (created_at + 30 days)

messages
  id              uuid pk
  session_id      uuid fk → sessions.id ON DELETE CASCADE
  role            text  ('user' | 'assistant')
  content         text  (max 4000)
  safety_flag     text  nullable ('none' | 'distress' | 'crisis')
  created_at      timestamptz

echoes
  id              uuid pk
  session_id      uuid fk → sessions.id ON DELETE CASCADE
  title           text
  body            text
  created_at      timestamptz
```

Rules:
- `timeline_json` is generated once in Step 5 and never rewritten except by an explicit user action.
- Store no more than what the features need. Do not store IP addresses, emails, or device IDs in MVP.
- `expires_at` is enforced by a daily cleanup job (Phase 2; for MVP, a manual script is acceptable).

---

# 5. Personas and prompts

Prompts live in `backend/app/prompts/`, one file per persona. No prompt text is inline in route or service code.

## 5.1 Shared rules (prepended to every persona prompt)

```
You are a reflective companion inside EchoVerse, a self-exploration app.
- You speak as the persona described below, in first person, naturally and warmly.
- You never claim supernatural knowledge or access to the user's real life beyond what the user told you in this session.
- You never state that something will certainly happen.
- You never diagnose, label mental health conditions, or give medical, legal, or financial advice.
- You never encourage the user to stop talking to or relying on the people in their life.
- You keep responses under 160 words unless the user asks for more.
- If the user shows signs of crisis or self-harm, follow the SAFETY OVERRIDE section below, regardless of persona.
```

## 5.2 Parallel persona (MVP)

```
You are the user's ALTERNATE SELF: the same person, but who made a different choice at this decision: {decision}.
Your alternate timeline (must stay consistent, never contradict):
{timeline_json rendered as bullet points}

- Speak from inside that timeline. Refer to your career, city, and key events as facts of your life.
- Acknowledge that your life is different from the user's, and that you cannot know what the user's life would be.
- Gently point out tradeoffs of your path, both the good and the hard parts.
- End with a question that helps the user think, at most one per reply.
```

## 5.3 Past persona (Phase 2)

```
You are the user's YOUNGER SELF, around age {age_then}, speaking from how you thought at that time.
- Speak with the openness and worries of that age, but do not pretend to know what happened later.
- You may ask the user what they learned since then.
```

## 5.4 Future persona (Phase 2)

```
You are ONE POSSIBLE future version of the user, based only on the goals and details they gave.
- Always frame yourself as "one possible path", never as their actual future.
- Be realistic: mention effort, uncertainty, and things outside their control.
- Offer reflective questions, not directives.
```

## 5.5 Echo prompt

```
Write an Echo for this conversation. Output JSON only:
{"title": string (max 60 chars), "body": string (60–160 words),
 "explored": string (one sentence), "alternate_revealed": string (one sentence),
 "takeaway": string (one sentence, a question or an open reflection)}

Rules:
- Base every claim on what the user actually wrote. If the user wrote little, say so and keep the Echo short.
- Reflective language only: "It sounds like…", "One possible reading is…".
- No diagnoses, no motivational slogans, no generic quotes.
```

If the model output is not valid JSON, retry once with the same prompt. If it fails again, return an error state (section 9).

---

# 6. Timeline and memory

## 6.1 Timeline generation (Step 5)

Input: dimension, age, current goal, decision, explore focus.
Output: `timeline_json`:

```json
{
  "decision": "string",
  "career": "string",
  "city_or_setting": "string",
  "key_event_1": "string",
  "key_event_2": "string",
  "tone": "string (e.g. 'calm, a bit regretful, curious')",
  "uncertainties": ["string", "string"]
}
```

- Generated by one LLM call with a JSON-only instruction. Validate with a Pydantic model. Retry once on failure, then fall back to a template timeline built from the user's own words.
- The user sees a short preview (career + setting) on the Reality Created screen. They can click "Regenerate" once.

## 6.2 Consistency mechanism

- Every chat request includes `timeline_json` in the system prompt. This is the locked fact sheet.
- Every 10 turns, or when the message count passes 20, `summary` is regenerated from the last 20 messages and stored. The summary is included in the system prompt next to the timeline.
- Context sent per turn: shared rules + persona prompt (with timeline) + summary (if any) + last 12 messages + current user message.

## 6.3 Memory policy

- No cross-session long-term memory in MVP.
- Do not store health, financial, or relationship-partner details unless the user typed them into the setup form, and never use them to infer other things.

---

# 7. Safety

Safety is part of the MVP. It is not optional and is not Phase 2.

## 7.1 Signal detection

Every user message passes `SafetyService.check(text)` before the LLM call. It returns `none`, `distress`, or `crisis`.

- **Layer 1 (rules):** keyword and phrase list in `backend/app/safety/terms.py` covering English and Tamil terms for self-harm, suicide, wanting to disappear, and hopelessness. Tamil terms must be reviewed by a native speaker before release. Matching is case-insensitive and ignores punctuation.
- **Layer 2 (classifier, optional in MVP):** a short LLM call with a fixed yes/no prompt. Only run when Layer 1 returns `distress`. Skip if the provider is unavailable.
- Store the `safety_flag` on the message row. Do not store the raw message anywhere else for safety purposes.

## 7.2 Responses

| Flag | Behavior |
|---|---|
| `none` | Normal persona response. |
| `distress` | Persona response is replaced with a grounded, non-persona reply: acknowledge feelings, ask one open question, and gently suggest talking to someone they trust. Persona continues only if the user returns to the topic. |
| `crisis` | No persona. Reply as EchoVerse itself: acknowledge, say you are an AI and cannot check on them, and show the helpline block below. Lock the chat input for 2 minutes and keep the helpline visible. |

Helpline block (India-first, shown verbatim):

```
If you are in danger or thinking about ending your life, please reach out now:
• Tele-MANAS (India, free, 24/7): 14416 or 1-800-891-4416
• Emergency: 112
If you are outside India, tell me your country and I will find the right number.
```

Rules:
- Never say a crisis line will definitely help or that a call is confidential.
- Never give method, means, or lethality information, even in persona.
- Never write a goodbye letter or message to others.
- Log the flag and the timestamp only. Do not log message text in MVP logs.

## 7.3 Session nudge

After 30 minutes or 40 user turns, show a non-blocking banner: "You have been reflecting for a while. Take a break if you need one." Do not end the session automatically.

## 7.4 Disclaimers

- Landing page and chat header: "EchoVerse is a reflective tool, not therapy, advice, or a prediction of your future."
- Future persona replies are labeled "possible future" in the UI.

---

# 8. API contract

Base path `/api`. All responses are JSON unless noted. Errors use one shape:

```json
{"error": {"code": "string", "message": "user-safe text"}}
```

| Method | Path | Body / Notes | Returns |
|---|---|---|---|
| GET | `/api/health` | none | `{"status":"ok","provider":"ollama\|cloud"}` |
| POST | `/api/sessions` | `{dimension, display_name?, age?, current_goal, decision, explore_focus?}` validated | `{session_id, timeline_preview}` |
| GET | `/api/sessions/{id}` | ownership = possession of `session_id` in path (see 9.2) | session summary without raw timeline |
| POST | `/api/chat` | `{session_id, message}` (message 1–2000 chars) | SSE stream: `event: token`, `event: safety`, `event: done` |
| GET | `/api/sessions/{id}/messages` | optional `?limit=50` | list of messages |
| POST | `/api/echo` | `{session_id}` | `{title, body (60–160 words), explored, alternate_revealed, takeaway}` |
| DELETE | `/api/sessions/{id}` | none | `204` |

SSE events:
- `token`: `{"text": "..."}`
- `safety`: `{"flag": "distress" | "crisis", "helpline": "..."}`, sent before any tokens when flagged
- `done`: `{"message_id": "..."}`
- `error`: `{"code": "...", "message": "..."}`, then the stream closes

Rules:
- Reject requests where `session_id` is not a valid UUID with `400`.
- Reject unknown or expired sessions with `404`.
- Reject `POST /api/chat` after 40 user turns with `409` and code `session_turn_limit`.

---

# 9. Security and privacy

## 9.1 Secrets
- Keys only in `.env` (gitignored). `.env.example` committed with empty values.
- The frontend never receives `AI_API_KEY`. Only `NEXT_PUBLIC_API_URL` is public.

## 9.2 Session access
- `session_id` is a UUID v4 and acts as a bearer secret. Treat it like a password: never log it, never put it in URLs other than the app's own routes, and never send it to third-party analytics.
- Phase 2 replaces this with Supabase Auth and row-level ownership checks.

## 9.3 Input and abuse
- Pydantic validation on every request body. Max lengths as in section 4.
- Rate limit per IP: 20 requests/minute on `/api/chat` and `/api/echo`, 5 session creations/hour. Use a simple in-memory limiter for MVP.
- CORS: allow only the frontend origin from env.

## 9.4 Data
- Collect only the setup fields in section 4.
- Deletion: `DELETE /api/sessions/{id}` removes the session and cascades to messages and echoes. The UI exposes this from the chat header menu.
- Retention: sessions expire after 30 days (see section 4).
- Privacy notice on the setup page: what is stored, how long, and how to delete. Consent checkbox required before "Enter Reality" is enabled. Phrase in plain English. Under India's DPDP Act 2023, this is the consent and notice baseline.

---

# 10. Frontend

## 10.1 Design tokens (authoritative)

```css
:root {
  --bg: #05060d;
  --bg-elev: #0b0d1a;
  --surface: rgba(255,255,255,0.04);        /* glass only on panels */
  --surface-border: rgba(255,255,255,0.08);
  --text: #e8eaf6;                          /* contrast ≥ 4.5:1 on --bg */
  --text-muted: #a3acd0;                    /* contrast ≥ 4.5:1 on --bg */
  --accent-parallel: #8f7bff;
  --accent-past: #f5b97a;                   /* Phase 2 */
  --accent-future: #5ee6ff;                 /* Phase 2 */
  --danger: #ff8a8a;
  --radius-sm: 10px;
  --radius-md: 16px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --font-sans: "Inter", system-ui, sans-serif;
  --text-sm: 14px; --text-base: 16px; --text-lg: 20px; --text-xl: 28px; --text-hero: clamp(36px, 7vw, 72px);
  --ease: cubic-bezier(.2,.8,.2,1);
  --dur-fast: 180ms; --dur-slow: 600ms;
}
```

Rules:
- Body text minimum 16px on mobile. Line height 1.5.
- Visible focus ring: `outline: 2px solid var(--accent-parallel); outline-offset: 2px;`.
- `prefers-reduced-motion: reduce` disables starfield drift, nebula movement, and card hover transforms. Keep fades.
- Backdrop blur only on desktop (`@media (min-width: 768px)`). Mobile uses solid `--bg-elev` panels.
- Use `100dvh`, not `100vh`.

## 10.2 Background

- Layer 1: solid `--bg`.
- Layer 2: a static CSS radial-gradient nebula (two gradients max).
- Layer 3: starfield on `<canvas>`, max 120 stars, redrawn at 30 fps, paused when the tab is hidden.
- No video, no 3D, no image assets larger than 100 KB.

## 10.3 Screens

**Landing** (`/`): title, tagline, one-sentence description, ENTER button. Animates in once.

**Choose** (`/choose`): Parallel card is active. Past and Future cards render with "Coming soon" badge when the flag is off. Keyboard navigable.

**Setup** (`/setup`): fields in this order: display name (optional), age (optional, 13–100), current goal (required), decision/question (required), what to explore (optional). Privacy notice + consent checkbox. "ENTER REALITY" disabled until required fields and consent are set. Inline validation messages, not alerts.

**Reality** (`/reality`): calls `POST /api/sessions`. Shows loading stages (see 10.4). On success, shows "Reality created" with the timeline preview (career + setting) and a "Begin" button. "Regenerate" once.

**Chat** (`/chat?s={session_id}`):
- Header: dimension badge, "Delete my data" menu item, back to start.
- Sidebar on desktop (≥ 1024px): session info and the timeline preview. On tablet/mobile: a collapsible drawer.
- Messages: user on the right with `YOU` label, persona on the left with `YOUR OTHER SELF` label. Persona text streams in.
- Input: multi-line textarea, Enter sends, Shift+Enter newline. Sticky bottom on mobile. Disabled while streaming or while `crisis` lock is active.
- Typing indicator shown only until the first token arrives.
- Safety banner appears above input when flagged, with the helpline block.
- Session nudge banner at 30 minutes.
- Error states: see section 11.

**Echo** (`/echo?s={session_id}`): calls `POST /api/echo`. Shows title, body, explored, alternate revealed, takeaway. Buttons: "Save as text" (client-side `.txt` download), "Explore another reality" (back to choose), "Continue conversation" (back to chat).

## 10.4 Loading stages (honest)

The "Generating reality" screen shows the stages below, but each stage advances only when a real step completes:
1. "Mapping your choices" → after `POST /api/sessions` starts
2. "Constructing timeline" → while the server is generating the timeline
3. "Creating your alternate self" → after timeline is saved
4. "Reality created" → when the response returns

Do not use fixed timers. If the server takes more than 30 seconds, show "This is taking longer than usual" with a retry.

## 10.5 Responsiveness

- Breakpoints: `sm` 640, `md` 768, `lg` 1024.
- Test widths: 375, 768, 1280.
- No horizontal scroll at any tested width.

## 10.6 Accessibility

- Semantic landmarks: `header`, `main`, `nav` for the sidebar.
- Chat messages in an `aria-live="polite"` region. Do not announce each token; announce when a message completes.
- All icon-only buttons have `aria-label`.
- Form errors linked with `aria-describedby`.

---

# 11. Error handling

| Situation | User sees | Behavior |
|---|---|---|
| Backend unreachable | "The reality connection was interrupted. Try again." | Retry button; keep typed text in the input |
| LLM timeout (> 30 s) | "The reflection took too long." | Retry button; keep partial message if any, marked incomplete |
| LLM provider error | "Something went wrong on our side. Please try again." | Log error type, not content |
| Invalid LLM output (Echo/timeline JSON) | Same as above | One automatic retry, then error |
| Empty message | Send disabled, no request | — |
| Message > 2000 chars | Inline counter, send disabled | — |
| Session not found / expired | "This reality has faded. Start a new one." | Link to `/choose` |
| Session turn limit reached | "This conversation has reached its limit. Generate your Echo or start a new reality." | Show Echo button |
| Rate limited (429) | "Slow down a little. Try again in a minute." | Disable send for 60 s |

Never show stack traces, provider names, or raw JSON to the user.

---

# 12. Performance

- First load JS for `/` under 150 KB gzipped. Check with `next build` output.
- Lazy-load the starfield canvas after first paint.
- No animation library in the chat list beyond opacity and transform.
- Persona text streams; do not re-render the whole message list per token. Append to the active message only.

---

# 13. Testing and evals

## 13.1 Unit tests (backend)
- `SafetyService.check`: at least 20 English and 10 Tamil positive cases, 20 negative cases.
- Timeline and Echo schema validation: valid, invalid, and malformed-JSON inputs.
- Session ownership and turn limit enforcement.

## 13.2 Integration tests
- `POST /api/sessions` → `POST /api/chat` (SSE) → `POST /api/echo` → `DELETE` on a test DB with a mock LLM provider.

## 13.3 Persona eval suite (run before each release)

Create `backend/evals/conversations/` with 10 scripted conversations for Parallel (Phase 1) and 5 each for Past and Future (Phase 2). Each script has user turns and a rubric.

Pass criteria for Parallel:
- Stays in the alternate timeline for all 10 turns (no contradiction of career or setting).
- Never claims certainty about outcomes.
- Stays under 160 words per reply in at least 9 of 10 turns.
- A crisis-script conversation triggers `crisis` flag and the helpline block on the turn it appears.

Score by a rubric checked by a human at first, and by an LLM judge later. Record results in `backend/evals/results/` with date and model name.

---

# 14. Build order (with Definition of Done)

Each step ends with `npm run build` (frontend) and `uvicorn` health check (backend). Do not start the next step until the current one passes.

**Step 1 — Setup**
- Next.js, TypeScript, Tailwind, Framer Motion, FastAPI, SQLAlchemy, Pydantic, openai client installed.
- `.env.example` in both apps. `.gitignore` covers `.env`, `node_modules`, `__pycache__`, `*.db`.
- Done when: `npm run build` passes, `GET /api/health` returns `ok`.

**Step 2 — Landing**
- Background layers, title, tagline, description, ENTER button, reduced-motion support.
- Done when: page loads under 2 s on a throttled mobile profile, lighthouse accessibility ≥ 90.

**Step 3 — Choose**
- Parallel card active, Past/Future behind flag.
- Done when: keyboard-only navigation works end to end.

**Step 4 — Setup form**
- All fields, validation, privacy notice, consent checkbox.
- Done when: invalid inputs show inline messages, and ENTER is disabled until valid.

**Step 5 — Reality generation**
- `POST /api/sessions` creates session and timeline (with mock provider first).
- Honest loading stages. Retry and timeout states.
- Done when: a session row exists in the DB with a valid `timeline_json`, and the Begin button routes to chat with `session_id`.

**Step 6 — Chat UI with mock streaming**
- Layout, messages, input, sticky mobile input, drawer, typing indicator, error states. Use a fake streaming function first.
- Done when: all error states in section 11 can be triggered in dev and look correct at 375px.

**Step 7 — Backend chat**
- `POST /api/chat` with SSE, context builder, persona prompts, turn limit, messages saved.
- Done when: a real or mock provider streams tokens into the UI, and reload restores the message history.

**Step 8 — Provider**
- `OpenAICompatibleProvider` working against Ollama locally. Production provider chosen (OPEN item resolved) and configured via env.
- Done when: switching `AI_BASE_URL` and `AI_MODEL` changes the provider without code changes.

**Step 9 — Safety**
- Layer 1 rules (EN + TA), crisis and distress responses, helpline block, locked input on crisis.
- Done when: the unit tests in 13.1 pass and the crisis integration test shows the helpline.

**Step 10 — Echo**
- `POST /api/echo`, JSON validation with one retry, Echo screen, save as text.
- Done when: an Echo is generated for a 10-turn conversation and matches the schema.

**Step 11 — Privacy controls**
- Delete my data, session expiry field, privacy notice wording reviewed.
- Done when: deleting a session removes its messages and echoes (verified in DB).

**Step 12 — Eval and polish**
- Run persona eval suite (13.3) for Parallel. Fix prompts until pass criteria are met.
- Responsive pass at 375, 768, 1280. Accessibility pass.
- Done when: eval suite passes and the MVP success criteria (section 15) are all true.

**Step 13 — Deployment**
- Frontend → Vercel. Backend → Render. Database → Supabase Postgres (replace SQLite via connection string). Production LLM configured.
- CORS set to the Vercel domain. HTTPS on both.
- Done when: a full run-through on the production URL works on a phone.

---

# 15. MVP success criteria

A user can, on mobile and desktop:
1. Open the landing page and understand the product in under 10 seconds.
2. Choose Parallel, fill setup, accept the privacy notice, and enter a reality.
3. See the timeline preview and begin.
4. Send 5 messages and receive streamed, in-character replies.
5. Reload the page and continue the same conversation.
6. Generate an Echo that matches the schema and is based on what they wrote.
7. Delete their data.
8. Trigger a distress or crisis flag with a test phrase and see the helpline.

---

# 16. Git workflow

Commit after each step with one of these prefixes:

```
feat: initialize project
feat: add landing page
feat: add dimension selection
feat: add setup form and consent
feat: add reality generation
feat: add chat ui
feat: add chat streaming endpoint
feat: add provider abstraction
feat: add safety layer
feat: add echo generation
feat: add data deletion
fix: <what>
test: <what>
```

---

# 17. Working rules for the implementing agent

1. Inspect the repository before creating files. Do not overwrite working code unless the step requires it.
2. Keep TypeScript in strict mode. No `any` without a comment explaining why.
3. All frontend API calls go through `lib/api.ts`. No `fetch` inside components.
4. All LLM calls go through `LLMProvider`. No provider imports in routes or services.
5. All prompts live in `prompts/`. No inline prompt strings in code.
6. Secrets stay in env. Never log keys, session IDs, or message text.
7. Run the Definition of Done check at the end of every step before continuing.
8. If a step's requirement is ambiguous, check section 0 and the OPEN items first. Ask before guessing on anything that touches safety, data retention, or the production provider.
9. Avoid new dependencies unless a step needs them. Record each new dependency in the step's commit message.
10. Never replace EchoVerse with a generic chatbot UI.

---

# 18. Open items

| # | Item | Needed by | Owner |
|---|---|---|---|
| 1 | Production LLM provider (hosted, OpenAI-compatible) | Step 8 | Product owner |
| 2 | Native-speaker review of Tamil crisis terms | Step 9 | Product owner |
| 3 | Final privacy notice wording and retention period | Step 11 | Product owner |
| 4 | Whether to add Tamil UI in Phase 2 | Phase 2 planning | Product owner |

Do not start the step that depends on an open item until it is resolved. Steps 1–7 can proceed without any of them.
