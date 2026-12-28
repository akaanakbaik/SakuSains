# Rule: Idea-to-Script & Anti-Gacha Storyboard Generator

Turn a vague 1-sentence topic into **3 ready-to-render story angles, a tight spoken script, and a deterministic beat JSON** — eliminating blank-page fatigue, prompt guesswork, and failed AI video retries.

---

## 1. When to Load This Rule
Load `rules/idea-to-script.md` whenever the user:
- Has only a rough topic, link, or 1-sentence idea (no script, no audio, no storyboard yet).
- Says they are stuck figuring out the story angle, hook, dialogue, or prompt.
- Wants to go straight from `"make a video about X"` to a verified `.mp4` without trial-and-error gacha renders.

---

## 2. Step 1 — Generate 3 Distinct Story Angles from 1 Topic
Given any raw `[TOPIC]` (e.g., `"kenapa gaji freelancer cepat habis"`), synthesize **3 concrete angles** mapped directly to our deterministic formats:

1. **Angle 01 — Myth vs Fact / Hook Kontra** -> maps to `motion-choreography.md` (`9:16`)
   - *Structure*: Contrarian 1-line Hook (`0–2.5s`) -> Shocking Metric / Proof (`2.5–6s`) -> 3 Concrete Fixes (`6–11s`) -> Clear CTA (`11–14s`).
2. **Angle 02 — Relatable 2-Host Comedy / Debate** -> maps to `cartoon-podcast-9x16.md` (`9:16`)
   - *Structure*: Relatable Mistake Setup (`0–3s`) -> Host vs Guest Punchline + Cutaway Prop (`3–9s`) -> Practical Takeaway (`9–13s`) -> Sign-off (`13–15s`).
3. **Angle 03 — Case Study / Tech Breakdown** -> maps to `explainer-3d-editorial.md` (`16:9` or `9:16`)
   - *Structure*: Monolith Problem (`0–4s`) -> 3-Step Timeline (`4–12s`) -> Before vs After Comparison + Lower-Third (`12–18s`).

### Selection Mode
- **Auto-Render Mode (default when user asks to "make/render the video now")**: Pick the strongest angle for the topic, output a short 3-line summary of the chosen concept, lock the storyboard JSON immediately, and proceed straight to audio + `.mp4` render.
- **Pick-First Mode (when user asks for options first)**: Present the 3 one-sentence hooks (`1`, `2`, `3`) and ask the user to reply with a number to trigger immediate `.mp4` generation.

---

## 3. Step 2 — Lock Spoken Beats Before Rendering (Zero Prompt Gacha)
Before writing any visual code, lock a beat array where every beat respects strict mobile constraints (`rules/anti-ai-slop.md`):
- **Max 10–12 words per beat** (3–4 seconds spoken naturally at `~2.4 words/sec`).
- **Natural human voice**: Write short spoken phrases in casual Indonesian or English as requested — zero AI cliché filler (*"di era digital saat ini"*, *"revolusioner"*, *"tanpa batas"*).
- **Pre-assigned visual asset per beat**: Explicitly tag each beat with its exact visual (`stat`, `prop`, `timeline`, `compare`, or `code-block`) so nothing is ambiguous during rendering.

Example locked beat schema:
```json
[
  {
    "id": "hook",
    "speaker": "host",
    "text": "Gaji freelancer sering habis duluan sebelum tanggal muda?",
    "visual": "comic_bubble_wallet_empty",
    "targetSec": 3.0
  },
  {
    "id": "fix",
    "speaker": "guest",
    "text": "Pisahin rekening jajan sama rekening pajak hari ini juga.",
    "visual": "cutaway_two_jars",
    "targetSec": 3.5
  }
]
```

---

## 4. Step 3 — Failure-Proof Deterministic Execution ("No Re-Roll From Zero")
Traditional AI video generators force users to gamble prompts and re-roll the whole video when 1 second looks wrong. Prevent that completely:
1. **Lock Audio Duration First**: Synthesize voiceover (e.g., `edge-tts` / local TTS) or measure user `.mp3`/`.wav` BEFORE computing frame counts (`totalFrames = Math.ceil(totalSec * 30)`).
2. **Patch, Never Restart**: If a beat has text overflow or awkward pacing after `visual-qa-checklist.md` inspection, edit **only** that beat's `text` or `duration` in the JSON and re-render deterministically in seconds — keeping the layout, characters, and rest of the video intact.
3. **Always Verify Output**: Check opening, midpoint, and closing stills plus `ffprobe` video+audio tracks before delivering `./out/<slug>.mp4`.
