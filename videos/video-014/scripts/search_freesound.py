import json
import os
import urllib.parse
import urllib.request

ENV_PATH = "/root/sakusains/.env"
UA = "SakuSainsVideo014/1.0"


def load_env(path):
    env = {}
    with open(path, "r", encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def fs_search(key, query, max_dur=120):
    params = urllib.parse.urlencode({
        "query": query,
        "page_size": 8,
        "filter": f"duration:[0.2 TO {max_dur}]",
        "fields": "id,name,duration,license,username,previews,url",
    })
    req = urllib.request.Request(
        f"https://freesound.org/apiv2/search/text/?{params}",
        headers={"Authorization": f"Token {key}", "User-Agent": UA},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    out = []
    for it in data.get("results", []):
        lic = it.get("license", "")
        if "by-nc" in lic.lower() or "noncommercial" in lic.lower():
            continue
        prev = it.get("previews") or {}
        out.append({
            "id": it.get("id"),
            "name": it.get("name"),
            "duration": round(it.get("duration", 0), 2),
            "license": lic,
            "username": it.get("username"),
            "url": it.get("url"),
            "preview_hq": prev.get("preview-hq-mp3") or prev.get("preview-lq-mp3"),
        })
    return out


def main():
    key = load_env(ENV_PATH).get("FREESOUND_API_KEY", "")
    queries = {
        "room_ambience": ("room tone night", 180),
        "soft_tap": ("finger tap", 10),
        "whoosh": ("soft whoosh", 8),
        "micro_drone": ("soft drone ambient", 120),
        "velcro_peel": ("velcro", 10),
        "brush_soft": ("brush soft", 10),
        "chime": ("marimba chime", 12),
        "music_science": ("ambient piano minimal", 180),
        "pop_soft": ("soft pop", 5),
        "wood_pluck": ("kalimba", 12),
    }
    res = {}
    for label, (q, md) in queries.items():
        try:
            res[label] = fs_search(key, q, md)
        except Exception as exc:
            res[label] = f"error: {type(exc).__name__}"
    out_path = "/root/sakusains/SakuSains/videos/video-014/assets/freesound-search.json"
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(res, fh, indent=2, ensure_ascii=False)
    for k, v in res.items():
        if isinstance(v, list):
            print(f"=== {k} ({len(v)}) ===")
            for it in v[:3]:
                print(f"  FS {it['id']} | {it['duration']}s | {it['license'].split('/')[-2] if '/' in it['license'] else it['license']} | {it['username']} | {it['name']}")
        else:
            print(f"=== {k}: {v} ===")


if __name__ == "__main__":
    main()
