set -euo pipefail

LOG_FILE="${1:-/root/sakusains/SakuSains/videos/video-015/resource-monitor.log}"
INTERVAL="${2:-60}"
MAX_SAMPLES="${3:-0}"
COUNT=0

while true; do
  TS=$(date -u '+%Y-%m-%dT%H:%M:%SZ')
  LOAD=$(cut -d' ' -f1-3 /proc/loadavg)
  MEM_LINE=$(free -m | awk 'NR==2 {printf "used=%sMi avail=%sMi total=%sMi", $3, $7, $2}')
  SWAP_LINE=$(free -m | awk 'NR==3 {printf "used=%sMi total=%sMi", $3, $2}')
  DISK_LINE=$(df -h / | awk 'NR==2 {printf "used=%s avail=%s pct=%s", $3, $4, $5}')
  CPU_LINE=$(vmstat 1 2 | tail -n 1 | awk '{printf "us=%s%% sy=%s%% id=%s%% wa=%s%% st=%s%%", $13, $14, $15, $16, $17}')
  CHROME_CNT=$(pgrep -c -f "chrome-headless-shell" 2>/dev/null || echo "0")
  echo "${TS} | load=${LOAD} | cpu=[${CPU_LINE}] | ram=[${MEM_LINE}] | swap=[${SWAP_LINE}] | disk=[${DISK_LINE}] | chrome=${CHROME_CNT}" >> "${LOG_FILE}"
  COUNT=$((COUNT + 1))
  if [[ "${MAX_SAMPLES}" -gt 0 && "${COUNT}" -ge "${MAX_SAMPLES}" ]]; then
    break
  fi
  sleep "${INTERVAL}"
done
