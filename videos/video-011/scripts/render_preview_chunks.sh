#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

render_chunk() {
  local idx="$1"
  local range="$2"
  local out="output/chunk_${idx}.mp4"
  if [[ -s "$out" ]] && ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "$out" >/dev/null 2>&1; then
    echo "SKIP $out (already valid)"
    return 0
  fi
  echo "=== RENDERING $out (frames $range) ==="
  nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo011 "$out" \
    --frames="$range" --muted --codec h264 --crf 14 --pixel-format yuv420p \
    --concurrency=1 --log=warn
  echo "=== DONE $out ==="
}

render_chunk 0 "0-599"
render_chunk 1 "600-1199"
render_chunk 2 "1200-1799"
render_chunk 3 "1800-2384"

cat <<LIST > output/chunks.txt
file 'chunk_0.mp4'
file 'chunk_1.mp4'
file 'chunk_2.mp4'
file 'chunk_3.mp4'
LIST

echo "=== CONCAT + MUX FINAL PREVIEW ==="
ffmpeg -y -threads 2 -f concat -safe 0 -i output/chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -shortest -movflags +faststart \
  output/preview-video-011.mp4

rm -f output/chunk_*.mp4 output/chunks.txt
echo "=== PREVIEW RENDER COMPLETE ==="
ls -lh output/preview-video-011.mp4
