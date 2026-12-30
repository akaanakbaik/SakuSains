set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-014
mkdir -p output/preview

FRAMES=(60 280 540 680 900 1320 1740 2060 2260 2560)
for F in "${FRAMES[@]}"; do
  T0=$(date +%s)
  nice -n 19 ionice -c 3 npx remotion still src/index.ts SakuSainsVideo014 "output/preview/still_${F}.png" --frame="${F}" --concurrency=1 --log=error
  T1=$(date +%s)
  echo "STILL frame=${F} elapsed=$((T1 - T0))s size=$(stat -c%s "output/preview/still_${F}.png")B"
done
rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
echo "ALL_STILLS_DONE"
