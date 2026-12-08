"""Compare calculated output before and after a deploy and write an HTML page.

usage: python3 -I compare.py <before.json> <after.json> <out.html> "<title>" "<subtitle>"
Each JSON is a list of objects with an "id"; every other key is compared.
Print a one-line summary; exit 1 when anything differs or ids are missing.
"""
import html
import json
import sys

before_path, after_path, out_path, title, subtitle = sys.argv[1:6]
a = {x["id"]: x for x in json.load(open(before_path))}
b = {x["id"]: x for x in json.load(open(after_path))}
ids = [i for i in a if i in b]
diff = [i for i in ids if a[i] != b[i]]
missing = [i for i in a if i not in b]
summary = f"compared {len(ids)}: {len(ids) - len(diff)} identical, {len(diff)} differ, {len(missing)} missing after"
show = next((k for k in a[ids[0]] if k != "id"), None) if ids else None
rows = "".join(
    f"<tr><td>{html.escape(i)}</td><td>{html.escape(str(a[i].get(show)))}</td>"
    f"<td>{html.escape(str(b[i].get(show)))}</td>"
    f"<td class={'ok' if a[i] == b[i] else 'bad'}>{'MATCH' if a[i] == b[i] else 'DIFF'}</td></tr>"
    for i in ids
)
open(out_path, "w").write(f"""<!doctype html><meta charset=utf-8><title>{html.escape(title)}</title>
<style>body{{font:14px -apple-system,sans-serif;background:#18181b;color:#e4e4e7;padding:24px}}
table{{border-collapse:collapse}}td,th{{padding:4px 14px;border-bottom:1px solid #3f3f46;text-align:left;font-family:ui-monospace,monospace}}
.ok{{color:#4ade80}}.bad{{color:#f87171}}p{{color:#a1a1aa}}</style>
<h2>{html.escape(title)}</h2><p>{html.escape(subtitle)} · {summary}</p>
<table><tr><th>id</th><th>{html.escape(str(show))} before</th><th>{html.escape(str(show))} after</th><th>all fields</th></tr>{rows}</table>""")
print(summary)
sys.exit(1 if diff or missing else 0)
