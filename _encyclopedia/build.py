"""Run python3 _encyclopedia/build.py with Pandoc 3 to rebuild the Pages homepage."""

import base64
import html
from pathlib import Path
import re
import subprocess

SOURCE = Path(__file__).resolve().parent
CHAPTERS = {
    "README": "Start here",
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
    ids = re.findall(r' id="([^"]+)"', page)
    missing = set(re.findall(r'href="#([^"]+)"', page)) - set(ids)
    if missing or len(ids) != len(set(ids)) or '.md"' in page:
        raise ValueError(f"Check for duplicate IDs, leftover Markdown links or missing targets {missing}")
    (SOURCE.parent / "index.html").write_text(page)


if __name__ == "__main__":
    build()
