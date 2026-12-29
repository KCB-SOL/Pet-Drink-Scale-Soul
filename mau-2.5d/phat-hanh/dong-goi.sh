#!/bin/bash
# Đóng gói bản phát hành: bash mau-2.5d/phat-hanh/dong-goi.sh <thư mục ra>
set -e; H="$(cd "$(dirname "$0")" && pwd)"; R="$1"; mkdir -p "$R"
python3 "$H/../build.py" "$R/index.html" phathanh
cp "$H"/sw.js "$H"/manifest.webmanifest "$H"/icon-*.png "$H/../nhac-lofi.mp3" "$R/"; touch "$R/.nojekyll"; ls -la "$R"; du -sh "$R"
