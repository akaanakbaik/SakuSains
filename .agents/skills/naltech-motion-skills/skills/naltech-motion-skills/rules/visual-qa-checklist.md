# Rule: Visual QA & Export Verification Checklist

Never ship a video or video generator without verifying real rendered frames and real output files.

## 1. Frame Inspection
- Inspect at least **4 keyframes** per composition:
  - **Frame 0 (Cover Thumbnail / Feed Grid Preview)**: Bright, expressive hero visual with zero black fade-in and readable title centered inside the `4:5` / `1:1` profile-grid crop.
  - **Opening hook (`~1.0s`)**: Headline pill fits text with generous horizontal padding (zero text overflow), safe-zones respected.
  - **Mid-point transition / cutaway beat (`~50%`)**: Props, full-body characters, charts, or 3D stages centered cleanly; verify full-body feet sit **above `y = 1295px`** with zero overlap against bottom captions.
  - **Closing beat / CTA (`~85%`)**: Offer/CTA high contrast, zero text overlap with badges or watermarks.

## 2. Audio & File Integrity
- Confirm exported `.MP4` contains BOTH a video track (`H.264 / yuv420p`) and an audio track (`AAC 48kHz stereo`).
- Confirm `fastStart` (`moov` atom placed before `mdat`) so web `<video>` players start playback immediately on mobile networks.
- Verify **zero decode errors** across every frame (`ffmpeg -nostdin -v error -i out/video.mp4 -c:v rawvideo -f null - </dev/null`) and zero uncaught encoder rejections from frame `0` to `N`.

## 3. Character Rig & Anti-Slop Polish Check
- Zero clipped text on `9:16` (`1080x1920`) and `16:9` (`1920x1080`) ratios, and zero headline text spilling past pill edges.
- **Single-Rig Structural Integrity**: Check neck/collar seam, shoulder-to-arm attachment, foreground Z-order on face-touching hands (`rubEye`, `giggleCover`), sleeve color consistency across poses, and zero floating/disconnected props or emojis.
- **Zero-Swap Lip-Sync Spot Check**: Confirm the moving mouth matches the active speaker pill and audio voice, and silent listeners keep closed resting mouths.
- Consistent stroke widths, balanced padding, and >= 4.5:1 foreground-to-background contrast.
- Honest metadata: file specs shown in UI match actual encoded resolution, FPS, and sample rate.
