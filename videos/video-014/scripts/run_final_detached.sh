set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-014
mkdir -p output/chunks qa

echo "START Video 014 Detached Final Render: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
python3 scripts/notify_telegram.py --stage RENDERING --message "Render final detached PID-1 dimulai (CPUQuota=180%, concurrency=1, 2700 frame @ 45 FPS, audio final ElevenLabs V4 tersinkron)." || true

cleanup_tmp() {
  rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
}

render_chunk() {
  local idx="$1"
  local range="$2"
  local expected="$3"
  local out="output/chunks/final_chunk_${idx}.mp4"
  if [[ -s "$out" ]]; then
    local actual
    actual=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "$out" 2>/dev/null || echo "0")
    if [[ "$actual" == "$expected" ]]; then
      echo "SKIP $out (already valid: $actual frames)"
      return 0
    fi
    rm -f "$out"
  fi
  local t0
  t0=$(date +%s)
  echo "RENDERING $out (frames $range, expected $expected) at $(date -u '+%H:%M:%SZ')"
  local attempt=1
  while [[ $attempt -le 2 ]]; do
    if nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo014 "$out" \
      --frames="$range" --muted --codec h264 --crf 14 --pixel-format yuv420p \
      --concurrency=1 --timeout=120000 --log=warn; then
      break
    fi
    cleanup_tmp
    rm -f "$out"
    if [[ $attempt -eq 2 ]]; then
      python3 scripts/notify_telegram.py --stage BLOCKED --message "Chunk ${idx} (${range}) gagal setelah 2 percobaan." || true
      exit 1
    fi
    attempt=$((attempt + 1))
    sleep 5
  done
  local t1 elapsed mem_avail disk_avail
  t1=$(date +%s)
  elapsed=$((t1 - t0))
  mem_avail=$(free -m | awk 'NR==2 {print $7}')
  disk_avail=$(df -h / | awk 'NR==2 {print $4}')
  echo "DONE $out elapsed=${elapsed}s mem_avail=${mem_avail}Mi disk_avail=${disk_avail} at $(date -u '+%H:%M:%SZ')"
  python3 scripts/notify_telegram.py --stage RENDERING --message "Chunk ${idx}/6 selesai (${range}, ${expected}f) dalam ${elapsed}s. RAM bebas: ${mem_avail} MiB, Disk bebas: ${disk_avail}." || true
  cleanup_tmp
}

render_chunk 0 "0-557" "558"
render_chunk 1 "558-809" "252"
render_chunk 2 "810-985" "176"
render_chunk 3 "986-1359" "374"
render_chunk 4 "1360-1924" "565"
render_chunk 5 "1925-2329" "405"
render_chunk 6 "2330-2699" "370"

cat <<'LIST' > output/chunks/final_chunks.txt
file 'final_chunk_0.mp4'
file 'final_chunk_1.mp4'
file 'final_chunk_2.mp4'
file 'final_chunk_3.mp4'
file 'final_chunk_4.mp4'
file 'final_chunk_5.mp4'
file 'final_chunk_6.mp4'
LIST

FINAL_OUT="output/SakuSains_Video_014_Kenapa_Cicak_Bisa_Menempel.mp4"
ffmpeg -y -threads 2 -f concat -safe 0 -i output/chunks/final_chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -t 60.000 -movflags +faststart \
  "$FINAL_OUT"

cleanup_tmp
ls -lh "$FINAL_OUT"
ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels,duration:format=duration,size -of default=nw=1 "$FINAL_OUT" | tee output/final-pipeline-result.txt
python3 ../../.agents/skills/animated-shorts/scripts/short_qa.py "$FINAL_OUT" qa shots.json | tee output/short-qa-result.txt
python3 scripts/notify_telegram.py --stage QUALITY_ASSURANCE --message "Render final & short_qa Video 014 selesai diekspor ke ${FINAL_OUT}. Siap inspeksi contact sheet akhir & upload OwsCDN." || true
