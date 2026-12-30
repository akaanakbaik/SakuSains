set -euo pipefail

cd /root/sakusains/SakuSains/videos/video-014
mkdir -p output/preview

for F in 680 1180 1640 2240; do
  nice -n 19 ionice -c 3 npx remotion still src/index.ts SakuSainsVideo014 "output/preview/final_check_${F}.png" --frame="${F}" --concurrency=1 --log=error
  echo "OK final_check_${F}.png"
done
rm -rf /tmp/remotion-* /tmp/puppeteer_dev_chrome_profile-* 2>/dev/null || true
