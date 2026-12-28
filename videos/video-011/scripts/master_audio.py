#!/usr/bin/env python3
"""
SakuSains Video 011 — Stage 2 Final Audio Mastering Pipeline (EFFECTSOUND.md v2.0.0)

Locks all Freesound Foley, SFX, Ambience, and sidechain-ducked Music cues to the exact
ElevenLabs V4 recording (50.442s + 0.30s lead-in + 1.258s tail = 52.000s / 2,340 frames @ 45 FPS).
"""

import json
import os
import subprocess

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "audio", "source")
PROC_DIR = os.path.join(BASE, "assets", "audio", "processed")
PUB_DIR = os.path.join(BASE, "public", "audio")
QA_DIR = os.path.join(BASE, "qa")
TOTAL_SEC = 52.0
LEAD_IN_SEC = 0.30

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

    segments = [
        {"id": 1, "raw_start": 0.09, "raw_end": 2.43, "video_start": 0.39, "video_end": 2.73, "text": "Coba siram tangan berminyak pakai air saja."},
        {"id": 2, "raw_start": 2.83, "raw_end": 3.74, "video_start": 3.13, "video_end": 4.04, "text": "Kok masih licin?"},
        {"id": 3, "raw_start": 4.10, "raw_end": 6.91, "video_start": 4.40, "video_end": 7.21, "text": "Tapi begitu pakai sabun, minyaknya langsung hilang."},
        {"id": 4, "raw_start": 7.16, "raw_end": 8.13, "video_start": 7.46, "video_end": 8.43, "text": "Kenapa bisa begitu?"},
        {"id": 5, "raw_start": 8.52, "raw_end": 11.22, "video_start": 8.82, "video_end": 11.52, "text": "Air itu molekul polar yang saling berikatan erat."},
        {"id": 6, "raw_start": 11.47, "raw_end": 17.15, "video_start": 11.77, "video_end": 17.45, "text": "Sementara minyak bersifat nonpolar, jadi air kesulitan membawanya dan memilih lewat begitu saja.", "micro_split_sec": 13.85},
        {"id": 7, "raw_start": 17.37, "raw_end": 19.15, "video_start": 17.67, "video_end": 19.45, "text": "Nah, sabun punya trik unik!"},
        {"id": 8, "raw_start": 19.39, "raw_end": 25.85, "video_start": 19.69, "video_end": 26.15, "text": "Molekul surfaktannya punya dua sisi: kepala hidrofilik yang suka air, dan ekor hidrofobik yang mudah menempel ke minyak.", "micro_split_sec": 21.68},
        {"id": 9, "raw_start": 26.07, "raw_end": 30.24, "video_start": 26.37, "video_end": 30.54, "text": "Saat bertemu, ekornya menyusup ke minyak dan kepalanya menghadap ke air."},
        {"id": 10, "raw_start": 30.43, "raw_end": 36.11, "video_start": 30.73, "video_end": 36.41, "text": "Ini menurunkan tegangan antarmuka. Ketika konsentrasinya cukup, molekul sabun bahkan membentuk misel.", "micro_split_sec": 32.72},
        {"id": 11, "raw_start": 36.30, "raw_end": 47.09, "video_start": 36.60, "video_end": 47.39, "text": "Saat tangan digosok, lapisan minyak terlepas jadi tetesan kecil berlapis sabun, lalu mudah terbawa saat dibilas. Jadi, sabun tidak menghancurkan minyak, melainkan menjembatani minyak dan air!", "micro_splits_sec": [41.00, 42.90, 45.11]},
        {"id": 12, "raw_start": 47.29, "raw_end": 50.20, "video_start": 47.59, "video_end": 50.50, "text": "SakuSains. Kenali Dunia, Pahami Sains!"},
    ]

    with open(seg_json, "w", encoding="utf-8") as f:
        json.dump({
            "method": "numpy 10ms RMS VAD (-36dB, min_gap=0.18s) cross-checked with ffmpeg silencedetect (-34dB/-38dB); Whisper/MFA unavailable on VPS",
            "source_file": "assets/audio/source/narration-original.mp3",
            "source_duration_sec": round(dur, 3),
            "lead_in_sec": LEAD_IN_SEC,
            "target_master_sec": TOTAL_SEC,
            "target_frames_45fps": int(TOTAL_SEC * 45),
            "segment_count": len(segments),
            "segments": segments,
        }, f, indent=2, ensure_ascii=False)

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", clean_wav,
        "-af",
        f"adelay={int(LEAD_IN_SEC * 1000)}|{int(LEAD_IN_SEC * 1000)},"
        f"apad=whole_dur={TOTAL_SEC}",
        "-t", str(TOTAL_SEC), "-ac", "2", "-ar", "48000",
        "-c:a", "pcm_s16le", edited_wav
    ])
    return edited_wav, TOTAL_SEC


