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
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{res.stderr[-1000:]}")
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
        (0.000, 7.590, 0.650, "Biji jagung keras ini tampak diam di panci panas. Tapi sebentar lagi, ia meledak puluhan kali lebih besar. Kok bisa?"),
        (7.590, 13.900, 1.150, "Rahasianya ada di dalam. Di balik kulit kedap bernama perikarp, tersimpan pati padat dan sedikit air."),
        (13.900, 25.090, 0.700, "Saat dipanaskan mendekati seratus delapan puluh derajat Celsius, air menjadi uap bertekanan tinggi. Kulit keras itu menahannya bagai panci presto mini, sementara pati melunak jadi gel panas."),
        (25.090, 28.230, 1.050, "Begitu melewati batas kuatnya... kulit pun retak!"),
        (28.230, 34.990, 1.950, "Tekanan turun drastis, uap mendorong pati mengembang menjadi busa berpori yang seketika mengeras dan melontarkan popcorn."),
        (34.990, 40.060, 0.750, "Uniknya, suara pop lahir dari pelepasan uap di rongga dalam, bukan sekadar kulit pecah."),
        (40.060, 43.790, 0.350, "Biji gagal meletup biasanya terlalu kering atau kulitnya sudah retak."),
        (43.790, 48.140, 0.550, "Semua berkat paduan air, panas, tekanan, dan ekspansi pati."),
        (48.140, raw_dur, 0.400, "SakuSains. Kenali Dunia, Pahami Sains!"),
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
            "method": "numpy 10ms RMS VAD (-36dB, min_gap=0.20s) cross-checked with ffmpeg silencedetect (-34dB/-38dB); Whisper/MFA unavailable on VPS",
            "source_file": "assets/audio/source/narration-original.mp3",
            "source_duration_sec": round(raw_dur, 3),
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

    kernel_drop = find_source("foley_kernel_drop_")
    pan_sizzle = find_source("foley_pan_sizzle_")
    whoosh = find_source("sfx_whoosh_")
    micro_pad = find_source("amb_micro_pad_")
    anatomy_acc = find_source("sfx_anatomy_accent_")
    steam_hiss = find_source("sfx_steam_hiss_")
    tension = find_source("sfx_tension_swell_")
    shell_crack = find_source("sfx_shell_crack_")
    pop_main = find_source("sfx_popcorn_pop_")
    pop_alt = find_source("sfx_popcorn_pop2_")
    foam_puff = find_source("sfx_foam_puff_")
    popcorn_bowl = find_source("foley_popcorn_bowl_")
    music = find_source("music_science_")

    inputs = [
        "-i", kernel_drop,    # 0
        "-i", pan_sizzle,     # 1
        "-i", whoosh,         # 2
        "-i", micro_pad,      # 3
        "-i", anatomy_acc,    # 4
        "-i", steam_hiss,     # 5
        "-i", tension,        # 6
        "-i", shell_crack,    # 7
        "-i", pop_main,       # 8
        "-i", pop_alt,        # 9
        "-i", foam_puff,      # 10
        "-i", popcorn_bowl,   # 11
        "-i", music,          # 12
        "-i", narr_wav,       # 13
    ]

    fg = []
    fg.append(
        f"[12:a]aresample={SR},aformat=channel_layouts=stereo,"
        f"atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS,"
        f"equalizer=f=2400:t=q:w=1.0:g=-2.8,"
        f"afade=t=in:st=0:d=0.6,afade=t=out:st={TOTAL_SEC - 1.8:.2f}:d=1.8,"
        f"volume=0.38[music_raw]"
    )

    fg.append(
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:1.6,asetpts=PTS-STARTPTS,highpass=f=180,"
        "afade=t=in:st=0:d=0.04,afade=t=out:st=1.15:d=0.45,"
        "volume=0.48[a_drop]"
    )

    fg.append(
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:11.6,asetpts=PTS-STARTPTS,highpass=f=240,lowpass=f=6500,"
        "afade=t=in:st=0:d=0.4,afade=t=out:st=10.2:d=1.4,"
        "adelay=450|450,volume=0.20[a_sizzle]"
    )

    fg.append(
        f"[2:a]aresample={SR},aformat=channel_layouts=stereo,lowpass=f=5000,asplit=6[w1][w2][w3][w4][w5][w6];"
        "[w1]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=7800|7800,volume=0.44[a_w1];"
        "[w2]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=11050|11050,volume=0.42[a_w2];"
        "[w3]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=16050|16050,volume=0.42[a_w3];"
        "[w4]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=39650|39650,volume=0.42[a_w4];"
        "[w5]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=46280|46280,volume=0.40[a_w5];"
        "[w6]atrim=0:1.2,asetpts=PTS-STARTPTS,afade=t=out:st=0.85:d=0.35,adelay=55180|55180,volume=0.40[a_w6]"
    )

    fg.append(
        f"[3:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:20.4,asetpts=PTS-STARTPTS,highpass=f=110,lowpass=f=680,"
        "afade=t=in:st=0:d=0.9,afade=t=out:st=19.1:d=1.3,"
        "adelay=11100|11100,volume=0.18[a_micro]"
    )

    fg.append(
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,lowpass=f=3600,asplit=3[an1][an2][an3];"
        "[an1]atrim=0:0.65,asetpts=PTS-STARTPTS,afade=t=out:st=0.4:d=0.25,adelay=12020|12020,volume=0.38[a_an1];"
        "[an2]atrim=0:0.65,asetpts=PTS-STARTPTS,afade=t=out:st=0.4:d=0.25,adelay=13050|13050,volume=0.35[a_an2];"
        "[an3]atrim=0:0.65,asetpts=PTS-STARTPTS,afade=t=out:st=0.4:d=0.25,adelay=13980|13980,volume=0.35[a_an3]"
    )

    fg.append(
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=480,lowpass=f=4600,lowpass=f=4600,asplit=2[sh1][sh2];"
        "[sh1]atrim=0:5.8,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=1.6,afade=t=out:st=5.2:d=0.6,adelay=20600|20600,volume=0.16[a_sh1];"
        "[sh2]atrim=0:5.4,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=1.2,afade=t=out:st=4.9:d=0.5,adelay=26400|26400,volume=0.22[a_sh2]"
    )

    fg.append(
        f"[6:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=60,lowpass=f=2200,"
        "atrim=0:5.6,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=2.2,afade=t=out:st=5.2:d=0.4,"
        "adelay=26000|26000,volume=0.30[a_tension]"
    )

    fg.append(
        f"[7:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:0.45,asetpts=PTS-STARTPTS,afade=t=out:st=0.32:d=0.13,"
        "adelay=31820|31820,volume=0.72[a_crack]"
    )

    fg.append(
        f"[8:a]aresample={SR},aformat=channel_layouts=stereo,asplit=2[pm1][pm2];"
        "[pm1]atrim=0:0.32,asetpts=PTS-STARTPTS,adelay=32000|32000,volume=0.92[a_pop1];"
        "[pm2]atrim=0:0.32,asetpts=PTS-STARTPTS,adelay=42500|42500,volume=0.55[a_pop_edu]"
    )

    fg.append(
        f"[9:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:0.85,asetpts=PTS-STARTPTS,afade=t=out:st=0.55:d=0.3,"
        "adelay=32010|32010,volume=0.52[a_pop_res]"
    )

    fg.append(
        f"[10:a]aresample={SR},aformat=channel_layouts=stereo,"
        "atrim=0:0.48,asetpts=PTS-STARTPTS,lowpass=f=4500,afade=t=out:st=0.28:d=0.2,"
        "adelay=32060|32060,volume=0.58[a_puff]"
    )

    fg.append(
        f"[11:a]aresample={SR},aformat=channel_layouts=stereo,asplit=2[pb1][pb2];"
        "[pb1]atrim=0:2.2,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.08,afade=t=out:st=1.7:d=0.5,adelay=39750|39750,volume=0.38[a_bowl1];"
        "[pb2]atrim=2.5:7.1,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.18,afade=t=out:st=3.8:d=0.8,adelay=50650|50650,volume=0.36[a_bowl2]"
    )

    sfx_labels = [
        "[a_drop]", "[a_sizzle]",
        "[a_w1]", "[a_w2]", "[a_w3]", "[a_w4]", "[a_w5]", "[a_w6]",
        "[a_micro]", "[a_an1]", "[a_an2]", "[a_an3]",
        "[a_sh1]", "[a_sh2]", "[a_tension]",
        "[a_crack]", "[a_pop1]", "[a_pop_res]", "[a_puff]", "[a_pop_edu]",
        "[a_bowl1]", "[a_bowl2]"
    ]
    fg.append(f"{''.join(sfx_labels)}amix=inputs={len(sfx_labels)}:normalize=0:dropout_transition=0[sfx_bus]")

    fg.append(f"[13:a]aresample={SR},aformat=channel_layouts=stereo,volume=1.36,asplit=2[narr_main][narr_sc]")
    fg.append(
        "[music_raw][narr_sc]sidechaincompress="
        "threshold=0.025:ratio=4.8:attack=18:release=240[music_ducked]"
    )
    fg.append("[sfx_bus]volume=0.72[sfx_level]")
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
        "-map", "[master]", "-t", f"{TOTAL_SEC:.3f}",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", pre_wav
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
        "-t", f"{TOTAL_SEC:.3f}",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", mix_wav
    ])
    os.remove(pre_wav)

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", mix_wav,
        "-t", f"{TOTAL_SEC:.3f}",
        "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", final_mp3
    ])

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", final_mp3,
        "-lavfi", "showspectrumpic=s=1280x512:mode=combined:legend=1:color=viridis",
        spec_png
    ])

    run([
        "ffmpeg", "-y", "-threads", "2", "-i", narr_wav,
        "-lavfi", "showwavespic=s=1600x260:colors=#D98A2B",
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

    print(f"MASTER WAV: {mix_wav} ({probe_duration(mix_wav):.3f}s)")
    print(f"FINAL MP3:  {final_mp3} ({probe_duration(final_mp3):.3f}s, {os.path.getsize(final_mp3)/1e6:.2f} MB)")
    print(f"SEGMENTS:   {len(segs)} (last ends at {segs[-1]['video_end']:.3f}s)")
    print("LOUDNESS:  ", " | ".join(metrics))
    print("SILENCES:  ", "; ".join(silences) if silences else "none")


if __name__ == "__main__":
    build_mix()
