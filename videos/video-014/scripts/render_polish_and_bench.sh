set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-014
mkdir -p output/preview

FRAMES=(540 680 900 1320 1740 2060 2260)
for F in "${FRAMES[@]}"; do
  T0=$(date +%s)
  nice -n 19 ionice -c 3 npx remotion still src/index.ts SakuSainsVideo014 "output/preview/still_${F}.png" --frame="${F}" --concurrency=1 --log=error
  T1=$(date +%s)
  echo "STILL frame=${F} elapsed=$((T1 - T0))s size=$(stat -c%s "output/preview/still_${F}.png")B"
done

echo "BENCHMARK_START frames=720-749"
B0=$(date +%s)
nice -n 19 ionice -c 3 npx remotion render src/index.ts SakuSainsVideo014 "output/preview/bench_s4_30f.mp4" \
  --frames=720-749 --muted --codec h264 --crf 16 --pixel-format yuv420p \
  --concurrency=1 --timeout=120000 --log=error
B1=$(date +%s)
echo "BENCHMARK_DONE elapsed=$((B1 - B0))s frames=30 size=$(stat -c%s "output/preview/bench_s4_30f.mp4")B"
rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
