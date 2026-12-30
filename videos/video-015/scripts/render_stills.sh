#!/usr/bin/env bash
set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-015
mkdir -p qa/stills

echo "=== 3D SPEED BENCHMARK (frame 3200, 720x1280 scaled 1.5x) ==="
t0=$(date +%s)
nice -n 19 ionice -c 3 npx remotion still src/index.ts SakuSainsVideo015 qa/stills/bench_3200.png --frame=3200 --overwrite --log=error
t1=$(date +%s)
echo "BENCH_720x1280_SCALED: $((t1 - t0))s (includes cold bundle)"

echo "=== RENDER KEY STILLS (19 FRAMES ACROSS S01-S10) ==="
FRAMES=(60 240 610 740 880 1040 1380 1780 2150 2520 2880 3200 3450 3720 3852 4150 4380 4520 4680)
for f in "${FRAMES[@]}"; do
  ts0=$(date +%s)
  nice -n 19 ionice -c 3 npx remotion still src/index.ts SakuSainsVideo015 "qa/stills/f_${f}.png" --frame="${f}" --overwrite --log=error
  ts1=$(date +%s)
  echo "STILL f=${f}: $((ts1 - ts0))s"
done

rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
ls -lh qa/stills/
