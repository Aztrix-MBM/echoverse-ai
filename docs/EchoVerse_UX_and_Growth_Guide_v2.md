# EchoVerse AI: UI/UX Rules and User Attraction Guide (v2)

> Companion to `EchoVerse_AI_Master_Build_Specification_v2.md`.
> The build spec says **what** to build. This guide says **how it should feel**, **how people find it**, and **which parts of the reference mockup to use or drop**.
>
> Precedence: build spec wins for technical decisions, data, API, and build order. This guide wins for visual design, copy, and UX behavior. Build spec section 7 (safety) wins over everything.

---

# Part 0: Mockup Reference (read first)

A reference mockup was shared (9 screens: Landing, Choose, Setup, Reality Generation, Chat, Echo, Timeline Explorer, Dashboard, Mobile). It is a **mood and layout reference only**. Do not reproduce it pixel for pixel.

## 0.1 Use from the mockup

| Area | What to keep |
|---|---|
| Landing | Centered title + tagline + one CTA. Soft, calm composition. Hierarchy: title → tagline → description → CTA. |
| Choose | Three dimension cards side by side, each with its own accent. Arrow CTA on each card. |
| Setup | Labeled fields, one primary button at the bottom, step indicator. |
| Chat | Clear distinction between user and persona bubbles. Input bar anchored at bottom. |
| Echo | Structured in blocks (what you explored, insights, what it says about you) with a quote block at the bottom. |
| Mobile | Stacked layout, same hierarchy as desktop, sticky chat input. |
| Mood | Soft gradients, rounded glass-like cards, generous whitespace, warm sunset-to-cool palette. |

## 0.2 Do NOT copy from the mockup

| # | Mockup element | Problem | Replace with |
|---|---|---|---|
| 1 | Light pastel theme across all screens | Build spec 10.1 and this guide assume a dark cosmic base (`--bg: #05060d`). Mixing themes breaks the identity. | **Decision needed (see Part C, Q1).** Default: dark base with the same warm/cool accents, so it still feels sunset-to-cosmos. |
| 2 | Real-looking person sitting in each scene | Guide A2 bans stock-style people imagery. It also suggests a real person, which is hard to make feel like "you". | Abstract orbits, light, horizon, or the user's own avatar (Phase 2). |
| 3 | "Watch The Journey" video button | Build spec 25 bans large video assets. | Remove. Use a short CSS animation only. |
| 4 | "Crafting Your Reality... 68%" percentage bar | Fake progress. Build spec 10.4 requires real stage-based progress. | Stage checklist that completes as real steps finish. No percentage. |
| 5 | Green "Online" dot on persona in chat | Fake presence. Guide A9 bans it. | Dimension label only ("Parallel · Alternate self"). |
| 6 | Persona says "I've lived the life you're working towards" | Claims a real future. Build spec 1 and 5.4 forbid this. | "Here's one possible path based on what you shared." |
| 7 | Specific future facts ("8:30 AM, Switzerland, backend developer") | Presents hypothetical details as certain. Build spec 3.3 requires "possible" framing. | Keep details inside the timeline card, labeled "possible". |
| 8 | Echo says "And the answer is — yes." | Overconfident, tells the user what to decide. Build spec 13: reflective language only. | "One possible reading is that you already know what matters to you." |
| 9 | Echo headline "Here's what this conversation revealed about you" | Implies the AI has deep insight. Overstates. | "Here's what this conversation brought up for you." |
| 10 | "Save as Note" button | Vague. Build spec 10.3 says "Save as text". | "Save as text". |
| 11 | Timeline Explorer screen | Phase 3 feature. | Phase 3. Not in MVP. |
| 12 | Dashboard / My Journeys / My Echoes / Profile / Settings sidebar | Auth and multi-session features. Phase 2-3. | Not in MVP. MVP has one session at a time. |
| 13 | Multi-conversation sidebar in chat ("Future You", "Younger Self", "Moving Abroad") | MVP is one session. | Single session header. Drawer only on mobile. |
| 14 | Setup asks "Current Stage" and "Age", no decision field | Build spec: decision is the first and required field. Guide B3 says start with the decision. | Field order: Decision (required), Current goal (required), Name (optional), Age (optional), What to explore (optional). Drop "Current Stage" for MVP. |
| 15 | Setup headline "Let's Create Your Reality" with 3-step indicator while the form is a single screen | Mismatch. Build spec 10.3 describes one setup screen. | One screen. Remove step indicator. |
| 16 | "Explore This Reality" button in Timeline card | Points to Phase 3 feature. | Remove for MVP. |
| 17 | Echo "Start a New Journey" / Choose cards named "Journey" | Copy drift. Build spec uses "Reality". | Use "Reality" consistently. |
| 18 | "Dimension" card arrows and card art with different environments per card | Fine visually, but each card image is a scene, which adds asset weight. | Use one accent gradient + icon per card. No scene art in MVP. |

