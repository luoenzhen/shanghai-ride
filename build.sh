#!/bin/sh
# Bundle the game into site/. Needs: npm install (three, esbuild)
set -e; cd "$(dirname "$0")"; V=${1:-$(date +%s)}
REL="1.$(( $(git rev-list --count HEAD) + 1 ))"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2022,safari16.4 --define:__VER__="\"$V\"" --define:__REL__="\"$REL\"" --outfile=site/game.js --log-level=warning
npx esbuild src/cityworker.js --bundle --minify --target=es2022,safari16.4 --outfile=site/cityworker.js --log-level=warning
npx esbuild src/treeworker.js --bundle --minify --target=es2022,safari16.4 --outfile=site/treeworker.js --log-level=warning
npx esbuild src/heritageworker.js --bundle --minify --target=es2022,safari16.4 --outfile=site/heritageworker.js --log-level=warning
sed -i "s/?v=[A-Za-z0-9_]*/?v=$V/g" site/index.html
