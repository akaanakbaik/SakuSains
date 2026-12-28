#!/usr/bin/env bash
set -euo pipefail
cd /root/sakusains/SakuSains/videos/video-011
mkdir -p assets/audio/source assets/audio/processed public/audio output qa

LOG="output/final-render.log"
exec >>"$LOG" 2>&1

echo "================================================================"
echo "START Stage 2 Final Pipeline: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
echo "PID=$$"
echo "================================================================"

ORIG_TARGET="assets/audio/source/narration-original.mp3"
if [[ ! -s "$ORIG_TARGET" ]]; then
  FOUND_MP3=$(find . -maxdepth 1 -iname '*.mp3' -type f | head -n 1 || true)
  if [[ -n "$FOUND_MP3" ]]; then
    cp "$FOUND_MP3" "$ORIG_TARGET"
    echo "Copied uploaded narration $FOUND_MP3 -> $ORIG_TARGET"
  else
    echo "ERROR: narration-original.mp3 not found in assets/audio/source/ or video-011 root."
    exit 1
  fi
fi

echo "=== CHECKING MASTERED AUDIO ==="
if [[ ! -s "public/audio/final-mix.mp3" ]] || [[ ! -s "narration-segments.json" ]]; then
  python3 scripts/master_audio.py
else
  echo "Using freshly mastered Stage 2 public/audio/final-mix.mp3"
fi

cleanup_tmp() {
  rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
}

render_chunk() {
  local idx="$1"
  local range="$2"
  local out="output/final_chunk_${idx}.mp4"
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

render_chunk 0 "0-584"
render_chunk 1 "585-1169"
render_chunk 2 "1170-1754"
render_chunk 3 "1755-2339"

cat <<'LIST' > output/final_chunks.txt
file 'final_chunk_0.mp4'
file 'final_chunk_1.mp4'
file 'final_chunk_2.mp4'
file 'final_chunk_3.mp4'
LIST

FINAL_OUT="output/kenapa-sabun-hilangkan-minyak-011.mp4"
echo "=== CONCAT + MUX FINAL VIDEO ==="
ffmpeg -y -threads 2 -f concat -safe 0 -i output/final_chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -shortest -movflags +faststart \
  "$FINAL_OUT"

rm -f output/final_chunk_*.mp4 output/final_chunks.txt
cleanup_tmp

echo "=== FFPROBE & SHORT_QA ==="
{
  echo "FINISHED: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
  ls -lh "$FINAL_OUT"
  ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels:format=duration,size -of default=nw=1 "$FINAL_OUT"
  echo "--- SHORT_QA ---"
  python3 ../../.agents/skills/animated-shorts/scripts/short_qa.py "$FINAL_OUT" qa shots.json
} | tee output/final-pipeline-result.txt

echo "=== STAGE 2 FINAL COMPLETE at $(date -u '+%H:%M:%SZ') ==="
