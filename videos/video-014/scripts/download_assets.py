import datetime
import json
import os
import urllib.parse
import urllib.request

BASE = "/root/sakusains/SakuSains/videos/video-014"
UA = "SakuSainsVideo014/1.0 (https://github.com/akaanakbaik/SakuSains; educational science video)"


def download(url, dest, headers=None):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    hdrs = {"User-Agent": UA}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    with open(dest, "wb") as fh:
        fh.write(data)
    return len(data)


def wm_search(query, limit=10):
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": query,
        "gsrnamespace": "6",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1280",
    })
    req = urllib.request.Request(f"https://commons.wikimedia.org/w/api.php?{params}", headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    out = []
    for _, page in data.get("query", {}).get("pages", {}).items():
        ii = (page.get("imageinfo") or [{}])[0]
        ext = ii.get("extmetadata") or {}
        lic = (ext.get("LicenseShortName") or {}).get("value", "")
        if "nc" in lic.lower():
            continue
        out.append({
            "title": page.get("title"),
            "mime": ii.get("mime"),
            "width": ii.get("width"),
            "height": ii.get("height"),
            "license": lic,
            "artist": ((ext.get("Artist") or {}).get("value", ""))[:120],
            "url": ii.get("url"),
            "thumb_url": ii.get("thumburl"),
            "description_url": ii.get("descriptionurl"),
        })
    return out


def fs_download_by_id(fs_data, sound_id, dest):
    for _, items in fs_data.items():
        if not isinstance(items, list):
            continue
        for it in items:
            if it["id"] == sound_id and it.get("preview_hq"):
                sz = download(it["preview_hq"], dest)
                return {**it, "local_path": os.path.relpath(dest, BASE), "size_bytes": sz}
    return None


def main():
    cand = json.load(open(os.path.join(BASE, "assets/candidate-search.json")))
    fs_data = json.load(open(os.path.join(BASE, "assets/freesound-search.json")))
    manifest = {"downloaded_at_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "videos": [], "images": [], "sem": [], "audio": []}

    px_map = {}
    for _, items in cand["pixabay_videos"].items():
        for it in items:
            px_map[it["id"]] = it

    selected_px_vids = [
        (50041, "px_50041_gecko_glass_toepad.mp4"),
        (263302, "px_263302_gecko_closeup.mp4"),
        (25573, "px_25573_gecko_climbing.mp4"),
    ]
    for vid_id, fname in selected_px_vids:
        it = px_map.get(vid_id)
        if not it:
            continue
        dest = os.path.join(BASE, "assets/footage", fname)
        try:
            sz = download(it["url"], dest)
            manifest["videos"].append({**it, "source": "Pixabay Video", "license": "Pixabay Content License", "local_path": os.path.relpath(dest, BASE), "size_bytes": sz})
            print(f"OK VIDEO {fname}: {sz} bytes ({it['width']}x{it['height']})")
        except Exception as exc:
            print(f"ERR VIDEO {fname}: {type(exc).__name__}")

    wm_img_targets = [
        ("File:Foot of Hemidactylus frenatus.jpg", "wm_hemidactylus_frenatus_foot.jpg", "images"),
        ("File:Gecko's secret power - Matteo Gabaglio.jpg", "wm_gecko_secret_power.jpg", "images"),
        ("File:Gecko feet.jpg", "wm_gecko_feet.jpg", "images"),
    ]
    wm_pool = {}
    for _, items in cand["wikimedia"].items():
        if isinstance(items, list):
            for it in items:
                wm_pool[it["title"]] = it

    for title, fname, cat in wm_img_targets:
        it = wm_pool.get(title)
        if not it:
            continue
        dl_url = it.get("thumb_url") or it.get("url")
        dest = os.path.join(BASE, "assets", cat, fname)
        try:
            sz = download(dl_url, dest)
            manifest[cat].append({**it, "source": "Wikimedia Commons", "local_path": os.path.relpath(dest, BASE), "size_bytes": sz})
            print(f"OK IMG {fname}: {sz} bytes ({it['license']})")
        except Exception as exc:
            print(f"ERR IMG {fname}: {type(exc).__name__}")

    sem_hits = wm_search("gecko setae", 8) + wm_search("Gekko gecko foot SEM", 8)
    seen_sem = set()
    sem_downloaded = 0
    for it in sem_hits:
        t = it["title"]
        if t in seen_sem:
            continue
        seen_sem.add(t)
        tl = t.lower()
        if any(k in tl for k in ["gecko", "seta", "spatula", "lamella", "gekko", "toe"]):
            if it["mime"] in ("image/jpeg", "image/png"):
                safe = f"wm_sem_{sem_downloaded + 1}." + ("png" if "png" in it["mime"] else "jpg")
                dest = os.path.join(BASE, "assets/sem", safe)
                try:
                    sz = download(it.get("thumb_url") or it.get("url"), dest)
                    manifest["sem"].append({**it, "source": "Wikimedia Commons", "local_path": os.path.relpath(dest, BASE), "size_bytes": sz})
                    print(f"OK SEM {safe}: {t} | {it['license']} | {sz} bytes")
                    sem_downloaded += 1
                    if sem_downloaded >= 4:
                        break
                except Exception as exc:
                    print(f"ERR SEM {t}: {type(exc).__name__}")

    try:
        ref_dest = os.path.join(BASE, "assets/images/subtitle_ref_sakusains.jpg")
        sz = download("https://cdn.owens.my.id/xmhE0imh.jpg", ref_dest)
        print(f"OK SUBTITLE REF: {sz} bytes")
    except Exception as exc:
        print(f"WARN SUBTITLE REF: {type(exc).__name__}")

    audio_picks = [
        (656629, "amb_evening_room_656629.mp3"),
        (204605, "foley_soft_tap_204605.mp3"),
        (364660, "sfx_whoosh_dive_364660.mp3"),
        (875154, "amb_micro_world_875154.mp3"),
        (28547, "foley_velcro_peel_28547.mp3"),
        (332666, "sfx_keratin_brush_332666.mp3"),
        (22669, "sfx_rustle_spatulae_22669.mp3"),
        (878249, "sfx_closing_chime_878249.mp3"),
        (212938, "music_science_piano_212938.mp3"),
        (865371, "music_science_alt_865371.mp3"),
        (878434, "sfx_soft_pop_878434.mp3"),
        (728668, "sfx_vdw_pluck_728668.mp3"),
    ]
    for sid, fname in audio_picks:
        dest = os.path.join(BASE, "assets/audio/source", fname)
        try:
            rec = fs_download_by_id(fs_data, sid, dest)
            if rec:
                manifest["audio"].append(rec)
                print(f"OK AUDIO {fname}: {rec['size_bytes']} bytes ({rec['duration']}s)")
            else:
                print(f"MISS AUDIO {sid}")
        except Exception as exc:
            print(f"ERR AUDIO {fname}: {type(exc).__name__}")

    out_json = os.path.join(BASE, "assets/downloaded-manifest.json")
    with open(out_json, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2, ensure_ascii=False)
    print(f"SAVED MANIFEST: {out_json}")


if __name__ == "__main__":
    main()