## 0.3 Summary rule

If an element appears in the mockup and is not in the "Use" table, the default is **do not build it**. Ask first.

---

# Part A: UI/UX Rules

## A1. Experience principles

1. **The user is the subject.** The screen should make the user feel they are looking at themselves, not at a bot.
2. **Cinematic, not noisy.** One focal point per screen.
3. **Every interaction has a visible result** within 100 ms.
4. **Honest progress.** Loading reflects real work. No fake percentages or timers.
5. **Calm pace.** Slow, soft motion. 600 ms screen transitions, 180 ms hover.
6. **Reversible.** Users can go back, edit setup, and delete data at any time.

## A2. Visual language

**Theme (pending Part C, Q1):** default is dark cosmic base with warm and cool accents. Warm sunset tones can appear as glow, never as the full background.

| Element | Rule |
|---|---|
| Background | Solid `--bg`, one soft radial nebula, sparse starfield (max 120 stars). |
| Glow | One glow color per screen, from the active dimension accent. Max two colors visible at once. |
| Panels | Glass on desktop only. Solid `--bg-elev` on mobile. |
| Typography | One display face (light weight, tight tracking) for titles. One sans for body. Max three sizes per screen. |
| Icons | Simple line icons. No robots, brains, circuit boards. |
| Imagery | No stock people. Abstract only: light, orbits, horizon, stars. |
| Whitespace | 24 px minimum between blocks on mobile, 48 px on desktop. |

**Dimension identity:**

| Dimension | Accent | Icon | Phrase |
|---|---|---|---|
| Parallel (MVP) | `#8f7bff` violet | Two overlapping orbits | "Another path, same you." |
| Past (Phase 2) | `#f5b97a` amber | Hourglass | "The you who was still deciding." |
| Future (Phase 2) | `#5ee6ff` cyan | Horizon line | "One possible path, not a promise." |

## A3. Layout rules

- **Landing:** title, tagline, one-line description, one primary button. Nothing else above the fold.
- **Choose:** cards side by side on desktop, stacked on mobile. Parallel is primary. Past and Future show "Coming soon" in MVP.
- **Setup:** one screen, decision field first. Privacy notice and consent checkbox above the submit button.
- **Chat:** full width on mobile, max ~680 px line length on desktop. Sticky input on mobile.
- **Echo:** reads like a letter or card. Large title, body at 18 px, generous line-height. Actions at the bottom.

## A4. Component rules

**Buttons:** one primary per screen. Primary is filled with accent, 48 px min height. Disabled buttons show a short reason nearby.

**Chat bubbles:**
- User: right-aligned, subtle surface, label "YOU".
- Persona: left-aligned, accent edge, label "YOUR OTHER SELF".
- Streaming shows a soft cursor. Only the active message re-renders.
- Timestamps on hover (desktop) or tap (mobile) only.
- No online/presence indicators.

