"""Run python3 _encyclopedia/build.py with Pandoc 3 to rebuild the Pages homepage."""

import base64
import csv
import html
from pathlib import Path
import re
import subprocess

SOURCE = Path(__file__).resolve().parent
CHAPTERS = {
    "README": "About this guide",
    "safety": "Safety & first aid",
    "glue": "Glue & activators",
    "textures": "Texture guide",
    "kitchen": "Oobleck & kitchen slime",
    "gels": "Gums & gels",
    "soap": "Soap & soft doughs",
    "effects": "Color & effects",
    "commercial": "Toys & history",
    "science": "Slime science",
}


def chapter(stem, diagram):
    content = subprocess.check_output(
        ["pandoc", "-f", "gfm", "--wrap=none", "-t", "html5", SOURCE / f"{stem}.md"],
        text=True,
    )

    # Prefix headings so that chapters can share a heading without sharing an ID.
    def internal_link(match):
        page, anchor = match.groups()
        return f'href="#{page or stem}{"--" + anchor if anchor else ""}"'

    content = re.sub(r'href="(?:(\w+)\.md)?(?:#([\w-]+))?"', internal_link, content)
    content = content.replace('id="', f'id="{stem}--')
    content = content.replace('src="comparison.svg"', f'src="{diagram}"')
    content = content.replace("<table>", '<div class="wrap"><table>').replace(
        "</table>", "</table></div>"
    )
    content = re.sub(r"<colgroup>.*?</colgroup>", "", content, flags=re.S)
    if stem != "README":
        sections = re.findall(r'<h2 id="([^"]+)">([^<]+)</h2>', content)
        links = " ".join(f'<a href="#{key}">{text}</a>' for key, text in sections)
        content = content.replace("</p>", f'</p><p class="outline">{links}</p>', 1)
    return content


def finder():
    """Render the full table at build time so recipes also work without JavaScript."""
    symbols = (SOURCE / "slimes.svg").read_text()
    recipes = {}
    for source in sorted(SOURCE.glob("*.tsv")):
        with source.open(encoding="utf-8") as data:
            for name, aliases, ingredients, texture, anchor, icon in csv.reader(data, delimiter="\t"):
                if name in recipes or f'id="{icon}"' not in symbols or not ingredients:
                    raise ValueError(f"Invalid or duplicate recipe in {source.name}: {name}")
                recipes[name] = (aliases, ingredients, texture, anchor, icon)

    # Start with a mix of textures and bases, then list the rest alphabetically.
    featured = [
        "Classic white slime", "Butter slime", "Oobleck", "Cloud slime",
        "Fluffy slime", "Clear slime", "Bingsu slime", "Galaxy slime",
    ]
    colors = ["#68e5a1", "#ffdb75", "#bea6ff", "#a7dbff", "#ffaec6", "#80e3da", "#ffb68e", "#c7b1ff"]
    rows = []
    for i, name in enumerate(featured + sorted(recipes.keys() - set(featured))):
        aliases, ingredients, texture, anchor, icon = recipes[name]
        buttons = "".join(
            f'<button type="button" aria-pressed="false">{html.escape(item.strip())}</button>'
            for item in ingredients.split(",")
        )
        rows.append(
            f'<tr data-aliases="{html.escape(aliases)}">'
            f'<td><a href="#{anchor}"><svg class="sample" aria-hidden="true" viewBox="0 0 62 50" '
            f'fill="{colors[i % len(colors)]}"><use href="#{icon}"/></svg>'
            f'<span><span class="recipe-name">{html.escape(name)}</span>'
            f'<span class="compact-feel">{html.escape(texture)}</span></span></a></td>'
            f'<td><div class="ingredients">{buttons}</div></td>'
            f'<td class="feel">{html.escape(texture)}</td>'
            '<td class="go" aria-hidden="true"><svg viewBox="0 0 24 24">'
            '<path d="M4 12h15m-6-6 6 6-6 6"/></svg></td></tr>'
        )
    template = (SOURCE / "finder.html").read_text()
    return symbols + template.replace("RECIPE_COUNT", str(len(rows))).replace("RECIPE_ROWS", "\n".join(rows))


def build():
    diagram = "data:image/svg+xml;base64," + base64.b64encode(
        (SOURCE / "comparison.svg").read_bytes()
    ).decode("ascii")
    menu, articles = [], []
    for number, (stem, label) in enumerate(CHAPTERS.items()):
        label = html.escape(label)
        menu.append(f'<a href="#{stem}"><b>{number:02}</b>{label}</a>')
        articles.append(
            f'<article id="{stem}"><div class="vol">{number:02} / {label}</div>'
            f'{chapter(stem, diagram)}</article>'
        )
    page = (SOURCE / "reader.html").read_text()
    page = page.replace("NAVLINKS", "\n".join(menu)).replace("CHAPTERS", "\n".join(articles))
    page = page.replace("FINDER_HTML", finder())
    page = page.replace("FINDER_CSS", (SOURCE / "finder.css").read_text())
    page = page.replace("FINDER_JS", (SOURCE / "finder.js").read_text())
    ids = re.findall(r' id="([^"]+)"', page)
    missing = set(re.findall(r'href="#([^"]+)"', page)) - set(ids)
    if missing or len(ids) != len(set(ids)) or '.md"' in page:
        raise ValueError(f"Check for duplicate IDs, leftover Markdown links or missing targets {missing}")
    (SOURCE.parent / "index.html").write_text(page)


if __name__ == "__main__":
    build()
