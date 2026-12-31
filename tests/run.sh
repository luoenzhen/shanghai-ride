#!/bin/sh
# usage: tests/run.sh path/to/shot.cjs   (headless Chromium runner taking [{n,q,e}])
cd "$(dirname "$0")" && node "$1" "$(node -e 'const s=require("fs").readFileSync("rules.js","utf8").replace(/^\/\/.*\n/,"");console.log(JSON.stringify([{n:"rules",q:"play&place=nanjing&q=0&mode=day",e:s.trim()}]))')" 400x260
