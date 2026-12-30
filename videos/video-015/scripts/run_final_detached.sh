#!/usr/bin/env bash
set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-015
mkdir -p output/chunks qa

echo "START Video 015 FINAL VOICED Detached Render: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
python3 scripts/notify_telegram.py --stage RENDERING --message "Render FINAL (dengan voice ElevenLabs V4 synced!) dimulai: 13 chunk resumable, 4725 frame @ 45 FPS / 105.000s, audio -16.3 LUFS / Peak -1.7 dBFS, POP synced f4068 (90.400s)." || true

cleanup_tmp() {
  rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
}

update_checkpoint() {
  local last_chunk="$1"
  local done_frames="$2"
  python3 - "$last_chunk" "$done_frames" <<'PY'
import datetime, json, sys
cp = {
    "episode": "video-015",
    "last_completed_chunk": int(sys.argv[1]),
    "completed_frames": int(sys.argv[2]),
    "total_frames": 4725,
    "fps": 45,
    "duration_sec": 105.0,
    "audio_stage": "stage-2-final-voiced-elevenlabs-v4",
    "key_pop_frame": 4068,
    "updated_at_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
}
with open("checkpoint.json", "w", encoding="utf-8") as fh:
    json.dump(cp, fh, indent=2)
PY
}

render_chunk() {
  local idx="$1"
  local range="$2"
  local expected="$3"
  local cum_frames="$4"
  local out="output/chunks/final_chunk_${idx}.mp4"
  if [[ -s "$out" ]]; then
    local actual
    actual=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "$out" 2>/dev/null || echo "0")
    if [[ "$actual" == "$expected" ]]; then
      echo "SKIP $out (already valid: $actual frames)"
      update_checkpoint "$idx" "$cum_frames"
      return 0
    fi
    rm -f "$out"
  fi
  local t0
  t0=$(date +%s)
  echo "RENDERING $out (frames $range, expected $expected) at $(date -u '+%H:%M:%SZ')"
  local attempt=1
  while [[ $attempt -le 2 ]]; do
    if nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo015 "$out" \
      --frames="$range" --muted --codec h264 --crf 14 --pixel-format yuv420p \
      --concurrency=1 --timeout=120000 --log=warn; then
      break
    fi
    cleanup_tmp
    rm -f "$out"
    if [[ $attempt -eq 2 ]]; then
      python3 scripts/notify_telegram.py --stage BLOCKED --message "Final render chunk ${idx} (${range}) gagal setelah 2 percobaan." || true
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
  update_checkpoint "$idx" "$cum_frames"
  if [[ "$idx" == "2" || "$idx" == "5" || "$idx" == "8" || "$idx" == "12" ]]; then
    python3 scripts/notify_telegram.py --stage RENDERING --message "Final render chunk ${idx}/12 selesai (${range}, total ${cum_frames}/4725 frame). Waktu chunk: ${elapsed}s, RAM bebas: ${mem_avail} MiB, Disk bebas: ${disk_avail}." || true
  fi
  cleanup_tmp
}

# 13 scene-aligned balanced chunks covering exact frames 0..4724 (4,725 total).
render_chunk 0  "0-609"     "610" "610"
render_chunk 1  "610-1004"  "395" "1005"
render_chunk 2  "1005-1264" "260" "1265"
render_chunk 3  "1265-1739" "475" "1740"
render_chunk 4  "1740-2104" "365" "2105"
render_chunk 5  "2105-2449" "345" "2450"
render_chunk 6  "2450-2799" "350" "2800"
render_chunk 7  "2800-3024" "225" "3025"
render_chunk 8  "3025-3439" "415" "3440"
render_chunk 9  "3440-3799" "360" "3800"
render_chunk 10 "3800-4129" "330" "4130"
render_chunk 11 "4130-4479" "350" "4480"
render_chunk 12 "4480-4724" "245" "4725"

cat <<'LIST' > output/chunks/final_chunks.txt
file 'final_chunk_0.mp4'
file 'final_chunk_1.mp4'
file 'final_chunk_2.mp4'
file 'final_chunk_3.mp4'
file 'final_chunk_4.mp4'
file 'final_chunk_5.mp4'
file 'final_chunk_6.mp4'
file 'final_chunk_7.mp4'
file 'final_chunk_8.mp4'
file 'final_chunk_9.mp4'
file 'final_chunk_10.mp4'
file 'final_chunk_11.mp4'
file 'final_chunk_12.mp4'
LIST

FINAL_OUT="output/SakuSains_Video_015_Kenapa_Gelembung_Sabun_Punya_Banyak_Warna.mp4"
ffmpeg -y -threads 2 -f concat -safe 0 -i output/chunks/final_chunks.txt -i public/audio/final-mix.mp3 \
  -map 0:v:0 -map 1:a:0 \
  -c:v libx264 -profile:v high -level 4.0 -crf 16 -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:a aac -profile:a aac_low -b:a 192k -ar 48000 -ac 2 \
  -t 105.000 -movflags +faststart \
  "$FINAL_OUT"

cleanup_tmp
ls -lh "$FINAL_OUT"
ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,pix_fmt,color_space,color_primaries,color_transfer,r_frame_rate,nb_frames,sample_rate,channels,duration:format=duration,size -of default=nw=1 "$FINAL_OUT" | tee output/final-pipeline-result.txt
python3 scripts/short_qa_streaming.py "$FINAL_OUT" qa shots.json | tee output/short-qa-result.txt
ffmpeg -nostdin -v error -threads 2 -i "$FINAL_OUT" -f null - && echo "DECODE_EXIT=0" | tee -a output/final-pipeline-result.txt
python3 scripts/notify_telegram.py --stage QUALITY_ASSURANCE --message "Render FINAL (ElevenLabs V4 synced) 4725 frame & streaming QA selesai: ${FINAL_OUT}. Menunggu inspeksi contact sheet akhir & push GitHub." || true
