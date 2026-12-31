#!/usr/bin/env python3
"""Assemble site/*.html from src/pages and src/partials.

Run `python3 build.py` after editing anything under src/. The output in site/
is plain static HTML and is committed, so hosting needs no build step.

Each file in src/pages starts with `key: value` lines, then a line of `---`,
then the page body. Keys: title, description, nav (which menu item to mark as
current), strip (`white` when the page ends on a white section), search
(optional longer summary) and tail (optional extra markup before </body>).
"""
import html
import pathlib

ROOT = pathlib.Path(__file__).parent
PARTS = ROOT / "src" / "partials"
PAGES = ROOT / "src" / "pages"
OUT = ROOT / "site"


def part(name):
    return (PARTS / f"{name}.html").read_text()


def build(page):
    front, body = page.read_text().split("\n---\n", 1)
    meta = dict(line.split(": ", 1) for line in front.splitlines() if line.strip())
    head = part("head")
    for key in ("title", "description"):
        head = head.replace("{{%s}}" % key, html.escape(meta[key], quote=True))
    head = head.replace("{{search}}", html.escape(meta.get("search", meta["description"]), quote=True))
    header = part("header")
    nav = meta.get("nav")
    if nav:
        header = header.replace(f'data-nav="{nav}"', f'data-nav="{nav}" aria-current="page"')
    footer = part("footer")
    footer = footer.replace("{{strip}}", " on-white" if meta.get("strip") == "white" else "")
    tail = meta.get("tail")
    footer = footer.replace("{{tail}}", part(tail) if tail else "")
    (OUT / page.name).write_text(head + part("sprite") + "\n" + header + body.rstrip("\n") + "\n" + footer)
    return page.name


if __name__ == "__main__":
    for name in sorted(build(p) for p in PAGES.glob("*.html")):
        print("built", name)
