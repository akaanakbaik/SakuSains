import argparse
import datetime
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_PATH = "/root/sakusains/.env"
STATUS_PATH = os.path.join(BASE_DIR, "status.json")


def load_env(path):
    env = {}
    if not os.path.exists(path):
        return env
    with open(path, "r", encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line or "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip('"').strip("'")
            if key:
                env[key] = value
    return env


def telegram_request(token, method, payload=None):
    url = f"https://api.telegram.org/bot{token}/{method}"
    data = None
    headers = {}
    if payload is not None:
        data = urllib.parse.urlencode(payload).encode("utf-8")
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def load_status():
    if not os.path.exists(STATUS_PATH):
        return {}
    try:
        with open(STATUS_PATH, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception:
        return {}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true")
    parser.add_argument("--stage", default="")
    parser.add_argument("--message", default="")
    args = parser.parse_args()

    env = load_env(ENV_PATH)
    token = env.get("TELEGRAM_BOT_TOKEN", "")
    owner_id = env.get("TELEGRAM_OWNER_ID", "")

    if not token:
        print(json.dumps({"ok": False, "error": "Missing TELEGRAM_BOT_TOKEN"}))
        sys.exit(1)
    if not owner_id or not owner_id.lstrip("-").isdigit():
        print(json.dumps({"ok": False, "error": "Invalid or missing TELEGRAM_OWNER_ID"}))
        sys.exit(1)

    try:
        me = telegram_request(token, "getMe")
    except urllib.error.HTTPError as exc:
        print(json.dumps({"ok": False, "error": f"getMe HTTP {exc.code}"}))
        sys.exit(1)
    except Exception as exc:
        print(json.dumps({"ok": False, "error": f"getMe failed: {type(exc).__name__}"}))
        sys.exit(1)

    if not me.get("ok"):
        print(json.dumps({"ok": False, "error": "getMe returned ok=false"}))
        sys.exit(1)

    bot_info = {
        "id": me["result"].get("id"),
        "username": me["result"].get("username"),
        "first_name": me["result"].get("first_name"),
    }

    if args.verify and not args.message:
        print(json.dumps({"ok": True, "bot": bot_info, "owner_id_valid": True}))
        return

    status = load_status()
    stage = args.stage or status.get("stage", "PREFLIGHT")
    progress_pct = status.get("progress_percent", 0)
    now_utc = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    cpu_note = status.get("cpu_summary", "n/a")
    ram_note = status.get("ram_summary", "n/a")
    disk_note = status.get("disk_summary", "n/a")

    body = args.message.strip() or f"Status update for stage {stage}."
    text = (
        f"[SakuSains Video 015 | {stage}]\n"
        f"Progres: {progress_pct}%\n"
        f"Waktu: {now_utc}\n"
        f"CPU: {cpu_note}\n"
        f"RAM: {ram_note}\n"
        f"Disk: {disk_note}\n\n"
        f"{body}"
    )
    if len(text) > 3900:
        text = text[:3897] + "..."

    try:
        sent = telegram_request(
            token,
            "sendMessage",
            {
                "chat_id": owner_id,
                "text": text,
                "disable_web_page_preview": "true",
            },
        )
    except urllib.error.HTTPError as exc:
        print(json.dumps({"ok": False, "error": f"sendMessage HTTP {exc.code}", "bot": bot_info}))
        sys.exit(1)
    except Exception as exc:
        print(json.dumps({"ok": False, "error": f"sendMessage failed: {type(exc).__name__}", "bot": bot_info}))
        sys.exit(1)

    if not sent.get("ok"):
        print(json.dumps({"ok": False, "error": "sendMessage returned ok=false", "bot": bot_info}))
        sys.exit(1)

    print(
        json.dumps(
            {
                "ok": True,
                "bot": bot_info,
                "message_id": sent["result"].get("message_id"),
                "stage": stage,
            }
        )
    )


if __name__ == "__main__":
    main()
