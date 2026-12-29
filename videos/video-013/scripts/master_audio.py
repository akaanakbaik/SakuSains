#!/usr/bin/env python3
import json
import os
import subprocess
import numpy as np

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "audio", "source")
PROC_DIR = os.path.join(BASE, "assets", "audio", "processed")
PUB_DIR = os.path.join(BASE, "public", "audio")
QA_DIR = os.path.join(BASE, "qa")
TOTAL_SEC = 60.0
SR = 48000

os.makedirs(PROC_DIR, exist_ok=True)
os.makedirs(PUB_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)


def run(cmd):
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{res.stderr[-1200:]}")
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
        "equalizer=f=3200:t=q:w=1.0:g=1.5,"
        "acompressor=threshold=-20dB:ratio=2.4:attack=15:release=140:makeup=2,"
        f"aresample={SR}",
        "-ac", "2", "-c:a", "pcm_s16le", clean_wav
    ])

    raw_dur = probe_duration(clean_wav)
    pcm = subprocess.run([
        "ffmpeg", "-v", "error", "-i", clean_wav,
        "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"
    ], capture_output=True).stdout
    audio = np.frombuffer(pcm, dtype=np.float32).reshape(-1, 2)
    total_samples = int(round(TOTAL_SEC * SR))
    out = np.zeros((total_samples, 2), dtype=np.float32)

    chunks = [
        (0.000, 5.490, 0.550, "Lihat paku besi ini. Magnetnya belum menyentuh, tapi pakunya sudah bergeser mendekat..."),
        (5.490, 8.900, 0.550, "Kok bisa? Dari mana datangnya tarikan tanpa sentuhan ini?"),
        (8.900, 15.180, 0.250, "Rahasianya ada di sekitar magnet. Meski tampak kosong, ruang itu dipenuhi medan magnet yang tak terlihat."),
        (15.180, 24.555, 0.450, "Di dalam besi, atom-atomnya punya sifat magnetik yang berkelompok membentuk wilayah bernama domain magnetik. Awalnya, arahnya acak sehingga saling meniadakan."),
        (24.555, 31.415, 0.250, "Saat magnet mendekat, medannya mengubah susunan itu. Domain yang searah membesar, sementara yang lain bergeser sejajar."),
        (31.415, 39.255, 0.200, "Hasilnya, besi ikut termagnetisasi! Sisi terdekatnya membentuk kutub berlawanan, lalu gaya tarik menggerakkan paku hingga menempel."),
        (39.255, 46.970, 0.900, "Menariknya, tidak semua logam tertarik sekuat besi. Tembaga dan aluminium tidak punya domain seperti itu, jadi reaksinya sangat lemah."),
        (46.970, 51.650, 0.250, "Jadi, meski tanpa sentuhan, medan magnet bekerja diam-diam di dalam besi."),
        (51.650, raw_dur, 0.300, "SakuSains. Kenali Dunia, Pahami Sains!"),
    ]

    fade_n = int(0.015 * SR)
    cursor = 0
    placed_segments = []

    for idx, (st, en, gap_before, text) in enumerate(chunks, 1):
        cursor += int(round(gap_before * SR))
        s0 = max(0, int(round(st * SR)))
        s1 = min(len(audio), int(round(en * SR)))
        seg = audio[s0:s1].copy()
        if len(seg) > fade_n * 2:
            ramp = np.linspace(0.0, 1.0, fade_n, dtype=np.float32)[:, None]
            seg[:fade_n] *= ramp
            seg[-fade_n:] *= ramp[::-1]
        end_pos = min(total_samples, cursor + len(seg))
        write_len = end_pos - cursor
        out[cursor:end_pos] += seg[:write_len]
        placed_segments.append({
            "id": idx,
            "raw_start": round(st, 3),
            "raw_end": round(en, 3),
            "gap_inserted_before_sec": round(gap_before, 3),
            "video_start": round(cursor / SR, 3),
            "video_end": round(end_pos / SR, 3),
            "text": text,
        })
        cursor = end_pos

    i16 = np.clip(out * 32767.0, -32768, 32767).astype(np.int16)
    proc = subprocess.run([
        "ffmpeg", "-y", "-threads", "2", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-",
        "-c:a", "pcm_s16le", edited_wav
    ], input=i16.tobytes(), capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Failed writing edited wav: {proc.stderr.decode()[-500:]}")

    with open(seg_json, "w", encoding="utf-8") as f:
        json.dump({
            "method": "numpy 10ms RMS VAD (-36dB, min_gap=0.18s) cross-checked with ffmpeg silencedetect (-34dB); Whisper/MFA unavailable on VPS",
            "source_file": "assets/audio/source/narration-original.mp3",
            "source_duration_sec": round(raw_dur, 3),
            "time_stretch_applied": 1.0,
            "target_master_sec": TOTAL_SEC,
            "target_frames_45fps": int(TOTAL_SEC * 45),
            "segment_count": len(placed_segments),
            "segments": placed_segments,
            "tail_resolve_sec": round(TOTAL_SEC - placed_segments[-1]["video_end"], 3),
        }, f, indent=2, ensure_ascii=False)

    return edited_wav, placed_segments


def build_mix():
    narration_orig = os.path.join(SRC_DIR, "narration-original.mp3")
    if not os.path.exists(narration_orig):
        raise FileNotFoundError(f"Missing {narration_orig}")

    narr_wav, segs = prepare_narration(narration_orig)

    nail_slide = find_source("foley_nail_slide_")
    magnet_glide = find_source("foley_magnet_glide_")
    field_shimmer = find_source("sfx_field_shimmer_")
    micro_trans = find_source("sfx_micro_transition_")
    micro_amb = find_source("amb_micro_crystal_")
    domain_shift = find_source("sfx_domain_shift_")
    magnet_snap = find_source("foley_magnet_snap_")
    copper_tap = find_source("foley_copper_tap_")
    alum_tap = find_source("foley_aluminum_tap_")
    closing_chime = find_source("sfx_closing_chime_")
    music = find_source("music_science_")

    inputs = [
        "-i", nail_slide,      # 0
        "-i", magnet_glide,    # 1
        "-i", field_shimmer,   # 2
        "-i", micro_trans,     # 3
        "-i", micro_amb,       # 4
        "-i", domain_shift,    # 5
        "-i", magnet_snap,     # 6
        "-i", copper_tap,      # 7
        "-i", alum_tap,        # 8
        "-i", closing_chime,   # 9
        "-stream_loop", "-1", "-i", music,  # 10
        "-i", narr_wav,        # 11
    ]

    fc = ";".join([
        # Hook nail slide (0.35s)
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,lowpass=f=6500,volume=0.38,afade=t=in:st=0:d=0.10,afade=t=out:st=2.0:d=0.45,adelay=350|350[nail1]",
        # Magnet approach subtle glide (1.1s)
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,lowpass=f=4500,volume=0.28,afade=t=in:st=0:d=0.12,afade=t=out:st=0.5:d=0.25,adelay=1100|1100[mag1]",
        # Magnetic field shimmer (non-literal, 10.1s -> 17.5s)
        f"[2:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=160,lowpass=f=4200,volume=0.20,atrim=0:7.4,afade=t=in:st=0:d=0.9,afade=t=out:st=5.8:d=1.6,adelay=10100|10100[shimmer]",
        # Macro->Micro transition (16.4s)
        f"[3:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=140,lowpass=f=5000,volume=0.42,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.6,adelay=16400|16400[tr_in]",
        # Micro->Macro return transition (33.3s)
        f"[3:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=180,lowpass=f=5600,volume=0.38,areverse,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.6,adelay=33300|33300[tr_out]",
        # Microscopic ambience bed (16.8s -> 34.0s, subtle non-literal)
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=70,lowpass=f=1400,volume=0.14,atrim=0:17.2,afade=t=in:st=0:d=1.2,afade=t=out:st=15.0:d=2.2,adelay=16800|16800[mamb]",
        # Domain alignment shift texture (27.1s -> 31.6s, non-literal)
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=220,lowpass=f=4800,volume=0.22,atrim=0:4.4,afade=t=in:st=0:d=0.5,afade=t=out:st=3.1:d=1.3,adelay=27100|27100[dshift]",
        # Payoff nail slide (40.7s) + crisp snap contact right at frame 1872 (41.60s)
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,lowpass=f=6800,atrim=0:0.95,volume=0.45,afade=t=in:st=0:d=0.08,afade=t=out:st=0.72:d=0.23,adelay=40700|40700[nail2]",
        f"[6:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=110,lowpass=f=8500,volume=0.72,atrim=0:1.2,afade=t=out:st=0.75:d=0.45,adelay=41580|41580[snap]",
        # Material comparison taps: Copper (46.2s) & Aluminum (47.4s)
        f"[7:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=150,volume=0.44,atrim=0:0.85,afade=t=out:st=0.55:d=0.30,adelay=46200|46200[cu_tap]",
        f"[8:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=220,volume=0.38,atrim=0:0.65,afade=t=out:st=0.40:d=0.25,adelay=47400|47400[al_tap]",
        # SakuSains closing warm chime (58.05s)
        f"[9:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=180,volume=0.44,atrim=0:1.6,afade=t=in:st=0:d=0.04,afade=t=out:st=0.9:d=0.7,adelay=58050|58050[chime]",
        # Music bed (looped & trimmed to 60.0s, warm minimal)
        f"[10:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS,highpass=f=65,lowpass=f=6500,volume=0.26,afade=t=in:st=0:d=0.8,afade=t=out:st=57.8:d=2.2[mus_raw]",
        # Narration split for sidechain ducking
        f"[11:a]aresample={SR},aformat=channel_layouts=stereo,volume=1.0,asplit=2[narr_sc][narr_main]",
        # Sidechain duck music under narration
        "[mus_raw][narr_sc]sidechaincompress=threshold=0.03:ratio=4.5:attack=20:release=260[mus_duck]",
        # Sum SFX + Ambience + Ducked Music + Narration
        "[nail1][mag1][shimmer][tr_in][tr_out][mamb][dshift][nail2][snap][cu_tap][al_tap][chime][mus_duck][narr_main]"
        f"amix=inputs=14:duration=longest:normalize=0,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS[premix]",
    ])

    premix_wav = os.path.join(PROC_DIR, "audio-premix.wav")
    run([
        "ffmpeg", "-y", "-threads", "2", *inputs,
        "-filter_complex", fc, "-map", "[premix]",
        "-ac", "2", "-ar", str(SR), "-c:a", "pcm_s16le", premix_wav
    ])

    pass1 = run([
        "ffmpeg", "-hide_banner", "-nostats", "-threads", "2", "-i", premix_wav,
        "-af", "loudnorm=I=-16.2:TP=-1.8:LRA=4.5:print_format=json",
        "-f", "null", "-"
    ])
    stderr_lines = pass1.stderr
    j_start = stderr_lines.rfind("{")
    j_end = stderr_lines.rfind("}") + 1
    stats = json.loads(stderr_lines[j_start:j_end])

    mix_wav = os.path.join(PROC_DIR, "audio-mix.wav")
    ln_filter = (
        f"loudnorm=I=-16.2:TP=-1.8:LRA=4.5:linear=true:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", premix_wav,
        "-af", f"{ln_filter},alimiter=limit=0.84:level=disabled",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "-t", str(TOTAL_SEC), mix_wav
    ])

    final_mp3 = os.path.join(PUB_DIR, "final-mix.mp3")
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", mix_wav,
        "-c:a", "libmp3lame", "-b:a", "192k", "-ar", str(SR), "-ac", "2",
        "-t", str(TOTAL_SEC), final_mp3
    ])

    ebur = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", final_mp3,
        "-af", "ebur128=peak=true", "-f", "null", "-"
    ]).stderr
    sil = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", final_mp3,
        "-af", "silencedetect=n=-45dB:d=0.35", "-f", "null", "-"
    ]).stderr
    spec_path = os.path.join(QA_DIR, "audio-spectrogram.png")
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", final_mp3,
        "-lavfi", "showspectrumpic=s=1280x512:mode=combined:legend=1", spec_path
    ])

    report = {
        "duration_sec": round(probe_duration(final_mp3), 3),
        "pass1_measured": stats,
        "ebur128_tail": ebur.splitlines()[-14:],
        "silences_45db": [l for l in sil.splitlines() if "silence_" in l],
        "spectrogram": "qa/audio-spectrogram.png",
        "segments_count": len(segs),
    }
    with open(os.path.join(QA_DIR, "audio-metrics.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print("=== FINAL AUDIO MASTER COMPLETE ===")
    print(f"Duration: {report['duration_sec']}s")
    print("\n".join(report["ebur128_tail"]))
    print("Silences (-45dB, >=0.35s):", report["silences_45db"] if report["silences_45db"] else "NONE")


if __name__ == "__main__":
    build_mix()