**Inputs:** visible labels always. Placeholder is an example, not an instruction.
- Decision placeholder: "e.g. I took the job in Chennai instead of the one in Bangalore"
- Counter appears at 80% of max length.

**Dimension cards:** hover lifts 4 px and glows to accent (respect reduced motion). Focus ring in accent. Tap press state scale 0.98.

**Banners and toasts:** safety and session nudges use banners, never toasts. Toasts only for low-stakes confirmations.

## A5. Copy rules

**Tone:** warm, precise, a little poetic, never preachy. Short sentences. Second person. No exclamation marks in system messages.

**Do:**
- "Your reality is ready."
- "This is one possible path, based on what you shared."
- "Take a breath. You can come back anytime."

**Don't:**
- "Let's unlock your potential!"
- "AI-powered magic"
- "Your future is waiting!"
- "I've lived the life you're working towards." (claims a real future)
- "And the answer is — yes." (overconfident)
- "You'll lose everything if you leave!" (guilt)

**Required disclaimers (verbatim, always visible on the flow):**
- Landing or chat header: "EchoVerse is a reflective tool, not therapy, advice, or a prediction of your future."
- Future persona replies labeled "possible future" (Phase 2).

## A6. Motion rules

| Motion | Duration | Easing |
|---|---|---|
| Screen transition | 600 ms | `--ease` |
| Card hover | 180 ms | `--ease` |
| Message appear | 240 ms, opacity + 8 px | `--ease` |
| Stage checklist tick | 400 ms | `--ease` |
| Starfield drift | 60 s+ per cycle | linear |

- Reduced motion: keep opacity fades, remove drift and transform animations.
- No looping animation behind text.
- No animation that delays input.

## A7. Accessibility checklist

- [ ] Body contrast ≥ 4.5:1, large text ≥ 3:1. Check the mockup's light-on-light cards against this rule if the light theme is chosen.
- [ ] Focus ring on every interactive element.
- [ ] Full keyboard path: landing → choose → setup → reality → chat → echo.
- [ ] `aria-live="polite"` on message list, announce completed messages only.
- [ ] Touch targets ≥ 44 × 44 px.
- [ ] Form errors connected via `aria-describedby`.
- [ ] Works at 200% zoom without horizontal scroll.
- [ ] Tamil text renders correctly (Noto Sans Tamil as fallback).

## A8. Responsive checklist

Test at 375 px, 768 px, 1280 px. A screen is done only when all three pass without horizontal scroll and the primary action is visible without scrolling on the smallest width.

## A9. Anti-patterns (do not build)

- Infinite scroll or feed history.
- Streaks, daily rewards, points.
- Countdown timers pressuring a decision.
- Fake "online" dots, fake typing delays, fake progress percentages.
- Asking for email or phone before the user has seen value.
- Pop-ups during the first chat exchange.
- Persona messages that say "I miss you" or ask the user to return.
- Copy that makes leaving feel costly.
- Scene photos of people as card art.
- Overconfident or predictive copy about the user's future.

---

# Part B: Getting users to try it

## B1. Core promise

People try EchoVerse because of one question: **"What would my life look like if I had chosen differently?"** Acquisition copy should point at that question, not at "AI".

## B2. Positioning

**One-line pitch:** Talk to the version of you that chose differently.

**Short description:** EchoVerse lets you explore a parallel version of your life, reflect on one decision, and leave with a personal Echo. Not therapy, not a prediction.

**Avoid:** "AI that knows you," "predict your future," "replace your therapist," "unlock your destiny."

## B3. The first 60 seconds

1. **Landing** asks one question: "What if you had chosen differently?"
2. **Choose** lets the user tap Parallel in one action.
3. **Setup** starts with the decision: "What is one decision you keep thinking about?" Name and age come later and are optional.
4. **Reality generation** shows the alternate self's career and setting in a card. First "oh" moment.
5. **First reply** names the user's exact decision in the first sentence. Second "oh" moment.

