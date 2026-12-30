import json
import os
import subprocess
import urllib.parse
import urllib.request

BASE = "/root/sakusains/SakuSains/videos/video-015"
MEDIA_SRC = os.path.join(BASE, "assets", "media")
MEDIA_PUB = os.path.join(BASE, "public", "media")
AUDIO_SRC = os.path.join(BASE, "assets", "audio", "source")

os.makedirs(MEDIA_SRC, exist_ok=True)
os.makedirs(MEDIA_PUB, exist_ok=True)
os.makedirs(AUDIO_SRC, exist_ok=True)

env = {}
with open("/root/sakusains/.env", "r", encoding="utf-8") as fh:
    for line in fh:
        line = line.strip()
        if "=" in line:
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")


def fetch_json(url, headers=None):
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "SakuSainsBot/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "SakuSainsBot/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as out:
        out.write(r.read())
    return os.path.getsize(dest)


px_key = env["PIXABAY_API_KEY"]
fs_key = env["FREESOUND_API_KEY"]
manifest = {"visual": [], "audio": []}

for vid_id, label, crop_dur in [
    (220649, "macro_soap_film_swirl", 8.0),
    (220646, "macro_soap_film_interference", 6.0),
]:
    data = fetch_json(f"https://pixabay.com/api/videos/?key={urllib.parse.quote(px_key)}&id={vid_id}")
    hit = data["hits"][0]
    vinfo = hit["videos"].get("large") or hit["videos"].get("medium")
    src_file = os.path.join(MEDIA_SRC, f"{label}_{vid_id}.mp4")
    sz = download(vinfo["url"], src_file)
    pub_file = os.path.join(MEDIA_PUB, f"{label}.mp4")
    subprocess.run([
        "ffmpeg", "-y", "-threads", "2", "-i", src_file,
        "-t", str(crop_dur),
        "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=45",
        "-an", "-c:v", "libx264", "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        pub_file,
    ], check=True)
    manifest["visual"].append({
        "label": label,
        "provider": "Pixabay",
        "id": vid_id,
        "creator": hit.get("user"),
        "source_url": hit.get("pageURL"),
        "license": "Pixabay Content License (commercial use permitted, no watermark)",
        "raw_bytes": sz,
        "raw_res": f"{vinfo.get('width')}x{vinfo.get('height')}",
        "public_path": f"public/media/{label}.mp4",
    })
    print(f"VISUAL OK: {label} ({sz} bytes)")

for img_id, label in [(10306184, "real_soap_bubbles_daylight")]:
    data = fetch_json(f"https://pixabay.com/api/?key={urllib.parse.quote(px_key)}&id={img_id}")
    hit = data["hits"][0]
    src_file = os.path.join(MEDIA_SRC, f"{label}_{img_id}.jpg")
    sz = download(hit["largeImageURL"], src_file)
    pub_file = os.path.join(MEDIA_PUB, f"{label}.jpg")
    subprocess.run([
        "ffmpeg", "-y", "-threads", "2", "-i", src_file,
        "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920",
        "-q:v", "2", pub_file,
    ], check=True)
    manifest["visual"].append({
        "label": label,
        "provider": "Pixabay",
        "id": img_id,
        "creator": hit.get("user"),
        "source_url": hit.get("pageURL"),
        "license": "Pixabay Content License",
        "raw_bytes": sz,
        "raw_res": f"{hit.get('imageWidth')}x{hit.get('imageHeight')}",
        "public_path": f"public/media/{label}.jpg",
    })
    print(f"VISUAL IMG OK: {label} ({sz} bytes)")

fs_picks = [
    (108695, "amb_room_tone"),
    (207235, "foley_bubble_blow"),
    (447910, "sfx_bubble_pop"),
    (221091, "sfx_bubble_pop_alt"),
    (648332, "sfx_water_ripple"),
    (701104, "sfx_whoosh_soft"),
    (511773, "sfx_glass_harmonic"),
    (879801, "sfx_chime_outro"),
    (404458, "music_doc_ambient"),
]

for fid, label in fs_picks:
    info = fetch_json(
        f"https://freesound.org/apiv2/sounds/{fid}/?fields=id,name,username,duration,license,url,previews",
        headers={"Authorization": f"Token {fs_key}"},
    )
    prev_url = info["previews"].get("preview-hq-mp3") or info["previews"].get("preview-lq-mp3")
    dest = os.path.join(AUDIO_SRC, f"{label}_{fid}.mp3")
    sz = download(prev_url, dest)
    manifest["audio"].append({
        "label": label,
        "provider": "Freesound",
        "id": fid,
        "name": info.get("name"),
        "creator": info.get("username"),
        "duration_sec": round(info.get("duration", 0), 2),
        "license": info.get("license"),
        "source_url": info.get("url"),
        "bytes": sz,
        "local_path": f"assets/audio/source/{label}_{fid}.mp3",
    })
    print(f"AUDIO OK: {label} ({sz} bytes, {info.get('duration', 0):.2f}s)")

with open(os.path.join(BASE, "assets", "downloaded-manifest.json"), "w", encoding="utf-8") as fh:
    json.dump(manifest, fh, indent=2)
print("ALL DOWNLOADS COMPLETE")
