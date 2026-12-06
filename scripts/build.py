"""Assemble les pages : src/*.html + en-tête et pied communs -> marma-site/*.html
Usage : python3 scripts/build.py  (depuis marma-site/)"""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = root / "src"
header, footer = (src / "_header.html").read_text(), (src / "_footer.html").read_text()
for page in sorted(src.glob("[!_]*.html")):
    html = page.read_text()
    active = re.search(r"<!--active:(\w+)-->", html)
    h = re.sub(r"\{\{a:(\w+)\}\}", lambda m: ' aria-current="page"' if active and m.group(1) == active.group(1) else "", header)
    out = html.replace("{{HEADER}}", h).replace("{{FOOTER}}", footer)
    out = re.sub(r"<!--active:\w+-->\n?", "", out)
    (root / page.name).write_text(out)
    print("ok", page.name)
