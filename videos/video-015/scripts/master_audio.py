import argparse
import json
import os
import subprocess
import numpy as np

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "audio", "source")
PROC_DIR = os.path.join(BASE, "assets", "audio", "processed")
PUB_DIR = os.path.join(BASE, "public", "audio")
QA_DIR = os.path.join(BASE, "qa")
TOTAL_SEC = 105.0
SR = 48000
FPS = 45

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
        "-of", "default=noprint_wrappers=1:nokey=1", path,
    ])
    return float(res.stdout.strip())


def find_source(prefix):
    for f in sorted(os.listdir(SRC_DIR)):
        if f.startswith(prefix) and f.endswith((".mp3", ".wav", ".ogg", ".flac")):
            return os.path.join(SRC_DIR, f)
    raise FileNotFoundError(f"Missing audio source with prefix '{prefix}' in {SRC_DIR}")


# Exact 11 silence-midpoint editorial slices from ElevenLabs V4 100.519s MP3 (time_stretch = 1.000).
def prepare_narration(orig_path):
    clean_wav = os.path.join(PROC_DIR, "narration-clean.wav")
    edited_wav = os.path.join(PROC_DIR, "narration-edited.wav")
    seg_json = os.path.join(BASE, "narration-segments.json")

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", orig_path,
        "-af",
        "highpass=f=80,"
        "equalizer=f=260:t=q:w=1.2:g=-1.5,"
        "equalizer=f=3200:t=q:w=1.0:g=1.6,"
        "acompressor=threshold=-20dB:ratio=2.4:attack=15:release=140:makeup=2,"
        f"aresample={SR}",
        "-ac", "2", "-c:a", "pcm_s16le", clean_wav,
    ])

    raw_dur = probe_duration(clean_wav)
    pcm = subprocess.run([
        "ffmpeg", "-v", "error", "-i", clean_wav,
        "-ac", "2", "-ar", str(SR), "-f", "f32le", "-",
    ], capture_output=True).stdout
    audio = np.frombuffer(pcm, dtype=np.float32).reshape(-1, 2)

    chunks = [
        ("C01",  0.000, 13.144, 0.350, "S01 Greeting and sincere apology"),
        ("C02", 13.144, 21.897, 0.000, "S02 Thanks, holiday wish, and bubble blow bridge"),
        ("C03", 21.897, 27.621, 0.100, "S03 Macro bubble hook"),
        ("C04", 27.621, 38.145, 0.000, "S04 Microscopic film structure"),
        ("C05A", 38.145, 46.148, 0.150, "S05A Two reflections"),
        ("C05B", 46.148, 61.544, 0.000, "S05B Phase shift and interference"),
        ("C06", 61.544, 65.838, 0.150, "S06 Thickness and angle sweep"),
        ("C07", 65.838, 74.922, 0.650, "S07 Drainage, Marangoni flow, and real clip"),
        ("C08", 74.922, 89.510, 0.150, "S08 Black film and bubble rupture POP"),
        ("C09", 89.510, 97.240, 0.750, "S09 Synthesis takeaway"),
        ("C10", 97.240, raw_dur, 0.450, "S10 Social Outro slogan"),
    ]

    total_samples = int(round(TOTAL_SEC * SR))
    out = np.zeros((total_samples, 2), dtype=np.float32)
    fade_n = int(0.015 * SR)

    cursor = 0
    placed_segments = []
    for cid, st, en, gap_before, label in chunks:
        cursor += int(round(gap_before * SR))
        s0 = max(0, int(round(st * SR)))
        s1 = min(len(audio), int(round(en * SR)))
        seg = audio[s0:s1].copy()
        if len(seg) > fade_n * 2:
            ramp = np.linspace(0.0, 1.0, fade_n, dtype=np.float32)[:, None]
            seg[:fade_n] *= ramp
            seg[-fade_n:] *= ramp[::-1]
        end_pos = min(total_samples, cursor + len(seg))
        write_len = max(0, end_pos - cursor)
        if write_len > 0:
            out[cursor:end_pos] += seg[:write_len]
        v_start = cursor / SR
        v_end = end_pos / SR
        placed_segments.append({
            "id": cid,
            "raw_start": round(st, 3),
            "raw_end": round(en, 3),
            "gap_inserted_before_sec": round(gap_before, 3),
            "video_start": round(v_start, 3),
            "video_end": round(v_end, 3),
            "frame_start": round(v_start * FPS),
            "frame_end": round(v_end * FPS),
            "offset_sec": round(v_start - st, 3),
            "label": label,
        })
        cursor = end_pos

    i16 = np.clip(out * 32767.0, -32768, 32767).astype(np.int16)
    proc = subprocess.run([
        "ffmpeg", "-y", "-threads", "2", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-",
        "-c:a", "pcm_s16le", edited_wav,
    ], input=i16.tobytes(), capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.decode()[-500:])

    with open(seg_json, "w", encoding="utf-8") as fh:
        json.dump({
            "method": "11-slice silence-midpoint editorial placement from ElevenLabs V4 MP3 (silencedetect -36dB, d=0.14s)",
            "source_file": "assets/audio/source/narration-original.mp3",
            "original_upload_filename": "ElevenLabs_2026-12-30T07_19_58_Afri - Young Social Media Creator_pvc_s50_sim75_v4.mp3",
            "source_duration_sec": round(raw_dur, 3),
            "time_stretch_applied": 1.0,
            "target_master_sec": TOTAL_SEC,
            "target_frames_45fps": int(TOTAL_SEC * FPS),
            "key_pop_video_sec": 90.400,
            "key_pop_frame": 4068,
            "tail_resolve_sec": round(TOTAL_SEC - placed_segments[-1]["video_end"], 3),
            "segments": placed_segments,
        }, fh, indent=2, ensure_ascii=False)
    return edited_wav


