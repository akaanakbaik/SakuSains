#!/usr/bin/env bash
set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-012
mkdir -p output qa

echo "================================================================"
echo "START Video 012 Detached Final Render: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
echo "PID=$$ | SLICE=$(cat /proc/self/cgroup 2>/dev/null || echo unknown)"
echo "================================================================"

cleanup_tmp() {
  rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
}

render_chunk() {
  local idx="$1"
  local range="$2"
  local expected="$3"
  local out="output/final_chunk_${idx}.mp4"
  if [[ -s "$out" ]]; then
    local actual
    actual=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "$out" 2>/dev/null || echo "0")
    if [[ "$actual" == "$expected" ]]; then
      echo "SKIP $out (already valid: $actual frames)"
      return 0
    fi
    rm -f "$out"
  fi
  echo "=== RENDERING $out (frames $range, expected $expected) at $(date -u '+%H:%M:%SZ') ==="
  local attempt=1
  while [[ $attempt -le 2 ]]; do
    if nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo012 "$out" \
      --frames="$range" --muted --codec h264 --crf 14 --pixel-format yuv420p \
      --concurrency=1 --timeout=120000 --log=warn; then
      break
    fi
    echo "WARN $out attempt $attempt failed at $(date -u '+%H:%M:%SZ')"
    cleanup_tmp
    rm -f "$out"
    if [[ $attempt -eq 2 ]]; then
      echo "ERROR $out failed after 2 attempts"
      exit 1
    fi
    attempt=$((attempt + 1))
    sleep 5
  done
  echo "=== DONE $out at $(date -u '+%H:%M:%SZ') ==="
  cleanup_tmp
}

render_chunk 0 "0-539" "540"
render_chunk 1 "540-1079" "540"
render_chunk 2 "1080-1619" "540"
render_chunk 3 "1620-2159" "540"
render_chunk 4 "2160-2699" "540"

cat <<'LIST' > output/final_chunks.txt
file 'final_chunk_0.mp4'
file 'final_chunk_1.mp4'
file 'final_chunk_2.mp4'
file 'final_chunk_3.mp4'
file 'final_chunk_4.mp4'
LIST

FINAL_OUT="output/kenapa-jagung-meledak-popcorn-012.mp4"
echo "=== CONCAT + MUX EXACT 60.000s FINAL VIDEO at $(date -u '+%H:%M:%SZ') ==="
ffmpeg -y -threads 2 -f concat -safe 0 -i output/final_chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -t 60.000 -movflags +faststart \
  "$FINAL_OUT"

rm -f output/final_chunk_*.mp4 output/final_chunks.txt
cleanup_tmp

echo "=== FFPROBE VERIFICATION ==="
{
  echo "FINISHED: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
  ls -lh "$FINAL_OUT"
  ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels,duration:format=duration,size -of default=nw=1 "$FINAL_OUT"
} | tee output/final-pipeline-result.txt

echo "=== DETACHED RENDER COMPLETE at $(date -u '+%H:%M:%SZ') ==="
