import json
import os
import subprocess
import sys
import numpy as np
from PIL import Image, ImageDraw

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VID = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BASE, "output", "SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(BASE, "qa")
SHOTS_PATH = sys.argv[3] if len(sys.argv) > 3 else os.path.join(BASE, "shots.json")

os.makedirs(OUT, exist_ok=True)


def run_cmd(args):
    return subprocess.run(args, capture_output=True, text=True)


def main():
    meta = json.load(open(SHOTS_PATH, encoding="utf-8")) if os.path.exists(SHOTS_PATH) else {}
    shots = meta.get("shots", [])
    planned = set()
    for a, b in meta.get("xfade", []) + meta.get("planned", []):
        planned.update(range(a - 1, b + 1))
    for s in shots:
        planned.update((s["a"] - 1, s["a"]))

    lines = []
    pr = json.loads(
        run_cmd([
            "ffprobe", "-v", "error",
            "-show_entries", "stream=codec_type,codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels:format=duration,size",
            "-of", "json", VID,
        ]).stdout
    )
    v = next(s for s in pr["streams"] if s["codec_type"] == "video")
    au = [s for s in pr["streams"] if s["codec_type"] == "audio"]
    lines.append(
        f"SPECS {v['width']}x{v['height']} {v['r_frame_rate']} fps, {v.get('nb_frames')} frames, "
        f"{float(pr['format']['duration']):.3f} s, {int(pr['format']['size'])} bytes; "
        f"video: {v['codec_name']} {v.get('profile')} L{v.get('level')} {v.get('pix_fmt')} {v.get('color_space')}; "
        f"audio: " + (", ".join(f"{s['codec_name']} {s.get('profile')} {s['sample_rate']} Hz {s['channels']}ch" for s in au) if au else "NONE")
    )

    if au:
        eb = run_cmd(["ffmpeg", "-hide_banner", "-nostats", "-threads", "2", "-i", VID, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr
        tail = eb[eb.rfind("Summary:"):] if "Summary:" in eb else eb[-400:]
        summary_bits = [ln.strip() for ln in tail.splitlines() if ln.strip().startswith(("I:", "LRA:", "Peak:"))]
        lines.append("LOUDNESS " + " | ".join(summary_bits))
        sil = run_cmd(["ffmpeg", "-hide_banner", "-nostats", "-threads", "2", "-i", VID, "-map", "0:a:0", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-"]).stderr
        sil_hits = [ln.split("] ")[-1] for ln in sil.splitlines() if "silence_" in ln]
        lines.append("SILENCES " + ("; ".join(sil_hits) if sil_hits else "none"))

    w, h = 180, 320
    cw, ch = 108, 192
    frame_bytes = w * h * 3
    batch_size = 60

    proc = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-threads", "2", "-i", VID, "-vf", f"scale={w}:{h}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        stdout=subprocess.PIPE,
    )

    means, stds, p2s, p98s, sats, diffs = [], [], [], [], [], []
    prev_frame = None
    frame_idx = 0

    while True:
        batch_frames = []
        for _ in range(batch_size):
            buf = proc.stdout.read(frame_bytes)
            if len(buf) < frame_bytes:
                break
            arr = np.frombuffer(buf, dtype=np.uint8).reshape(h, w, 3)
            batch_frames.append(arr)
        if not batch_frames:
            break

        sheet = Image.new("RGB", (cw * 10, ch * 6), "black")
        draw = ImageDraw.Draw(sheet)

        for j, arr in enumerate(batch_frames):
            f32 = arr.astype(np.float32) / 255.0
            luma = (f32 @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)).reshape(-1)
            mx = f32.max(axis=-1)
            mn = f32.min(axis=-1)
            sat = np.where(mx > 0.06, (mx - mn) / np.maximum(mx, 1e-6), 0.0)

            means.append(float(luma.mean()))
            stds.append(float(luma.std()))
            p2s.append(float(np.percentile(luma, 2)))
            p98s.append(float(np.percentile(luma, 98)))
            sats.append(float(sat.mean()))

            if prev_frame is not None:
                diffs.append(float(np.abs(arr.astype(np.int16) - prev_frame.astype(np.int16)).mean()))
            prev_frame = arr

            x = (j % 10) * cw
            y = (j // 10) * ch
            sheet.paste(Image.fromarray(arr).resize((cw, ch)), (x, y))
            draw.rectangle([x, y, x + 36, y + 12], fill="black")
            draw.text((x + 2, y + 1), str(frame_idx + j), fill="yellow")

        sheet.save(os.path.join(OUT, f"sheet_{frame_idx:04d}.jpg"), quality=85)
        frame_idx += len(batch_frames)

    proc.wait()

    means_a = np.array(means, dtype=np.float32)
    stds_a = np.array(stds, dtype=np.float32)
    p2s_a = np.array(p2s, dtype=np.float32)
    p98s_a = np.array(p98s, dtype=np.float32)
    sats_a = np.array(sats, dtype=np.float32)
    diff_a = np.array(diffs, dtype=np.float32)
    n = len(means_a)

    med = np.array([np.median(diff_a[max(0, i - 8):i + 9]) for i in range(len(diff_a))], dtype=np.float32)
    pops = [int(i + 1) for i in range(len(diff_a)) if diff_a[i] > 3.0 * med[i] + 1.0 and (i + 1) not in planned]
    black = [int(i) for i in range(n) if means_a[i] < 0.04]
    white = [int(i) for i in range(n) if means_a[i] > 0.93 and i not in planned]
    frozen = []
    run_start = None
    for i in range(len(diff_a)):
        if diff_a[i] < 0.02:
            run_start = i if run_start is None else run_start
        else:
            if run_start is not None and i - run_start >= 12:
                frozen.append((int(run_start), int(i)))
            run_start = None
    if run_start is not None and len(diff_a) - run_start >= 12:
        frozen.append((int(run_start), int(len(diff_a))))

    lines.append(f"FRAMES {n}; black {black[:20]}; unplanned white {white[:20]}; frozen spans >=12f {frozen[:20]}")
    lines.append(f"POPS (unplanned frame-diff spikes > 3x local median): {pops[:40]}")
    lines.append(f"MOTION mean diff {float(diff_a.mean()):.2f}; frames with diff<0.3 (held): {int((diff_a < 0.3).sum())} ({float((diff_a < 0.3).mean()) * 100:.0f}%)")
    lines.append("\nPER SHOT  (luma mean / std / p2 / p98 / saturation mean, medians over the shot)")
    for s in shots or [{"id": 0, "a": 0, "b": n}]:
        a, b = s["a"], min(s["b"], n)
        if a >= b:
            continue
        vals = [
            f"{float(np.median(arr[a:b])):.3f}"
            for arr in (means_a, stds_a, p2s_a, p98s_a, sats_a)
        ]
        lines.append(f"  shot {s['id']:>2} f{a}-{b - 1}: " + " / ".join(vals))

    np.savez(os.path.join(OUT, "perframe.npz"), diff=diff_a, mean=means_a, std=stds_a, p2=p2s_a, p98=p98s_a, sat=sats_a)
    report_text = "\n".join(lines) + "\n"
    with open(os.path.join(OUT, "report.md"), "w", encoding="utf-8") as fh:
        fh.write(report_text)
    print(report_text)


if __name__ == "__main__":
    main()