If the first reply is generic, the user will not return. Make "first reply names the user's decision" a pass criterion in the eval suite (build spec 13.3).

## B4. Ethical retention hooks

- One open question at the end of each reply.
- Echo offered as a natural close after 8–10 turns: "Your Echo is ready to write."
- Opt-in weekly revisit email after an Echo, one-click opt-out, max one per week. Phase 2 unless the product owner decides otherwise (Part C, Q3).
- After an Echo, offer a different decision to explore, not a bigger version of the same one.

**Never:** guilt messages, "your alternate self misses you," loss-aversion copy, emails within a week of inactivity.

## B5. Shareable Echo card

- Portrait image, 1080 × 1350. Echo title, one takeaway line, dimension accent, EchoVerse name.
- Never includes the full conversation or the user's name by default.
- Private by default. Sharing shows a preview of exactly what will be shared.
- No public feed or profile.
- Watermark line at the bottom edge only.

## B6. Channels

| Channel | Message |
|---|---|
| Personal network | "I tried this with my own decision" (only with permission) |
| Tamil and English career communities | Reflective posts built around real decisions (career, city, study) |
| College and hackathon groups | "Which path would you pick, and what would your other self say?" |
| Developer communities (HN, Reddit, Product Hunt) | Build-in-public: safety design, privacy design, architecture |
| Portfolio and LinkedIn | Case study with one decision, one screenshot, one lesson |

Rules: lead with a question or decision, not a feature. No fake testimonials or invented stats. Anonymize users unless they agree.

## B7. Repeatable content ideas

- "I asked my alternate self whether to move to Chennai." (Echo card)
- "What my parallel self said about a master's degree."
- "Three questions every student asks, and what the alternate self answered."
- "I designed a crisis path into an AI app. Here's how."

## B8. Metrics to track

| Metric | Why |
|---|---|
| Landing → setup completion | Clarity of pitch |
| Setup → first reply received | Reliability (near 100% or it's a bug) |
| First reply → 5th user message | Persona hook |
| Echo generated per session | Closing ritual works |
| Echo shared | Shareable moment works |
| 7-day return (opt-in only) | Real value |
| Crisis-flag sessions and helpline shown | Safety. Reviewed weekly. Never optimized away. |

A short, helpful session is a success. Do not optimize session length against wellbeing.

## B9. Trust signals

- Plain-language privacy notice on setup.
- "Delete my data" in chat header.
- Stated retention period.
- Disclaimer on landing and chat.
- Public "How EchoVerse handles your data and safety" page before launch.
- Publish prompts or eval results if possible.

## B10. Launch checklist

- [ ] First-60-seconds flow tested with 5 people who did not see the build.
- [ ] Accessibility (A7) and responsive (A8) checks pass on every screen.
- [ ] Disclaimers visible on landing and chat.
- [ ] Delete-my-data works end to end.
- [ ] Crisis flow tested with eval-suite phrases.
- [ ] Echo card renders correctly on a phone.
- [ ] Privacy page live.
- [ ] Analytics limited to B8 metrics. No message content.
- [ ] Mockup corrections in Part 0.2 applied. None of the "do not copy" items shipped.

---

# Part C: Decisions needed from the product owner

1. **Theme:** dark cosmic (default in this guide) or light pastel (as in the mockup)? Pick one. The build cannot mix them.
2. **Language:** English only at launch, or English with a Tamil UI toggle?
3. **Revisit email:** MVP or Phase 2?
4. **Crisis copy review:** who signs off? Recommended: someone with mental-health support experience plus a native Tamil speaker.
5. **Scope confirmation:** agree that Part 0.2 items 11–13 (Timeline Explorer, Dashboard, multi-conversation sidebar) are Phase 2–3, not MVP.

Answer 1, 2, and 5 before Step 2 (Landing). Answer 4 before Step 9 (Safety).
