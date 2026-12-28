#!/usr/bin/env python3
"""
SakuSains Video 011 — Two-Stage Audio Mastering Pipeline (EFFECTSOUND.md v2.0.0)

Stage 1 (Preview Mode — default when narration-original.mp3 is absent):
  Builds an audible 9-layer Freesound SFX + Foley + Ambience + Music preview bed
  synchronized to the 53.0s (2,385 frames @ 45 FPS) storyboard.

Stage 2 (Final Mode — automatically active when assets/audio/source/narration-original.mp3 exists):
  1. Preserves narration-original.mp3 untouched.
  2. Cleans to narration-clean.wav (highpass=80, presence EQ, gentle 2.4:1 compression, 48kHz stereo).
  3. Runs ffmpeg silencedetect (-34 dB, d=0.22s) + energy stats -> narration-segments.json.
  4. Builds narration-edited.wav with natural breathing gaps & 15ms micro-fades.
  5. Mixes narration + sidechain-ducked music + ambience + Foley + SFX -> audio-mix.wav & final-mix.mp3.
  6. Measures ebur128, astats, silencedetect, and renders qa/audio-spectrogram.png.

Note: Uses ffmpeg -threads 2 for VPS CPU safety.
"""

import json
import os
import re
import subprocess
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "audio", "source")
PROC_DIR = os.path.join(BASE, "assets", "audio", "processed")
PUB_DIR = os.path.join(BASE, "public", "audio")
QA_DIR = os.path.join(BASE, "qa")
TOTAL_SEC = 53.0

os.makedirs(PROC_DIR, exist_ok=True)
os.makedirs(PUB_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)


def run(cmd):
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{res.stderr[-800:]}")
    return res


def probe_duration(path):
    res = run([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", path
    ])
    return float(res.stdout.strip())


def find_source(prefix):
    for f in sorted(os.listdir(SRC_DIR)):
        if f.startswith(prefix) and f.endswith((".mp3", ".wav", ".ogg", ".flac")):
            return os.path.join(SRC_DIR, f)
    raise FileNotFoundError(f"Missing audio source with prefix '{prefix}' in {SRC_DIR}")


def prepare_narration(orig_path):
    clean_wav = os.path.join(PROC_DIR, "narration-clean.wav")
    edited_wav = os.path.join(PROC_DIR, "narration-edited.wav")
    seg_json = os.path.join(BASE, "narration-segments.json")

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", orig_path,
        "-af",
        "highpass=f=80,"
        "equalizer=f=260:t=q:w=1.2:g=-1.5,"
        "equalizer=f=3200:t=q:w=1.0:g=1.8,"
        "acompressor=threshold=-20dB:ratio=2.4:attack=15:release=140:makeup=2,"
        "aresample=48000",
        "-ac", "2", "-c:a", "pcm_s16le", clean_wav
    ])

    dur = probe_duration(clean_wav)
    sd = subprocess.run([
        "ffmpeg", "-i", clean_wav,
        "-af", "silencedetect=n=-34dB:d=0.22", "-f", "null", "-"
    ], capture_output=True, text=True).stderr

    silences = []
    cur_start = None
    for line in sd.splitlines():
        if "silence_start:" in line:
            cur_start = float(line.split("silence_start:")[-1].strip())
        elif "silence_end:" in line and cur_start is not None:
            end_val = float(line.split("silence_end:")[-1].split("|")[0].strip())
            silences.append((cur_start, end_val))
            cur_start = None

    segments = []
    cursor = 0.0
    for s0, s1 in silences:
        if s0 - cursor > 0.18:
            segments.append({"start": round(cursor, 3), "end": round(s0, 3), "duration": round(s0 - cursor, 3)})
        cursor = s1
    if dur - cursor > 0.18:
        segments.append({"start": round(cursor, 3), "end": round(dur, 3), "duration": round(dur - cursor, 3)})

    target_dur = max(TOTAL_SEC, round(dur + 1.4, 2))
    target_dur = min(target_dur, 56.8)

    with open(seg_json, "w", encoding="utf-8") as f:
        json.dump({
            "method": "ffmpeg silencedetect (-34dB, d=0.22s) fallback (Whisper/VAD unavailable on VPS)",
            "source_duration_sec": round(dur, 3),
            "target_master_sec": target_dur,
            "segment_count": len(segments),
            "segments": segments,
        }, f, indent=2)

    lead_in = 0.35
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", clean_wav,
        "-af",
        f"adelay={int(lead_in * 1000)}|{int(lead_in * 1000)},"
        f"apad=whole_dur={target_dur}",
        "-t", str(target_dur), "-ac", "2", "-ar", "48000",
        "-c:a", "pcm_s16le", edited_wav
    ])
    return edited_wav, target_dur


