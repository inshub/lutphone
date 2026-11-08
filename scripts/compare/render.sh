#!/usr/bin/env bash
# 生成首屏对比滑块的原片/成片 (public/compare/*.webp)
# ------------------------------------------------------------------
# 用法: LUT_DIR=/path/to/data/lutphone/v1/luts SRC_DIR=/path/to/photos scripts/compare/render.sh
#   SRC_DIR 下需有 road.jpg camcorder.jpg concert.jpg clapper.jpg (1600x900), 每组场景各不相同
#   所有场景原片统一为 Apple Log (普通照片按 Apple 白皮书曲线换算), 展示 "灰平原片 -> 成片":
#   - 直出: Apple Log -> Apple Log 风格 LUT (富士 Apple Log 系列)
#   - 链式: Apple Log -> apple-log-to-rec709 还原 -> Rec.709 风格 LUT (即 "先校正, 再风格")
#   注意: 不要直接拿已调色的成片照片当 Rec.709 原片, 叠加风格 LUT 会二次调色反而变差。
# 有实拍 Apple Log 截帧时, 把它放到 $TMP/log/<scene>.png 即可跳过换算。
set -euo pipefail
: "${LUT_DIR:?需要设置 LUT_DIR}"; : "${SRC_DIR:?需要设置 SRC_DIR}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/public/compare"; TMP="$(mktemp -d)"; mkdir -p "$OUT" "$TMP/log"
python3 -I "$ROOT/scripts/compare/make_applelog_cube.py" "$TMP/srgb_to_applelog.cube"

for scene in road camcorder concert clapper; do
  [ -f "$TMP/log/$scene.png" ] || ffmpeg -loglevel error -y -i "$SRC_DIR/$scene.jpg" \
    -vf "format=rgb48le,lut3d=file=$TMP/srgb_to_applelog.cube:interp=tetrahedral" "$TMP/log/$scene.png"
done

render() { # id scene "cube[ cube...]"  多个 LUT 按顺序串联
  local id=$1 scene=$2 in="$TMP/log/$2.png" chain=""
  for cube in $3; do chain+="lut3d=file=$LUT_DIR/$cube:interp=tetrahedral,"; done
  for w in 1600 960; do
    ffmpeg -loglevel error -y -i "$in" -vf "scale=$w:-2,format=rgb24" -c:v libwebp -quality 80 -compression_level 6 "$OUT/$id-before-$w.webp"
    ffmpeg -loglevel error -y -i "$in" -vf "format=rgb48le,${chain}scale=$w:-2,format=rgb24" \
      -c:v libwebp -quality 80 -compression_level 6 "$OUT/$id-after-$w.webp"
  done
  echo "rendered $id"
}

RESTORE=apple-log-restore/apple-log-to-rec709.cube
render classic-chrome road "fujifilm-applelog/applelog-classic-chrome.cube"
render velvia camcorder "fujifilm-applelog/applelog-velvia.cube"
render iwai clapper "$RESTORE iwai-shunji/iwai-shunji-02.cube"
render kodak-gold concert "$RESTORE classic-film-stocks/kodak-gold-200.cube"
rm -rf "$TMP"
