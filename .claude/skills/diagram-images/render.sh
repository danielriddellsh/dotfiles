#!/usr/bin/env bash
# render.sh — render an SVG to a 2x PNG with macOS built-ins (qlmanage, sips).
# Usage: render.sh <in.svg> [out.png]
# QuickLook clips non-square SVGs, so the drawing is centred on a square
# canvas, rendered, then the centre band is cropped back out.
set -euo pipefail
in=$1
out=${2:-${in%.svg}.png}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

read -r w h < <(python3 -I - "$in" <<'PY'
import re, sys
s = open(sys.argv[1]).read()
m = re.search(r'<svg[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"', s)
if not m:
    sys.exit("svg needs numeric width and height on the root element")
print(m.group(1), m.group(2))
PY
)
side=$(( w > h ? w : h ))
dx=$(( (side - w) / 2 )); dy=$(( (side - h) / 2 ))

python3 -I - "$in" "$tmp/sq.svg" "$w" "$h" "$side" "$dx" "$dy" <<'PY'
import re, sys
src, dst, w, h, side, dx, dy = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:])
s = open(src).read()
root = re.search(r'<svg([^>]*)>', s).group(1)
keep = ' '.join(a for a in re.findall(r'[\w:-]+="[^"]*"', root)
                if not re.match(r'(width|height|viewBox|xmlns)\b', a))
body = re.sub(r'^.*?<svg[^>]*>', '', s, count=1, flags=re.S)
body = re.sub(r'</svg>\s*$', '', body)
open(dst, 'w').write(
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{side}" height="{side}" '
    f'viewBox="{-dx} {-dy} {side} {side}">'
    f'<rect x="{-dx}" y="{-dy}" width="{side}" height="{side}" fill="#fff"/>'
    f'<g {keep}>{body}</g></svg>')
PY

qlmanage -t -s $(( side * 2 )) -o "$tmp" "$tmp/sq.svg" >/dev/null 2>&1
sips -c $(( h * 2 )) $(( w * 2 )) "$tmp/sq.svg.png" --out "$out" >/dev/null
sips -Z 900 -s format jpeg -s formatOptions 30 "$out" --out "${out%.png}.preview.jpg" >/dev/null
echo "$out ($(( w * 2 ))x$(( h * 2 ))), preview ${out%.png}.preview.jpg"
