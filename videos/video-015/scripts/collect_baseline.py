import datetime
import json
import os
import subprocess
import time

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_JSON = os.path.join(BASE_DIR, "resource-baseline.json")
LOG_FILE = os.path.join(BASE_DIR, "resource-monitor.log")


def cmd(line):
    proc = subprocess.run(line, shell=True, capture_output=True, text=True)
    return proc.stdout.strip()


def sample_once():
    ts = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    load_raw = cmd("cat /proc/loadavg").split()
    mem_raw = cmd("free -m | awk 'NR==2 {print $2,$3,$4,$6,$7}'").split()
    swap_raw = cmd("free -m | awk 'NR==3 {print $2,$3,$4}'").split()
    disk_raw = cmd("df -BM / | awk 'NR==2 {print $2,$3,$4,$5}'").split()
    inode_raw = cmd("df -i / | awk 'NR==2 {print $2,$3,$4,$5}'").split()
    vm_raw = cmd("vmstat 1 2 | tail -n 1").split()
    chrome_cnt = int(cmd("pgrep -c -f 'chrome-headless-shell' || echo 0") or 0)
    entry = {
        "timestamp_utc": ts,
        "load_1m": float(load_raw[0]),
        "load_5m": float(load_raw[1]),
        "load_15m": float(load_raw[2]),
        "ram_total_mb": int(mem_raw[0]),
        "ram_used_mb": int(mem_raw[1]),
        "ram_free_mb": int(mem_raw[2]),
        "ram_buff_cache_mb": int(mem_raw[3]),
        "ram_avail_mb": int(mem_raw[4]),
        "swap_total_mb": int(swap_raw[0]),
        "swap_used_mb": int(swap_raw[1]),
        "swap_free_mb": int(swap_raw[2]),
        "disk_total_mb": int(disk_raw[0].rstrip("M")),
        "disk_used_mb": int(disk_raw[1].rstrip("M")),
        "disk_avail_mb": int(disk_raw[2].rstrip("M")),
        "disk_use_pct": disk_raw[3],
        "inodes_used": int(inode_raw[1]),
        "inodes_free": int(inode_raw[2]),
        "inodes_pct": inode_raw[3],
        "cpu_us_pct": int(vm_raw[12]),
        "cpu_sy_pct": int(vm_raw[13]),
        "cpu_id_pct": int(vm_raw[14]),
        "cpu_wa_pct": int(vm_raw[15]),
        "cpu_st_pct": int(vm_raw[16]),
        "chrome_headless_count": chrome_cnt,
    }
    log_line = (
        f"{ts} | BASELINE | load={entry['load_1m']} {entry['load_5m']} {entry['load_15m']} "
        f"| cpu=[us={entry['cpu_us_pct']}% sy={entry['cpu_sy_pct']}% id={entry['cpu_id_pct']}% "
        f"wa={entry['cpu_wa_pct']}% st={entry['cpu_st_pct']}%] "
        f"| ram=[used={entry['ram_used_mb']}Mi avail={entry['ram_avail_mb']}Mi total={entry['ram_total_mb']}Mi] "
        f"| swap=[used={entry['swap_used_mb']}Mi total={entry['swap_total_mb']}Mi] "
        f"| disk=[avail={entry['disk_avail_mb']}Mi pct={entry['disk_use_pct']}] "
        f"| chrome={chrome_cnt}\n"
    )
    with open(LOG_FILE, "a", encoding="utf-8") as fh:
        fh.write(log_line)
    return entry


def main():
    samples = []
    for idx in range(3):
        samples.append(sample_once())
        if idx < 2:
            time.sleep(5)

    avg_idle = round(sum(s["cpu_id_pct"] for s in samples) / len(samples), 2)
    avg_busy = round(100.0 - avg_idle, 2)
    avg_avail_mb = round(sum(s["ram_avail_mb"] for s in samples) / len(samples), 1)
    min_avail_mb = min(s["ram_avail_mb"] for s in samples)
    avg_load_1m = round(sum(s["load_1m"] for s in samples) / len(samples), 2)

    data = {
        "captured_at_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "sample_count": len(samples),
        "sample_interval_sec": 5,
        "host": {
            "os": cmd("lsb_release -ds 2>/dev/null || grep PRETTY_NAME /etc/os-release | cut -d= -f2 | tr -d '\"'"),
            "kernel": cmd("uname -r"),
            "uptime": cmd("uptime -p"),
            "cpu_model": cmd("lscpu | awk -F: '/Model name/ {print $2}' | head -n 1").strip(),
            "vcpu_count": int(cmd("nproc")),
            "gpu_device": cmd("lspci | grep -iE 'vga|3d|display' || echo 'none'"),
            "hardware_gpu_acceleration": False,
            "hw_encoders_usable": [],
            "docker_running_count": int(cmd("docker ps -q | wc -l") or 0),
            "services": {
                "docker": cmd("systemctl is-active docker || echo inactive"),
                "wings": cmd("systemctl is-active wings || echo inactive"),
                "nginx": cmd("systemctl is-active nginx || echo inactive"),
                "mariadb": cmd("systemctl is-active mariadb || echo inactive"),
                "redis": cmd("systemctl is-active redis-server || echo inactive"),
            },
            "agy_session": {
                "pid": cmd("pgrep -f 'agy --dangerously' | head -n 1 || echo unknown"),
                "tty": cmd("ps -o tty= -p $(pgrep -f 'agy --dangerously' | head -n 1) 2>/dev/null || echo unknown").strip(),
                "inside_tmux": False,
                "persistence_note": "Agy runs directly on SSH pts/0 (preserved untouched). Detached render/monitor jobs use PID-1 systemd-run.",
            },
            "tools": {
                "node": cmd("node -v"),
                "npm": cmd("npm -v"),
                "python3": cmd("python3 --version"),
                "ffmpeg": cmd("ffmpeg -version | head -n 1"),
                "blender": cmd("which blender 2>/dev/null || echo not_installed"),
                "tmux": cmd("which tmux 2>/dev/null || echo not_installed"),
            },
        },
        "top_cpu_processes": cmd("ps -eo pid,ppid,tty,pcpu,pmem,rss,comm --sort=-%cpu | head -n 12").splitlines(),
        "top_ram_processes": cmd("ps -eo pid,ppid,tty,pcpu,pmem,rss,comm --sort=-%mem | head -n 12").splitlines(),
        "summary": {
            "avg_cpu_busy_pct": avg_busy,
            "avg_cpu_idle_pct": avg_idle,
            "avg_load_1m": avg_load_1m,
            "avg_ram_avail_mb": avg_avail_mb,
            "min_ram_avail_mb": min_avail_mb,
            "disk_avail_mb": samples[-1]["disk_avail_mb"],
            "disk_use_pct": samples[-1]["disk_use_pct"],
            "recommended_render_policy": {
                "cpu_quota": "180%",
                "memory_high": "2000M",
                "memory_max": "3000M",
                "nice": 19,
                "io_scheduling_class": "idle",
                "remotion_concurrency": 1,
                "ffmpeg_threads": 2,
                "min_ram_headroom_mb": 1200,
                "min_disk_headroom_gb": 25,
                "projected_video_015_disk_gb": 1.8,
            },
        },
        "samples": samples,
    }
    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2)
    print(json.dumps({"ok": True, "summary": data["summary"], "out": OUT_JSON}))


if __name__ == "__main__":
    main()
