#!/usr/bin/env bash
# 生成首屏对比滑块的原片/成片 (public/compare/*.webp)
# ------------------------------------------------------------------
# 用法: LUT_DIR=/path/to/data/lutphone/v1/luts SRC_DIR=/path/to/photos scripts/compare/render.sh
#   SRC_DIR 下需有 road.jpg camcorder.jpg concert.jpg (1600x900)
#   - log 场景: 普通照片 -> Apple Log (按 Apple 白皮书曲线换算) -> 套用 Apple Log LUT
#   - 709 场景: 普通照片直接作为原片 -> 套用 Rec.709 LUT
# 有实拍 Apple Log 截帧时, 把它放到 $TMP/log/<scene>.png 即可跳过换算。
set -euo pipefail
: "${LUT_DIR:?需要设置 LUT_DIR}"; : "${SRC_DIR:?需要设置 SRC_DIR}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/public/compare"; TMP="$(mktemp -d)"; mkdir -p "$OUT" "$TMP/log"
python3 -I "$ROOT/scripts/compare/make_applelog_cube.py" "$TMP/srgb_to_applelog.cube"

for scene in road camcorder concert; do
  [ -f "$TMP/log/$scene.png" ] || ffmpeg -loglevel error -y -i "$SRC_DIR/$scene.jpg" \
    -vf "format=rgb48le,lut3d=file=$TMP/srgb_to_applelog.cube:interp=tetrahedral" "$TMP/log/$scene.png"
done

render() { # id scene input(log|709) cube
  local id=$1 scene=$2 inp=$3 cube=$4 in="$SRC_DIR/$2.jpg"
  [ "$inp" = log ] && in="$TMP/log/$scene.png"
  for w in 1600 960; do
    ffmpeg -loglevel error -y -i "$in" -vf "scale=$w:-2,format=rgb24" -c:v libwebp -quality 80 -compression_level 6 "$OUT/$id-before-$w.webp"
    ffmpeg -loglevel error -y -i "$in" -vf "format=rgb48le,lut3d=file=$LUT_DIR/$cube:interp=tetrahedral,scale=$w:-2,format=rgb24" \
      -c:v libwebp -quality 80 -compression_level 6 "$OUT/$id-after-$w.webp"
  done
  echo "rendered $id"
}

render classic-chrome road log fujifilm-applelog/applelog-classic-chrome.cube
render velvia camcorder log fujifilm-applelog/applelog-velvia.cube
render iwai road 709 iwai-shunji/iwai-shunji-03.cube
render blue-black concert 709 kodak-colorful/blue-black.cube
rm -rf "$TMP"
