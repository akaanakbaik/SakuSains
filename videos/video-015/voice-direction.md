# Voice Direction — SakuSains Video 015

**Engine:** ElevenLabs **V4** (`eleven_v4`) — Manual Web UI ONLY (do not use paid API automatically).  
**Voice Settings (V4 supported only):** `stability: 0.48`, `similarity_boost: 0.78` (do NOT set `style` or `speed`; unsupported on `eleven_v4` per `elevenlabs-skills/text-to-speech/SKILL.md`).  
**Language:** Bahasa Indonesia (warm, conversational young educator).  
**SSML Notice:** NO `<break>` tags used; pacing relies on punctuation and ElevenLabs V4 `[pause]` tags.

## Tone Arc
1. **00:00–00:18 (Return & Apology):** Friendly, genuine, relaxed — like catching up with friends after a holiday break. Avoid corporate press-release stiffness.
2. **00:18–00:25 (Hook):** Light curiosity, smile audible on *"benda yang sebenarnya bening ini"*.
3. **00:25–01:08 (Core Optics):** Clear, measured, unhurried. Slight emphasis on *"pembalikan fase setengah gelombang"* and *"interferensi cahaya pada lapisan tipis"*.
4. **01:08–01:29 (Swirl & Rupture):** Vivid pacing shift — slightly hushed wonder on *black film*, gentle crisp drop on *"dan pecah."*
5. **01:29–01:45 (Takeaway & Outro):** Peaceful wrap-up, then bright cheerful energy on **`SakuSains, pelajari dunia, pahami sains!`**

## Word Count & Pacing Check
- Spoken words (excluding `[tags]`): ~215 words Indonesian.
- Target natural narration duration across 105.0s with deliberate SFX pauses: **~88–94s speech + ~11–17s intentional breathing/SFX space = 105.0s total**.
- Zero SFX instructions placed inside `voice.txt`.
- Zero em-dashes (`—`).

## Integration Path When Owner Supplies MP3
1. Save the generated ElevenLabs V4 MP3 to `videos/video-015/assets/audio/source/narration-original.mp3`.
2. Run `cd videos/video-015 && npm run audio:final` (runs `silencedetect`, segment alignment, EQ/compression, sidechain ducking, 2-pass `-16.0 LUFS` loudnorm).
3. Inspect `narration-segments.json` and `qa/audio-spectrogram.png`, align final subtitle cues if phrasing shifts >0.25s, and remux final video.
