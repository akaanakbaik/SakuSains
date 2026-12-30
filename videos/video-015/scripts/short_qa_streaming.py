#!/usr/bin/env python3
"""Streaming low-memory equivalent of animated-shorts/scripts/short_qa.py.

Identical metrics, thresholds, report format, perframe.npz, and 10x6 contact sheets,
but processes frames in streaming chunks (~100 MB peak RAM instead of ~8 GB for 4,725 frames).
"""
import json
import os
import subprocess
import sys
import numpy as np
from PIL import Image, ImageDraw

W, H = 180, 320
CW, CH = 108, 192
SHEET_FRAMES = 60


def run(*args):
    return subprocess.run(args, capture_output=True, text=True)


def save_sheet(out, start_idx, frames):
    sheet = Image.new("RGB", (CW * 10, CH * 6), "black")
    draw = ImageDraw.Draw(sheet)
    for j, arr in enumerate(frames):
        x, y = (j % 10) * CW, (j // 10) * CH
        sheet.paste(Image.fromarray(arr).resize((CW, CH)), (x, y))
        draw.rectangle([x, y, x + 36, y + 12], fill="black")
        draw.text((x + 2, y + 1), str(start_idx + j), fill="yellow")
    sheet.save(os.path.join(out, f"sheet_{start_idx:04d}.jpg"), quality=85)


def main():
    vid, out = sys.argv[1], sys.argv[2]
    meta = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
    shots = meta.get("shots", [])
    planned = set()
    for a, b in meta.get("xfade", []) + meta.get("planned", []) + ([meta["flash"]] if "flash" in meta else []):
        planned.update(range(a - 1, b + 1))
    for s in shots:
        planned.update((s["a"] - 1, s["a"]))
    os.makedirs(out, exist_ok=True)

    R = []
    pr = json.loads(run(
        "ffprobe", "-v", "error",
        "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels:format=duration",
        "-of", "json", vid
    ).stdout)
    v = next(s for s in pr["streams"] if s["codec_type"] == "video")
    au = [s for s in pr["streams"] if s["codec_type"] == "audio"]
    R.append(
        f"SPECS {v['width']}x{v['height']} {v['r_frame_rate']} fps, {v.get('nb_frames')} frames, "
        f"{float(pr['format']['duration']):.3f} s; audio: "
        + ", ".join(f"{s['codec_name']} {s['sample_rate']} Hz {s['channels']}ch" for s in au)
        if au else "NONE"
    )
    if au:
        e = run("ffmpeg", "-nostdin", "-threads", "2", "-i", vid, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
        tail = e[e.rfind("Summary:"):]
        I = [l.strip() for l in tail.splitlines() if l.strip().startswith(("I:", "LRA:", "Peak:"))]
        R.append("LOUDNESS " + " | ".join(I))
        e = run("ffmpeg", "-nostdin", "-threads", "2", "-i", vid, "-map", "0:a:0", "-af", "silencedetect=n=-45dB:d=0.3", "-f", "null", "-").stderr
        R.append("SILENCES " + ("; ".join(l.split("] ")[-1] for l in e.splitlines() if "silence_" in l) or "none"))

    frame_bytes = W * H * 3
    proc = subprocess.Popen(
        ["ffmpeg", "-nostdin", "-v", "error", "-threads", "2", "-i", vid,
         "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        stdout=subprocess.PIPE
    )

    means, stds, p2s, p98s, sats, diffs = [], [], [], [], [], []
    prev_i16 = None
    sheet_buf = []
    idx = 0
    weights = np.array([0.2126, 0.7152, 0.0722], np.float32)

    try:
        while True:
            buf = proc.stdout.read(frame_bytes)
            if len(buf) < frame_bytes:
                break
            arr = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
            f32 = arr.astype(np.float32) / 255.0
            luma = (f32 @ weights).reshape(-1)
            mx = f32.max(-1)
            mn = f32.min(-1)
            sat = np.where(mx > 0.06, (mx - mn) / np.maximum(mx, 1e-6), 0.0)

            means.append(float(luma.mean()))
            stds.append(float(luma.std()))
            p2, p98 = np.percentile(luma, [2, 98])
            p2s.append(float(p2))
            p98s.append(float(p98))
            sats.append(float(sat.mean()))

            cur_i16 = arr.astype(np.int16)
            if prev_i16 is not None:
                diffs.append(float(np.abs(cur_i16 - prev_i16).mean()))
            prev_i16 = cur_i16

            sheet_buf.append(arr)
            if len(sheet_buf) == SHEET_FRAMES:
                save_sheet(out, idx - SHEET_FRAMES + 1, sheet_buf)
                sheet_buf.clear()
            idx += 1
        if sheet_buf:
            save_sheet(out, idx - len(sheet_buf), sheet_buf)
            sheet_buf.clear()
    finally:
        proc.stdout.close()
        rc = proc.wait()
        if rc != 0:
            raise RuntimeError(f"ffmpeg decode exited with {rc}")

    n = idx
    stats = {
        "mean": np.array(means, np.float32),
        "std": np.array(stds, np.float32),
        "p2": np.array(p2s, np.float32),
        "p98": np.array(p98s, np.float32),
        "sat": np.array(sats, np.float32),
    }
    diff = np.array(diffs, np.float32)
    med = np.array([np.median(diff[max(0, i - 8):i + 9]) for i in range(len(diff))], np.float32)
    pops = [i + 1 for i in range(len(diff)) if diff[i] > 3 * med[i] + 1.0 and (i + 1) not in planned]
    black = [i for i in range(n) if stats["mean"][i] < 0.04]
    white = [i for i in range(n) if stats["mean"][i] > 0.93 and i not in planned]
    frozen, run_start = [], None
    for i in range(len(diff)):
        if diff[i] < 0.02:
            run_start = i if run_start is None else run_start
        else:
            if run_start is not None and i - run_start >= 12:
                frozen.append((run_start, i))
            run_start = None
    if run_start is not None and len(diff) - run_start >= 12:
        frozen.append((run_start, len(diff)))

    R.append(f"FRAMES {n}; black {black[:20]}; unplanned white {white[:20]}; frozen spans >=12f {frozen[:20]}")
    R.append(f"POPS (unplanned frame-diff spikes > 3x local median): {pops[:40]}")
    R.append(f"MOTION mean diff {diff.mean():.2f}; frames with diff<0.3 (held): {int((diff < 0.3).sum())} ({(diff < 0.3).mean() * 100:.0f}%)")
    R.append("\nPER SHOT  (luma mean / std / p2 / p98 / saturation mean, medians over the shot)")
    for s in shots or [{"id": 0, "a": 0, "b": n}]:
        a, b = s["a"], min(s["b"], n)
        if a >= b:
            continue
        R.append(f"  shot {s['id']:>2} f{a}-{b - 1}: " + " / ".join(f"{np.median(stats[k][a:b]):.3f}" for k in ("mean", "std", "p2", "p98", "sat")))

    np.savez(os.path.join(out, "perframe.npz"), diff=diff, **stats)
    report = "\n".join(R) + "\n"
    open(os.path.join(out, "report.md"), "w", encoding="utf-8").write(report)
    print(report, end="")


if __name__ == "__main__":
    main()
