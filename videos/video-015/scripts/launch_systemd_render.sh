#!/usr/bin/env bash
set -euo pipefail

UNIT="sakusains-video-015-final"
MON_UNIT="sakusains-video-015-monitor"
WORKDIR="/root/sakusains/SakuSains/videos/video-015"
LOG="${WORKDIR}/output/final-render.log"

mkdir -p "${WORKDIR}/output/chunks"
chmod +x "${WORKDIR}/scripts/run_final_detached.sh" "${WORKDIR}/scripts/monitor_resources.sh"

if systemctl is-active --quiet "${UNIT}"; then
  echo "Unit ${UNIT} is already running."
  systemctl status "${UNIT}" --no-pager -n 10
  exit 0
fi

systemctl reset-failed "${UNIT}" "${MON_UNIT}" 2>/dev/null || true

systemd-run \
  --unit="${MON_UNIT}" \
  --description="SakuSains Video 015 Resource Monitor" \
  --collect \
  -p Type=simple \
  -p Nice=19 \
  /bin/bash "${WORKDIR}/scripts/monitor_resources.sh" "${WORKDIR}/resource-monitor.log" 60 0

systemd-run \
  --unit="${UNIT}" \
  --description="SakuSains Video 015 SSH-Proof Detached Render (4725f)" \
  --collect \
  -p Type=oneshot \
  -p WorkingDirectory="${WORKDIR}" \
  -p CPUQuota=180% \
  -p MemoryHigh=2000M \
  -p MemoryMax=3000M \
  -p Nice=19 \
  -p IOSchedulingClass=idle \
  -p KillMode=control-group \
  -p StandardOutput="append:${LOG}" \
  -p StandardError="append:${LOG}" \
  --no-block \
  /bin/bash "${WORKDIR}/scripts/run_final_detached.sh"

echo "Launched ${UNIT} and ${MON_UNIT} in PID-1 system.slice."
sleep 1
systemctl status "${UNIT}" --no-pager -n 8 || true
echo "Log path: ${LOG}"
