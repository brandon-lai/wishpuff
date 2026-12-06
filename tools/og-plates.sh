#!/bin/sh
# Render the link-preview plates (public/og/plate-*.jpg) from the home cake
# scene itself, one per icing, with every bit of interface hidden. /api/og sets
# the friend's name over the empty left side.
#   npm run dev   (the home page exposes __scene in dev only)
#   sh tools/og-plates.sh http://127.0.0.1:5393
# Needs a real GPU for WebGL: GPU=1 with the build skill's probe.mjs.
set -e
BASE=${1:-http://127.0.0.1:5393}
PROBE=${PROBE:-$HOME/.agents/skills/build/scripts/probe.mjs}
TMP=$(mktemp -d)
for ic in vanilla strawberry chocolate pistachio lemon blueberry; do
  PRE="(async()=>{await new Promise(r=>setTimeout(r,800));__scene.setLook({name:'',age:5,icing:'$ic',candles:'year'});for(const e of document.querySelectorAll('body > :not(canvas)'))e.style.visibility='hidden';await new Promise(r=>setTimeout(r,1500));})()" \
    PRE_SETTLE_MS=100 GPU=1 SHOT="$TMP/plate-$ic.png" node "$PROBE" "$BASE/" '1' 1200 630 > /dev/null
done
python3 - "$TMP" <<'PY'
import sys
from PIL import Image
tmp = sys.argv[1]
for i in ['vanilla', 'strawberry', 'chocolate', 'pistachio', 'lemon', 'blueberry']:
    Image.open(f'{tmp}/plate-{i}.png').convert('RGB').save(f'public/og/plate-{i}.jpg', quality=86, optimize=True, progressive=True)
PY
rm -rf "$TMP"