def finalize_master(premix_wav, mode):
    pass1 = run([
        "ffmpeg", "-hide_banner", "-nostats", "-threads", "2", "-i", premix_wav,
        "-af", "loudnorm=I=-16.0:TP=-1.5:LRA=4.5:print_format=json",
        "-f", "null", "-",
    ])
    stderr_lines = pass1.stderr
    stats = json.loads(stderr_lines[stderr_lines.rfind("{"):stderr_lines.rfind("}") + 1])

    mix_wav = os.path.join(PROC_DIR, "audio-mix.wav")
    ln_filter = (
        f"loudnorm=I=-16.0:TP=-1.5:LRA=4.5:linear=true:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", premix_wav,
        "-af", f"{ln_filter},alimiter=limit=0.84:level=disabled",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "-t", str(TOTAL_SEC), mix_wav,
    ])

    final_mp3 = os.path.join(PUB_DIR, "final-mix.mp3")
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", mix_wav,
        "-c:a", "libmp3lame", "-b:a", "192k", "-ar", str(SR), "-ac", "2",
        "-t", str(TOTAL_SEC), final_mp3,
    ])

    ebur = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", final_mp3,
        "-af", "ebur128=peak=true", "-f", "null", "-",
    ]).stderr
    sil = run([
        "ffmpeg", "-hide_banner", "-nostats", "-i", final_mp3,
        "-af", "silencedetect=n=-45dB:d=0.45", "-f", "null", "-",
    ]).stderr
    spec_path = os.path.join(QA_DIR, "audio-spectrogram.png")
    run([
        "ffmpeg", "-y", "-threads", "2", "-i", final_mp3,
        "-lavfi", "showspectrumpic=s=1280x512:mode=combined:legend=1", spec_path,
    ])

    report = {
        "mode": mode,
        "duration_sec": round(probe_duration(final_mp3), 3),
        "pass1_measured": stats,
        "ebur128_tail": ebur.splitlines()[-14:],
        "silences_45db": [l for l in sil.splitlines() if "silence_" in l],
        "spectrogram": "qa/audio-spectrogram.png",
    }
    with open(os.path.join(QA_DIR, "audio-metrics.json"), "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2, ensure_ascii=False)
    print(json.dumps({"ok": True, "mode": mode, "duration_sec": report["duration_sec"], "ebur128": report["ebur128_tail"][-10:]}))


def build_mix(mode):
    amb_room = find_source("amb_room_tone_")
    blow = find_source("foley_bubble_blow_")
    pop = find_source("sfx_bubble_pop_447")
    pop_alt = find_source("sfx_bubble_pop_alt_")
    ripple = find_source("sfx_water_ripple_")
    whoosh = find_source("sfx_whoosh_soft_")
    glass = find_source("sfx_glass_harmonic_")
    chime = find_source("sfx_chime_outro_")
    music = find_source("music_doc_ambient_")

    inputs = [
        "-stream_loop", "-1", "-i", amb_room,
        "-i", blow,
        "-i", pop,
        "-i", pop_alt,
        "-stream_loop", "-1", "-i", ripple,
        "-i", whoosh,
        "-i", glass,
        "-i", chime,
        "-i", music,
    ]

    fx_chains = [
        # Ambience beds covering warm studio opening (S01-S02) and synthesis/outro (S09-S10).
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:22.5,highpass=f=85,lowpass=f=3600,volume=0.14,afade=t=in:st=0:d=0.6,afade=t=out:st=19.5:d=3.0[amb1]",
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:13.5,highpass=f=85,lowpass=f=3600,volume=0.14,afade=t=in:st=0:d=1.6,afade=t=out:st=11.0:d=2.5,adelay=91500|91500[amb2]",
        # S02 bubble blow foley synced to wand lift (f610-f780).
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:2.6,highpass=f=120,lowpass=f=4200,volume=0.42,afade=t=in:st=0:d=0.18,afade=t=out:st=1.7:d=0.9,adelay=15200|15200[blow1]",
        # S03 macro water shimmer (22.5-28.0s) and S07 drainage swirl (67.5-76.3s).
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:5.5,highpass=f=180,lowpass=f=4200,volume=0.22,afade=t=in:st=0:d=0.7,afade=t=out:st=3.7:d=1.8,adelay=22500|22500[rip1]",
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:8.8,highpass=f=180,lowpass=f=4000,volume=0.20,afade=t=in:st=0:d=0.9,afade=t=out:st=6.6:d=2.2,adelay=67500|67500[rip2]",
        # Soft transition whooshes at exact new scene boundaries.
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=110,lowpass=f=4800,volume=0.38,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.8,adelay=22150|22150[wh1]",
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=110,lowpass=f=4800,volume=0.36,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.8,adelay=27950|27950[wh2]",
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,lowpass=f=4800,volume=0.34,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.8,adelay=67100|67100[wh3]",
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,lowpass=f=4600,volume=0.32,areverse,afade=t=in:st=0:d=0.15,afade=t=out:st=1.4:d=0.8,adelay=91600|91600[wh4]",
        # Optical harmonic cues entering S05A (38.65s) and S06 (62.20s).
        f"[6:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:4.4,highpass=f=240,lowpass=f=3800,volume=0.22,afade=t=in:st=0:d=0.5,afade=t=out:st=3.0:d=1.4,adelay=38650|38650[gl1]",
        f"[6:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:4.2,highpass=f=240,lowpass=f=3800,volume=0.20,afade=t=in:st=0:d=0.5,afade=t=out:st=2.8:d=1.4,adelay=62200|62200[gl2]",
        # Exact frame 4068 @ 45 FPS = 90.400s bubble rupture payoff right on spoken "pecah!".
        f"[2:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,volume=0.82,adelay=90400|90400[pop1]",
        f"[3:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=180,volume=0.48,adelay=90442|90442[pop2]",
        # Outro chimes on S10 card reveal (99.65s) and final resolve (103.05s).
        f"[7:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:1.98,highpass=f=180,volume=0.46,afade=t=out:st=1.1:d=0.85,adelay=99650|99650[chime1]",
        f"[7:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:1.98,highpass=f=180,volume=0.42,afade=t=out:st=0.95:d=0.95,adelay=103050|103050[chime2]",
        f"[8:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS,highpass=f=60,lowpass=f=6800,volume={'0.34' if mode == 'final' else '0.42'},afade=t=in:st=0:d=1.0,afade=t=out:st=102.2:d=2.8[mus_raw]",
    ]

    if mode == "final":
        orig_path = os.path.join(SRC_DIR, "narration-original.mp3")
        if not os.path.exists(orig_path):
            raise FileNotFoundError(f"Missing final narration MP3 at {orig_path}")
        narr_wav = prepare_narration(orig_path)
        inputs.extend(["-i", narr_wav])
        fx_chains.append(
            f"[9:a]aresample={SR},aformat=channel_layouts=stereo,volume=1.18,asplit=3[narr_sc_mus][narr_sc_bed][narr_main]"
        )
        # Duck music strongly under narration; gently duck ambience/non-pop bed; keep pops & chimes crisp.
        fx_chains.append("[mus_raw][narr_sc_mus]sidechaincompress=threshold=0.025:ratio=5.0:attack=18:release=280[mus_duck]")
        fx_chains.append(
            "[amb1][amb2][blow1][rip1][rip2][wh1][wh2][wh3][wh4][gl1][gl2]"
            "amix=inputs=11:duration=longest:normalize=0[sfx_bed_raw]"
        )
        fx_chains.append("[sfx_bed_raw][narr_sc_bed]sidechaincompress=threshold=0.03:ratio=2.4:attack=16:release=220[sfx_bed_duck]")
        fx_chains.append(
            "[sfx_bed_duck][pop1][pop2][chime1][chime2][mus_duck][narr_main]"
            f"amix=inputs=7:duration=longest:normalize=0,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS[premix]"
        )
    else:
        fx_chains.append(
            "[amb1][amb2][blow1][rip1][rip2][wh1][wh2][wh3][wh4][gl1][gl2][pop1][pop2][chime1][chime2][mus_raw]"
            f"amix=inputs=16:duration=longest:normalize=0,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS[premix]"
        )

    premix_wav = os.path.join(PROC_DIR, "audio-premix.wav")
    run([
        "ffmpeg", "-y", "-threads", "2", *inputs,
        "-filter_complex", ";".join(fx_chains), "-map", "[premix]",
        "-ac", "2", "-ar", str(SR), "-c:a", "pcm_s16le", premix_wav,
    ])
    finalize_master(premix_wav, mode)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["preview", "final"], default="preview")
    args = parser.parse_args()
    build_mix(args.mode)


if __name__ == "__main__":
    main()
