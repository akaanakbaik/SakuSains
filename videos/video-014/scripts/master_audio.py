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
        "-of", "default=noprint_wrappers=1:nokey=1", path,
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
        (0.000, 5.689, 0.350, "Lihat cicak ini. Ia bisa merayap di dinding tegak, bahkan berjalan terbalik di langit-langit... tanpa jatuh."),
        (5.689, 11.572, 0.250, "Kok bisa? Kakinya tidak mengeluarkan lem, dan bukan pula alat pengisap udara."),
        (11.572, 20.778, 0.280, "Rahasianya tersembunyi di bawah jarinya. Permukaannya berlapis bantalan tipis bernama lamellae, yang dipenuhi jutaan rambut mikroskopis disebut setae."),
        (20.778, 28.812, 0.280, "Lebih luar biasa lagi, setiap setae bercabang menjadi ratusan hingga seribu ujung pipih berukuran nanometer, bernama spatulae."),
        (28.812, 41.046, 0.280, "Saat spatulae menyentuh dinding amat dekat, muncul gaya tarik lembut antar-molekul yang disebut gaya van der Waals. Satu kontak memang sangat kecil, tapi jutaan kontak yang bekerja bersama mampu menahan berat tubuhnya."),
        (41.046, 49.709, 0.350, "Untuk melepas langkah, cicak tinggal menggulung jarinya ke atas melewati sekitar tiga puluh derajat. Kontaknya langsung terlepas rapi, tanpa meninggalkan bekas."),
        (49.709, 53.500, 0.320, "Sederhana dilihat, tapi bekerja luar biasa di dunia mikro."),
        (53.500, raw_dur, 0.120, "SakuSains. Kenali Dunia, Pahami Sains!"),
    ]

    total_samples = int(round(TOTAL_SEC * SR))
    out = np.zeros((total_samples, 2), dtype=np.float32)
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
        write_len = max(0, end_pos - cursor)
        if write_len > 0:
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
        "-c:a", "pcm_s16le", edited_wav,
    ], input=i16.tobytes(), capture_output=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Failed writing edited wav: {proc.stderr.decode()[-500:]}")

    with open(seg_json, "w", encoding="utf-8") as fh:
        json.dump({
            "method": "ffmpeg silencedetect (-34dB, d=0.22s) cross-checked with paragraph script boundaries; Whisper/MFA unavailable on VPS",
            "source_file": "assets/audio/source/narration-original.mp3",
            "source_url": "https://cdn.owens.my.id/Z89PRqdv.mp3",
            "source_duration_sec": round(raw_dur, 3),
            "time_stretch_applied": 1.0,
            "target_master_sec": TOTAL_SEC,
            "target_frames_45fps": int(TOTAL_SEC * 45),
            "segment_count": len(placed_segments),
            "segments": placed_segments,
            "tail_resolve_sec": round(TOTAL_SEC - placed_segments[-1]["video_end"], 3),
        }, fh, indent=2, ensure_ascii=False)
    return edited_wav, placed_segments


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
        "-af", "silencedetect=n=-45dB:d=0.35", "-f", "null", "-",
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
    amb_room = find_source("amb_evening_room_")
    soft_tap = find_source("foley_soft_tap_")
    whoosh = find_source("sfx_whoosh_dive_")
    amb_micro = find_source("amb_micro_world_")
    velcro = find_source("foley_velcro_peel_")
    brush = find_source("sfx_keratin_brush_")
    rustle = find_source("sfx_rustle_spatulae_")
    chime = find_source("sfx_closing_chime_")
    music = find_source("music_science_piano_")
    pop = find_source("sfx_soft_pop_")
    pluck = find_source("sfx_vdw_pluck_")

    inputs = [
        "-stream_loop", "-1", "-i", amb_room,
        "-i", soft_tap,
        "-i", whoosh,
        "-stream_loop", "-1", "-i", amb_micro,
        "-i", velcro,
        "-i", brush,
        "-i", rustle,
        "-i", chime,
        "-stream_loop", "-1", "-i", music,
        "-i", pop,
        "-i", pluck,
    ]

    fx_chains = [
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:14,highpass=f=80,lowpass=f=4200,volume=0.14,afade=t=in:st=0:d=0.6,afade=t=out:st=11.0:d=2.8[amb1]",
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:9,highpass=f=80,lowpass=f=4200,volume=0.14,afade=t=in:st=0:d=1.6,afade=t=out:st=6.8:d=2.2,adelay=51000|51000[amb2]",
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:0.9,highpass=f=120,lowpass=f=4200,volume=0.38,afade=t=out:st=0.55:d=0.35,adelay=180|180[tap1]",
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:0.9,highpass=f=120,lowpass=f=4200,volume=0.34,afade=t=out:st=0.55:d=0.35,adelay=5920|5920[tap2]",
        f"[9:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:0.6,highpass=f=150,lowpass=f=4800,volume=0.30,afade=t=out:st=0.3:d=0.3,adelay=9450|9450[popneg]",
        f"[2:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=110,lowpass=f=4800,volume=0.46,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.6,adelay=12050|12050[wh1]",
        f"[3:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:40,highpass=f=70,lowpass=f=1500,volume=0.12,afade=t=in:st=0:d=1.5,afade=t=out:st=36.5:d=3.2,adelay=12300|12300[mamb]",
        f"[5:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:1.6,highpass=f=180,lowpass=f=5000,volume=0.34,afade=t=in:st=0:d=0.25,afade=t=out:st=1.1:d=0.5,adelay=17900|17900[kbrush]",
        f"[6:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:1.2,highpass=f=220,lowpass=f=4200,volume=0.22,afade=t=in:st=0:d=0.22,afade=t=out:st=0.82:d=0.38,adelay=22050|22050[srust]",
        f"[10:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:3.8,highpass=f=160,lowpass=f=3600,volume=0.24,afade=t=in:st=0:d=0.15,afade=t=out:st=2.8:d=1.0,adelay=30500|30500[vdw1]",
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:0.25,highpass=f=180,lowpass=f=6500,volume=0.52,afade=t=out:st=0.18:d=0.07,adelay=45250|45250[peel1]",
        f"[4:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:0.25,highpass=f=180,lowpass=f=6500,volume=0.46,afade=t=out:st=0.18:d=0.07,adelay=46150|46150[peel2]",
        f"[2:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=130,lowpass=f=5000,volume=0.38,areverse,afade=t=in:st=0:d=0.12,afade=t=out:st=1.4:d=0.6,adelay=51200|51200[wh2]",
        f"[7:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:1.0,highpass=f=180,volume=0.42,afade=t=out:st=0.55:d=0.45,adelay=58850|58850[chime]",
        f"[8:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS,highpass=f=65,lowpass=f=6200,volume=0.26,afade=t=in:st=0:d=0.9,afade=t=out:st=57.8:d=2.2[mus_raw]",
    ]

    if mode == "final":
        orig_path = os.path.join(SRC_DIR, "narration-original.mp3")
        if not os.path.exists(orig_path):
            raise FileNotFoundError(f"Missing final narration MP3 at {orig_path}")
        narr_wav, _ = prepare_narration(orig_path)
        inputs.extend(["-i", narr_wav])
        fx_chains.append(f"[11:a]aresample={SR},aformat=channel_layouts=stereo,volume=1.0,asplit=2[narr_sc][narr_main]")
        fx_chains.append("[mus_raw][narr_sc]sidechaincompress=threshold=0.03:ratio=4.5:attack=20:release=260[mus_duck]")
        fx_chains.append(
            "[amb1][amb2][tap1][tap2][popneg][wh1][mamb][kbrush][srust][vdw1][peel1][peel2][wh2][chime][mus_duck][narr_main]"
            f"amix=inputs=16:duration=longest:normalize=0,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS[premix]"
        )
    else:
        fx_chains.append(
            "[amb1][amb2][tap1][tap2][popneg][wh1][mamb][kbrush][srust][vdw1][peel1][peel2][wh2][chime][mus_raw]"
            f"amix=inputs=15:duration=longest:normalize=0,atrim=0:{TOTAL_SEC},asetpts=PTS-STARTPTS[premix]"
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
