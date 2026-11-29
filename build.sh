#!/bin/bash
# Cloudflare Worker に載せる静的ファイルを dist/ に集める。
# ルートをそのまま配ると .git や README まで配ってしまうので、必要なものだけ移す。
# GitHub Pages はルートをそのまま配るので、こちらの都合でファイルを動かさない。
set -eu
rm -rf dist
mkdir -p dist
cp index.html app.js styles.css manifest.webmanifest dist/
cp -r assets data dist/
echo "dist/ に $(find dist -type f | wc -l) 個のファイルを用意しました"
