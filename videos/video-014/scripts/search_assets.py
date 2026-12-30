import json
import os
import urllib.parse
import urllib.request

ENV_PATH = "/root/sakusains/.env"
UA = "SakuSainsVideo014/1.0 (https://github.com/akaanakbaik/SakuSains; educational science video)"


def load_env(path):
    env = {}
    if not os.path.exists(path):
        return env
    with open(path, "r", encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def get_json(url, headers=None):
    hdrs = {"User-Agent": UA}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def search_pixabay_videos(key, query, per_page=10):
    params = urllib.parse.urlencode({"key": key, "q": query, "per_page": per_page, "safesearch": "true"})
    data = get_json(f"https://pixabay.com/api/videos/?{params}")
    results = []
    for hit in data.get("hits", []):
        vids = hit.get("videos", {})
        best = vids.get("large") or vids.get("medium") or vids.get("small") or {}
        results.append({
            "id": hit.get("id"),
            "tags": hit.get("tags"),
            "duration": hit.get("duration"),
            "width": best.get("width"),
            "height": best.get("height"),
            "size": best.get("size"),
            "url": best.get("url"),
            "page_url": hit.get("pageURL"),
            "user": hit.get("user"),
        })
    return results


def search_pixabay_images(key, query, per_page=8):
    params = urllib.parse.urlencode({"key": key, "q": query, "image_type": "photo", "per_page": per_page, "safesearch": "true"})
    data = get_json(f"https://pixabay.com/api/?{params}")
    results = []
    for hit in data.get("hits", []):
        results.append({
            "id": hit.get("id"),
            "tags": hit.get("tags"),
            "width": hit.get("imageWidth"),
            "height": hit.get("imageHeight"),
            "url": hit.get("largeImageURL"),
            "page_url": hit.get("pageURL"),
            "user": hit.get("user"),
        })
    return results


def search_wikimedia(query, namespace=6, limit=12, filetype=None):
    q = f"{query} filetype:{filetype}" if filetype else query
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": q,
        "gsrnamespace": str(namespace),
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1280",
    })
    data = get_json(f"https://commons.wikimedia.org/w/api.php?{params}")
    pages = data.get("query", {}).get("pages", {})
    results = []
    for _, page in pages.items():
        ii = (page.get("imageinfo") or [{}])[0]
        ext = ii.get("extmetadata") or {}
        lic = (ext.get("LicenseShortName") or {}).get("value", "")
        artist = (ext.get("Artist") or {}).get("value", "")
        if "nc" in lic.lower() or "non-commercial" in lic.lower():
            continue
        results.append({
            "title": page.get("title"),
            "mime": ii.get("mime"),
            "width": ii.get("width"),
            "height": ii.get("height"),
            "size": ii.get("size"),
            "license": lic,
            "artist": artist[:120],
            "url": ii.get("url"),
            "thumb_url": ii.get("thumburl"),
            "description_url": ii.get("descriptionurl"),
        })
    return results


def search_freesound(key, query, page_size=6, max_dur=30):
    params = urllib.parse.urlencode({
        "query": query,
        "page_size": page_size,
        "filter": f"duration:[0.2 TO {max_dur}]",
        "fields": "id,name,duration,license,username,previews,url",
    })
    data = get_json(f"https://freesound.org/apiv2/search/text/?{params}", {"Authorization": f"Token {key}"})
    results = []
    for item in data.get("results", []):
        lic = item.get("license", "")
        if "by-nc" in lic.lower() or "noncommercial" in lic.lower():
            continue
        prev = item.get("previews") or {}
        results.append({
            "id": item.get("id"),
            "name": item.get("name"),
            "duration": round(item.get("duration", 0), 2),
            "license": lic,
            "username": item.get("username"),
            "url": item.get("url"),
            "preview_hq": prev.get("preview-hq-mp3") or prev.get("preview-lq-mp3"),
        })
    return results


def main():
    env = load_env(ENV_PATH)
    px = env.get("PIXABAY_API_KEY", "")
    fs = env.get("FREESOUND_API_KEY", "")
    report = {
        "pixabay_videos": {},
        "pixabay_images": {},
        "wikimedia": {},
        "freesound": {},
    }
    if px:
        for q in ["gecko", "gecko wall", "lizard climbing", "gecko foot"]:
            try:
                report["pixabay_videos"][q] = search_pixabay_videos(px, q, 8)
            except Exception as exc:
                report["pixabay_videos"][q] = f"error: {type(exc).__name__}"
        for q in ["gecko foot", "gecko wall"]:
            try:
                report["pixabay_images"][q] = search_pixabay_images(px, q, 6)
            except Exception as exc:
                report["pixabay_images"][q] = f"error: {type(exc).__name__}"
    else:
        report["pixabay_videos"] = "missing_key"

    for label, q, ft in [
        ("gecko_sem", "gecko setae OR spatulae OR lamellae", None),
        ("gecko_toe_macro", "gecko toe pad OR gecko foot macro", None),
        ("hemidactylus_frenatus", "Hemidactylus frenatus foot OR wall", None),
        ("gecko_video", "gecko", "video"),
    ]:
        try:
            report["wikimedia"][label] = search_wikimedia(q, 6, 12, ft)
        except Exception as exc:
            report["wikimedia"][label] = f"error: {type(exc).__name__}"

    if fs:
        queries = [
            ("room_ambience", "quiet night room ambience cricket", 100),
            ("soft_tap_wall", "soft finger tap plaster wall foley", 10),
            ("whoosh_dive", "smooth airy deep whoosh transition", 10),
            ("micro_ambience", "subtle soft airy drone atmosphere", 60),
            ("velcro_peel", "soft velcro peel tape gentle", 10),
            ("brush_rustle", "soft fine bristle brush gentle", 10),
            ("chime_outro", "warm gentle marimba chime minimal", 12),
            ("doc_music", "minimal curious science ambient piano documentary", 120),
            ("suction_pop", "subtle soft suction pop foley", 8),
            ("organic_pulse", "soft resonant wooden pluck minimal", 12),
        ]
        for label, q, md in queries:
            try:
                report["freesound"][label] = search_freesound(fs, q, 5, md)
            except Exception as exc:
                report["freesound"][label] = f"error: {type(exc).__name__}"
    else:
        report["freesound"] = "missing_key"

    out_path = "/root/sakusains/SakuSains/videos/video-014/assets/candidate-search.json"
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2, ensure_ascii=False)

    print(json.dumps({
        "ok": True,
        "saved": out_path,
        "pixabay_vid_counts": {k: len(v) if isinstance(v, list) else v for k, v in report["pixabay_videos"].items()},
        "wikimedia_counts": {k: len(v) if isinstance(v, list) else v for k, v in report["wikimedia"].items()},
        "freesound_counts": {k: len(v) if isinstance(v, list) else v for k, v in report["freesound"].items()},
    }))


if __name__ == "__main__":
    main()
