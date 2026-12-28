#!/usr/bin/env bash
set -euo pipefail
cd /root/sakusains/SakuSains/videos/video-011
mkdir -p output qa

LOG="output/render.log"
exec >>"$LOG" 2>&1

echo "================================================================"
echo "START detached pipeline: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
echo "PID=$$"
echo "================================================================"

cleanup_tmp() {
  rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
}

render_chunk() {
  local idx="$1"
  local range="$2"
  local out="output/chunk_${idx}.mp4"
  if [[ -s "$out" ]] && ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "$out" >/dev/null 2>&1; then
    echo "SKIP $out (already valid)"
    return 0
  fi
  echo "=== RENDERING $out (frames $range) at $(date -u '+%H:%M:%SZ') ==="
  nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo011 "$out" \
    --frames="$range" --muted --codec h264 --crf 14 --pixel-format yuv420p \
    --concurrency=1 --log=warn
  echo "=== DONE $out at $(date -u '+%H:%M:%SZ') ==="
  cleanup_tmp
}

render_chunk 0 "0-599"
render_chunk 1 "600-1199"
render_chunk 2 "1200-1799"
render_chunk 3 "1800-2384"

cat <<'LIST' > output/chunks.txt
file 'chunk_0.mp4'
file 'chunk_1.mp4'
file 'chunk_2.mp4'
file 'chunk_3.mp4'
LIST

echo "=== CONCAT + MUX FINAL PREVIEW at $(date -u '+%H:%M:%SZ') ==="
ffmpeg -y -threads 2 -f concat -safe 0 -i output/chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -shortest -movflags +faststart \
  output/preview-video-011.mp4

rm -f output/chunk_*.mp4 output/chunks.txt
cleanup_tmp

echo "=== FFPROBE & SHORT_QA at $(date -u '+%H:%M:%SZ') ==="
{
  echo "FINISHED: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
  ls -lh output/preview-video-011.mp4
  ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels:format=duration,size -of default=nw=1 output/preview-video-011.mp4
  echo "--- SHORT_QA ---"
  python3 ../../.agents/skills/animated-shorts/scripts/short_qa.py output/preview-video-011.mp4 qa shots.json
} | tee output/pipeline-result.txt

echo "=== ALL DONE at $(date -u '+%Y-%m-%dT%H:%M:%SZ') ==="
