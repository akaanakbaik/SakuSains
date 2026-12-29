#!/usr/bin/env bash
set -euo pipefail

UNIT="sakusains-video-013-final"
WORKDIR="/root/sakusains/SakuSains/videos/video-013"
LOG="${WORKDIR}/output/final-render.log"

mkdir -p "${WORKDIR}/output"
chmod +x "${WORKDIR}/scripts/run_final_detached.sh"

if systemctl is-active --quiet "${UNIT}"; then
  echo "Unit ${UNIT} is already running."
  systemctl status "${UNIT}" --no-pager -n 10
  exit 0
fi

systemctl reset-failed "${UNIT}" 2>/dev/null || true

systemd-run \
  --unit="${UNIT}" \
  --description="SakuSains Video 013 SSH-Proof Detached Final Render" \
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

echo "Launched ${UNIT} in PID-1 system.slice (SSH-disconnect-proof)."
sleep 1
systemctl status "${UNIT}" --no-pager -n 8 || true
echo "Log path: ${LOG}"
