#!/bin/sh
# Bundle the game into site/. Needs: npm install (three, esbuild)
set -e; cd "$(dirname "$0")"; V=${1:-$(date +%s)}
npx esbuild src/main.js --bundle --minify --format=esm --target=es2022 --define:__VER__="\"$V\"" --outfile=site/game.js --log-level=warning
npx esbuild src/cityworker.js --bundle --minify --target=es2022 --outfile=site/cityworker.js --log-level=warning
sed -i "s/?v=[A-Za-z0-9_]*/?v=$V/g" site/index.html