def build_mix():
    narration_orig = os.path.join(SRC_DIR, "narration-original.mp3")
    if not os.path.exists(narration_orig):
        raise FileNotFoundError(f"Expected ElevenLabs V4 MP3 at {narration_orig}")

    narr_wav, dur = prepare_narration(narration_orig)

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
        "-i", narr_wav,     # 9
    ]

    fg = []
    fg.append(
        f"[8:a]aresample=48000,aformat=channel_layouts=stereo,"
        f"atrim=0:{dur},asetpts=PTS-STARTPTS,"
        f"equalizer=f=2400:t=q:w=1.0:g=-2.8,"
        f"afade=t=in:st=0:d=0.6,afade=t=out:st={dur - 1.8:.2f}:d=1.8,"
        f"volume=0.34[music_raw]"
    )

    fg.append(
        "[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[tw1][tw2];"
        "[tw1]atrim=0:4.35,asetpts=PTS-STARTPTS,highpass=f=130,afade=t=in:st=0:d=0.18,afade=t=out:st=3.75:d=0.6,volume=0.38[a_tap1];"
        "[tw2]atrim=1.0:3.50,asetpts=PTS-STARTPTS,highpass=f=130,afade=t=in:st=0:d=0.18,afade=t=out:st=1.95:d=0.55,adelay=40850|40850,volume=0.40[a_tap2]"
    )

    fg.append(
        "[3:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=0:1.6,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.2:d=0.4,"
        "adelay=4100|4100,volume=0.52[a_pump]"
    )

    fg.append(
        "[2:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=1.0:5.25,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.15,afade=t=out:st=3.65:d=0.6,"
        "adelay=4400|4400,volume=0.38[a_lather]"
    )
    fg.append(
        "[1:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=2.0:6.75,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.18,afade=t=out:st=4.15:d=0.6,"
        "adelay=36400|36400,volume=0.38[a_rub]"
    )

    fg.append(
        "[5:a]aresample=48000,aformat=channel_layouts=stereo,"
        "atrim=0:28.4,asetpts=PTS-STARTPTS,highpass=f=110,lowpass=f=680,"
        "afade=t=in:st=0:d=0.9,afade=t=out:st=27.2:d=1.2,"
        "adelay=8400|8400,volume=0.12[a_micro]"
    )

    fg.append(
        "[4:a]aresample=48000,aformat=channel_layouts=stereo,lowpass=f=5000,asplit=5[w1][w2][w3][w4][w5];"
        "[w1]atrim=0:1.4,asetpts=PTS-STARTPTS,afade=t=out:st=1.0:d=0.4,adelay=8450|8450,volume=0.48[a_w1];"
        "[w2]atrim=0:1.3,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.4,adelay=17400|17400,volume=0.40[a_w2];"
        "[w3]atrim=0:1.4,asetpts=PTS-STARTPTS,afade=t=out:st=1.0:d=0.4,adelay=26100|26100,volume=0.44[a_w3];"
        "[w4]atrim=0:1.3,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.4,adelay=42750|42750,volume=0.44[a_w4];"
        "[w5]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.8:d=0.4,adelay=47350|47350,volume=0.42[a_w5]"
    )

    fg.append(
        "[6:a]aresample=48000,aformat=channel_layouts=stereo,asplit=3[b1][b2][b3];"
        "[b1]atrim=0.2:2.2,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.6:d=0.4,adelay=33600|33600,volume=0.42[a_bub1];"
        "[b2]atrim=2.5:4.5,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.5:d=0.5,adelay=41250|41250,volume=0.42[a_bub2];"
        "[b3]atrim=5.0:7.4,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05,afade=t=out:st=1.7:d=0.7,adelay=47650|47650,volume=0.34[a_bub3]"
    )

    fg.append(
        "[7:a]aresample=48000,aformat=channel_layouts=stereo,asplit=3[d1][d2][d3];"
        "[d1]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=9100|9100,volume=0.46[a_drop1];"
        "[d2]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=18100|18100,volume=0.46[a_drop2];"
        "[d3]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=0.3,adelay=30750|30750,volume=0.48[a_drop3]"
    )

    sfx_labels = [
        "[a_tap1]", "[a_tap2]", "[a_pump]", "[a_lather]", "[a_rub]",
        "[a_micro]", "[a_w1]", "[a_w2]", "[a_w3]", "[a_w4]", "[a_w5]",
        "[a_bub1]", "[a_bub2]", "[a_bub3]", "[a_drop1]", "[a_drop2]", "[a_drop3]"
    ]
    fg.append(f"{''.join(sfx_labels)}amix=inputs={len(sfx_labels)}:normalize=0:dropout_transition=0[sfx_bus]")

    fg.append("[9:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.40,asplit=2[narr_main][narr_sc]")
    fg.append(
        "[music_raw][narr_sc]sidechaincompress="
        "threshold=0.025:ratio=4.8:attack=18:release=240[music_ducked]"
    )
    fg.append("[sfx_bus]volume=0.68[sfx_level]")
    fg.append(
        "[narr_main][music_ducked][sfx_level]amix=inputs=3:normalize=0:dropout_transition=0,"
        "alimiter=limit=0.87[master]"
    )

    pre_wav = os.path.join(PROC_DIR, "audio-mix-pre.wav")
    mix_wav = os.path.join(PROC_DIR, "audio-mix.wav")
    final_mp3 = os.path.join(PUB_DIR, "final-mix.mp3")
    spec_png = os.path.join(QA_DIR, "audio-spectrogram.png")
    wave_png = os.path.join(QA_DIR, "narration-waveform.png")

    run([
        "ffmpeg", "-y", "-threads", "2", *inputs,
        "-filter_complex", ";".join(fg),
        "-map", "[master]", "-t", f"{dur:.3f}",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", pre_wav
    ])

    ln_probe = subprocess.run([
        "ffmpeg", "-i", pre_wav,
        "-af", "loudnorm=I=-16.0:TP=-1.5:LRA=5.5:print_format=json",
        "-f", "null", "-"
    ], capture_output=True, text=True).stderr
    ln = json.loads(ln_probe[ln_probe.rfind("{"):ln_probe.rfind("}") + 1])

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", pre_wav,
        "-af",
        f"loudnorm=I=-16.0:TP=-1.5:LRA=5.5:"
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

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", narr_wav,
        "-lavfi", "showwavespic=s=1280x240:colors=#38BDF8",
        "-frames:v", "1", wave_png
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

    print("MODE: STAGE 2 FINAL (ElevenLabs V4 narration synced & sidechain-ducked)")
    print(f"MASTER WAV: {mix_wav} ({probe_duration(mix_wav):.3f}s)")
    print(f"FINAL MP3:  {final_mp3} ({probe_duration(final_mp3):.3f}s, {os.path.getsize(final_mp3)/1e6:.2f} MB)")
    print(f"SPECTROGRAM: {spec_png}")
    print(f"WAVEFORM:    {wave_png}")
    print("LOUDNESS:", " | ".join(metrics))
    print("SILENCES:", "; ".join(silences) if silences else "none")


if __name__ == "__main__":
    build_mix()