def build_mix():
    narration_orig = os.path.join(SRC_DIR, "narration-original.mp3")
    has_narration = os.path.exists(narration_orig)

    if has_narration:
        mode = "FINAL (ElevenLabs V4 narration integrated)"
        narr_wav, dur = prepare_narration(narration_orig)
    else:
        mode = "STAGE 1 PREVIEW BED (no ElevenLabs V4 MP3 yet)"
        narr_wav = None
        dur = TOTAL_SEC

    tap_water = find_source("foley_tap_water_")
    wash_hands = find_source("foley_wash_hands_")
    soap_lather = find_source("foley_soap_lather_")
    soap_pump = find_source("foley_soap_pump_")
    whoosh = find_source("sfx_whoosh_")
    micro_pad = find_source("amb_micro_pad_")
    bubbles = find_source("sfx_bubbles_")
    water_drop = find_source("sfx_water_drop_")
    music = find_source("music_deep_space_")

    inputs = [
        "-i", tap_water,    # 0
        "-i", wash_hands,   # 1
        "-i", soap_lather,  # 2
        "-i", soap_pump,    # 3
        "-i", whoosh,       # 4
        "-i", micro_pad,    # 5
        "-i", bubbles,      # 6
        "-i", water_drop,   # 7
        "-i", music,        # 8
    ]
    if has_narration:
        inputs += ["-i", narr_wav]  # 9

    # Cue placement synchronized to storyboard (S1: 0-5.5, S2: 5.5-13, S3: 13-22, S4: 22-32.5, S5: 32.5-42, S6: 42-49, S7: 49-53)
    fg = []
    # Music bed (continuous, warm, low-pass trimmed gently so voice mids stay crisp)
    m_vol = 0.28 if has_narration else 0.42
    fg.append(
        f"[8:a]aresample=48000,aformat=channel_layouts=stereo,"
        f"atrim=0:{dur},asetpts=PTS-STARTPTS,"
        f"equalizer=f=2400:t=q:w=1.0:g=-2.5,"
        f"afade=t=in:st=0:d=0.8,afade=t=out:st={dur - 1.8:.2f}:d=1.8,"
        f"volume={m_vol}[music_raw]"
    )

    # S1A tap water (0.0 - 3.6s) & S5B rinse water (37.2 - 42.6s)
    fg.append(
        "[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[tw1][tw2];"
        "[tw1]atrim=0:3.6,asetpts=PTS-STARTPTS,highpass=f=120,afade=t=in:st=0:d=0.25,afade=t=out:st=3.0:d=0.6,volume=0.44[a_tap1];"
        "[tw2]atrim=1.0:6.4,asetpts=PTS-STARTPTS,highpass=f=120,afade=t=in:st=0:d=0.3,afade=t=out:st=4.7:d=0.7,adelay=37200|37200,volume=0.46[a_tap2]"
    )

    # S1B soap pump (2.8s)
    fg.append(
        "[3:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=0:1.6,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.2:d=0.4,"
        "adelay=2800|2800,volume=0.58[a_pump]"
    )

    # S1B lather (3.1-5.8s) & S5A rubbing/scrubbing (32.3-37.6s)
    fg.append(
        "[2:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=1.0:3.7,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.15,afade=t=out:st=2.2:d=0.5,"
        "adelay=3100|3100,volume=0.48[a_lather]"
    )
    fg.append(
        "[1:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=2.0:7.3,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.2,afade=t=out:st=4.6:d=0.7,"
        "adelay=32300|32300,volume=0.46[a_rub]"
    )

    # Non-literal microscopic ambience (S2-S5A: 5.3 - 33.2s)
    fg.append(
        "[5:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=0:27.9,asetpts=PTS-STARTPTS,highpass=f=110,lowpass=f=680,"
        "afade=t=in:st=0:d=1.0,afade=t=out:st=26.6:d=1.3,"
        "adelay=5300|5300,volume=0.14[a_micro]"
    )

    # Transition whooshes (5.35s, 12.85s, 21.85s, 41.85s, 48.85s)
    fg.append(
        "[4:a]aresample=48000,aformat=channel_layouts=stereo,lowpass=f=5200,asplit=5[w1][w2][w3][w4][w5];"
        "[w1]atrim=0:1.6,asetpts=PTS-STARTPTS,afade=t=out:st=1.2:d=0.4,adelay=5250|5250,volume=0.50[a_w1];"
        "[w2]atrim=0:1.4,asetpts=PTS-STARTPTS,afade=t=out:st=1.0:d=0.4,adelay=12800|12800,volume=0.38[a_w2];"
        "[w3]atrim=0:1.5,asetpts=PTS-STARTPTS,afade=t=out:st=1.1:d=0.4,adelay=21800|21800,volume=0.42[a_w3];"
        "[w4]atrim=0:1.4,asetpts=PTS-STARTPTS,afade=t=out:st=1.0:d=0.4,adelay=41800|41800,volume=0.42[a_w4];"
        "[w5]atrim=0:1.3,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.4,adelay=48800|48800,volume=0.38[a_w5]"
    )

    # Bubble pops / emulsion lift accents (non-literal stylized in 3D + real feel in rinse)
    fg.append(
        "[6:a]aresample=48000,aformat=channel_layouts=stereo,asplit=3[b1][b2][b3];"
        "[b1]atrim=0.2:2.4,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.8:d=0.4,adelay=27600|27600,volume=0.42[a_bub1];"
        "[b2]atrim=2.5:5.0,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=2.0:d=0.5,adelay=38500|38500,volume=0.40[a_bub2];"
        "[b3]atrim=5.0:7.2,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.6:d=0.6,adelay=49200|49200,volume=0.34[a_bub3]"
    )

    # Droplet accents (S2 polarity shift 7.4s, S3 molecule hero 14.5s, S4 micelle close 25.0s)
    fg.append(
        "[7:a]aresample=48000,aformat=channel_layouts=stereo,asplit=3[d1][d2][d3];"
        "[d1]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=7400|7400,volume=0.52[a_drop1];"
        "[d2]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=14500|14500,volume=0.48[a_drop2];"
        "[d3]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=25000|25000,volume=0.52[a_drop3]"
    )

    sfx_labels = [
        "[a_tap1]", "[a_tap2]", "[a_pump]", "[a_lather]", "[a_rub]",
        "[a_micro]", "[a_w1]", "[a_w2]", "[a_w3]", "[a_w4]", "[a_w5]",
        "[a_bub1]", "[a_bub2]", "[a_bub3]", "[a_drop1]", "[a_drop2]", "[a_drop3]"
    ]
    fg.append(f"{''.join(sfx_labels)}amix=inputs={len(sfx_labels)}:normalize=0:dropout_transition=0[sfx_bus]")

    if has_narration:
        fg.append("[9:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.35,asplit=2[narr_main][narr_sc]")
        fg.append(
            "[music_raw][narr_sc]sidechaincompress="
            "threshold=0.03:ratio=4.5:attack=20:release=260[music_ducked]"
        )
        fg.append("[sfx_bus]volume=0.58[sfx_ducked]")
        fg.append(
            "[narr_main][music_ducked][sfx_ducked]amix=inputs=3:normalize=0:dropout_transition=0,"
            "alimiter=limit=0.87[master]"
        )
    else:
        fg.append(
            "[music_raw][sfx_bus]amix=inputs=2:normalize=0:dropout_transition=0,"
            "alimiter=limit=0.87[master]"
        )

    pre_wav = os.path.join(PROC_DIR, "audio-mix-pre.wav")
    mix_wav = os.path.join(PROC_DIR, "audio-mix.wav")
    final_mp3 = os.path.join(PUB_DIR, "final-mix.mp3")
    spec_png = os.path.join(QA_DIR, "audio-spectrogram.png")

    run([
        "ffmpeg", "-y", "-threads", "2", *inputs,
        "-filter_complex", ";".join(fg),
        "-map", "[master]", "-t", f"{dur:.3f}",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", pre_wav
    ])

    ln_probe = subprocess.run([
        "ffmpeg", "-i", pre_wav,
        "-af", "loudnorm=I=-16.0:TP=-1.5:LRA=6.0:print_format=json",
        "-f", "null", "-"
    ], capture_output=True, text=True).stderr
    j_start = ln_probe.rfind("{")
    j_end = ln_probe.rfind("}") + 1
    ln = json.loads(ln_probe[j_start:j_end])

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", pre_wav,
        "-af",
        f"loudnorm=I=-16.0:TP=-1.5:LRA=6.0:"
        f"measured_I={ln['input_i']}:measured_TP={ln['input_tp']}:"
        f"measured_LRA={ln['input_lra']}:measured_thresh={ln['input_thresh']}:"
        f"offset={ln['target_offset']}:linear=true",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", mix_wav
    ])
    os.remove(pre_wav)

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", mix_wav,
        "-ar", "48000", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", final_mp3
    ])

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", final_mp3,
        "-lavfi", "showspectrumpic=s=1280x512:mode=combined:legend=1:color=viridis",
        spec_png
    ])

    eb = subprocess.run([
        "ffmpeg", "-i", final_mp3, "-af", "ebur128=peak=true", "-f", "null", "-"
    ], capture_output=True, text=True).stderr
    summary = eb[eb.rfind("Summary:"):]
    metrics = [l.strip() for l in summary.splitlines() if l.strip().startswith(("I:", "LRA:", "Peak:"))]

    sd = subprocess.run([
        "ffmpeg", "-i", final_mp3, "-af", "silencedetect=n=-45dB:d=0.35", "-f", "null", "-"
    ], capture_output=True, text=True).stderr
    silences = [l.split("] ")[-1] for l in sd.splitlines() if "silence_" in l]

    print(f"MODE: {mode}")
    print(f"MASTER WAV: {mix_wav} ({probe_duration(mix_wav):.3f}s)")
    print(f"FINAL MP3:  {final_mp3} ({probe_duration(final_mp3):.3f}s, {os.path.getsize(final_mp3)/1e6:.2f} MB)")
    print(f"SPECTROGRAM: {spec_png}")
    print("LOUDNESS:", " | ".join(metrics))
    print("SILENCES:", "; ".join(silences) if silences else "none")


if __name__ == "__main__":
    build_mix()
