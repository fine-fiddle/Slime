"""Run python3 _encyclopedia/build.py with Pandoc 3 to rebuild GitHub Pages."""

import csv
from dataclasses import dataclass
from html import escape, unescape
from itertools import cycle
import json
from pathlib import Path
import posixpath
import re
from string import Template
import subprocess

SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parent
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
FEATURED = [
    "Classic white slime", "Butter slime", "Oobleck", "Cloud slime",
    "Fluffy slime", "Clear slime", "Bingsu slime", "Galaxy slime",
    "Salt dough",
]
COLORS = ["#68e5a1", "#ffdb75", "#bea6ff", "#a7dbff", "#ffaec6", "#80e3da", "#ffb68e", "#c7b1ff"]
READER = Template((SOURCE / "reader.html").read_text())
CARD = Template((SOURCE / "recipe.html").read_text())
SYMBOLS = (SOURCE / "slimes.svg").read_text()

# Keep historical and specialist methods out of the table of home recipes.
# Each has its own page, with a short introduction in the parent chapter.
PROFILES = {
    "glue--liquid-starch": "How a borate-containing laundry product appeared in early slime tutorials.",
    "glue--polyvinyl-alcohol-lab-slime": "A classroom gel made from two measured stock solutions.",
    "glue--soluble-film-slime": "A classroom variation that starts with a sheet of water-soluble polymer.",
    "gels--self-siphoning-gel": "A stream of long-chain polymer solution can pull itself up over a beaker rim.",
    "effects--magnetic-slime": "Iron particles carry a slow-moving gel toward a magnet.",
    "commercial--silly-putty": "How wartime research into synthetic rubber led to bouncing putty in a plastic egg.",
    "commercial--special-effect-putties": "Transparent, heat-sensitive, glowing and magnetic putties.",
    "commercial--mattel-slime": "The role of guar gum in the green slime sold in a miniature trash can.",
    "commercial--licensed-toy-slimes": "How toy designers used the ability of slime to cling and drip.",
    "commercial--television-slime": "From green pudding splatters to British gunge tanks.",
    "commercial--gak-and-floam": "A comparison of noisy gels and moldable masses of tiny foam beads.",
    "commercial--ooz-ball": "A bouncing ball that quickly turned into a puddle.",
    "commercial--instant-glop": "The chemistry behind glowing slush made from powder and water.",
    "commercial--kinetic-sand": "How a thin coating of silicone changes the way grains move.",
    "commercial--factory-made-wet-slime": "What happens between mixing the polymer and sealing the tubs.",
}
PUTTY_SECTIONS = {"from-wartime-research-to-a-plastic-egg", "how-the-bouncing-gum-was-made"}


def profile_path(stem, key):
    if f"{stem}--{key}" in PROFILES:
        return f"guide/{key}.html"
    if stem == "commercial" and key in PUTTY_SECTIONS:
        return f"guide/silly-putty.html#{key}"
    return None


def markdown(source, headings=True):
    return subprocess.check_output(
        ["pandoc", "-f", "gfm" if headings else "gfm-gfm_auto_identifiers", "--wrap=none", "-t", "html5"],
        input=source, text=True,
    )


def plain(content):
    return " ".join(unescape(re.sub(r"<[^>]+>", " ", content)).split())


def slug(text):
    return re.sub("[^a-z0-9]+", "-", text.lower()).strip("-")


def guide(stem):
    return f'guide/{"about" if stem == "README" else stem}.html'


@dataclass
class Recipe:
    name: str
    aliases: str
    ingredients: str
    texture: str
    anchor: str
    icon: str
    color: str = ""

    @property
    def path(self):
        return f"recipes/{slug(self.name)}.html"

    @property
    def chapter(self):
        return self.anchor.split("--")[0]

    @property
    def illustration(self):
        return (f'<svg class="sample" aria-hidden="true" viewBox="0 0 62 50" '
                f'fill="{self.color}"><use href="#{self.icon}"/></svg>')


def catalog():
    data = {}
    for source in sorted(SOURCE.glob("*.tsv")):
        with source.open(encoding="utf-8") as stream:
            for fields in csv.reader(stream, delimiter="\t"):
                recipe = Recipe(*fields)
                if recipe.name in data or f'id="{recipe.icon}"' not in SYMBOLS or not recipe.ingredients:
                    raise ValueError(f"Invalid or duplicate recipe in {source.name}: {recipe.name}")
                data[recipe.name] = recipe
    names = FEATURED + sorted(data.keys() - set(FEATURED))
    recipes = [data[name] for name in names]
    palette = cycle(COLORS)
    for recipe in recipes:
        recipe.color = recipe.color or next(palette)
        if not re.fullmatch(r"#[0-9a-fA-F]{6}", recipe.color):
            raise ValueError(f"Invalid color for {recipe.name}")
    if len({r.path for r in recipes}) != len(recipes):
        raise ValueError("Recipe URLs must be unique")
    return recipes


def layout(content, title, current=None):
    home = current == "finder"
    root = "" if home else "../"
    menu = []
    for number, (stem, label) in enumerate(CHAPTERS.items()):
        active = ' aria-current="page"' if current == stem else ""
        menu.append(f'<a href="{root}{guide(stem)}"{active}><b>{number:02}</b>{escape(label)}</a>')
    extra = ""
    if home:
        extra = ('<link rel="stylesheet" href="assets/finder.css">\n'
                 '<script defer src="assets/finder.js"></script>')
    else:
        content = re.sub(r"<table>.*?</table>", guide_table, content, flags=re.S)
    page = READER.substitute(
        title=escape(title), root=root, menu="\n".join(menu), extra=extra, content=content
    )
    if home:
        page = page.replace('id="finder-link"', 'id="finder-link" aria-current="page"')
    return page


def finder(recipes):
    rows = []
    for recipe in recipes:
        buttons = "".join(
            f'<button type="button" aria-pressed="false">{escape(item.strip())}</button>'
            for item in recipe.ingredients.split(",")
        )
        rows.append(
            f'<tr data-aliases="{escape(recipe.aliases)}">'
            f'<td><a href="{recipe.path}">{recipe.illustration}'
            f'<span><span class="recipe-name">{escape(recipe.name)}</span>'
            f'<span class="compact-feel">{escape(recipe.texture)}</span></span></a></td>'
            f'<td><div class="ingredients">{buttons}</div></td>'
            f'<td class="feel">{escape(recipe.texture)}</td>'
            '<td class="go" aria-hidden="true"><svg viewBox="0 0 24 24">'
            '<path d="M4 12h15m-6-6 6 6-6 6"/></svg></td></tr>'
        )
    template = (SOURCE / "finder.html").read_text()
    return SYMBOLS + template.replace("RECIPE_COUNT", str(len(rows))).replace("RECIPE_ROWS", "\n".join(rows))


def instructions(recipes):
    """Parse the Markdown collections once, with one H2 per finder row."""
    entries = {}
    for source in sorted((SOURCE / "steps").glob("*.md")):
        sections = re.split(r"^## (.+)$", source.read_text(), flags=re.M)
        for name, content in zip(sections[1::2], sections[2::2]):
            if name in entries:
                raise ValueError(f"Duplicate instructions for {name}")
            entries[name] = content.strip()
    diff = entries.keys() ^ {r.name for r in recipes}
    if diff:
        raise ValueError(f"Finder and recipe names do not agree: {diff}")
    rendered = markdown("\n\n---\n\n".join(entries.values()), headings=False)
    parts = re.split(r"<hr ?/?>", rendered)
    if len(entries) != len(parts):
        raise ValueError("Unexpected rule inside a recipe")
    return dict(zip(entries, parts))


def recipe_links(recipes):
    links = "".join(f'<a href="../{r.path}">{escape(r.name)}</a>' for r in recipes)
    return f'<div class="recipe-links">{links}</div>'


def card(recipe, content, recipes):
    # These are the top-level blocks in the recipe Markdown, in reading order.
    fields = re.fullmatch(
        r"\s*(<p>.*?</p>)\s*<blockquote>\s*<p>(.*?)</p>\s*</blockquote>\s*"
        r"<h3>Ingredients</h3>\s*(<ul>.*?</ul>)\s*"
        r"<h3>Method</h3>\s*(<ol[^>]*>.*?</ol>)\s*(<p>.*?</p>)\s*(<p>.*?</p>)\s*",
        content, re.S,
    )
    if not fields:
        raise ValueError(f"Check the Markdown blocks for {recipe.name}")
    intro, warning, ingredients, steps, tip, sources = fields.groups()
    if 'href="http' not in sources:
        raise ValueError(f"No published source for {recipe.name}")

    handling = "Keep slime out of mouths and drains. Wash hands before and after play."
    safety = ""
    if recipe.anchor == "kitchen--salt-dough-and-play-dough":
        safety = "#salt-dough-safety"
        handling = ("Supervise play. Keep dough and dried pieces away from pets. "
                    "Discard scraps and leftover dough after play. Wash hands, tools and surfaces.")
    elif recipe.chapter in ("glue", "effects", "textures") and recipe.name not in (
        "Fizzing oobleck", "Fluorescent oobleck", "Cornstarch glue dough", "Glycerin glue dough"
    ):
        handling = "For adults. Use goggles and protective gloves with borate slime. " + handling
    else:
        handling = "Discard after one session. " + handling

    def similarity(other):
        return (other.anchor == recipe.anchor, other.chapter == recipe.chapter,
                len(set(other.ingredients.split(", ")) & set(recipe.ingredients.split(", "))))

    others = sorted((r for r in recipes if r != recipe), key=similarity, reverse=True)
    topic = "../" + guide(recipe.chapter) + "#" + recipe.anchor.split("--")[1]
    return SYMBOLS + CARD.substitute(
        name=escape(recipe.name), topic=topic, category=escape(CHAPTERS[recipe.chapter]),
        icon=recipe.illustration, intro=intro, warning=warning, safety=safety, ingredients=ingredients,
        steps=steps, tip=tip, sources=sources, handling=handling, related=recipe_links(others[:3])
    )


def guide_table(match):
    """Repeat comparison headings next to their values when a row stacks on phones."""
    table = match.group()
    headers = re.findall(r"<th>(.*?)</th>", table, re.S)
    if len(headers) > 2:
        def label_row(row):
            cells = re.findall(r"<td>(.*?)</td>", row[2], re.S)
            if len(cells) != len(headers):
                raise ValueError(f"Check the table row under {headers}")
            items = [
                f'<td role="cell"><span class="column-label" aria-hidden="true">{escape(plain(label))}</span>'
                f'<span>{value}</span></td>'
                for label, value in zip(headers, cells)
            ]
            return row[1] + "\n" + "\n".join(items) + "\n</tr>"

        table = re.sub(r"(<tr[^>]*>)\s*(<td>.*?)</tr>", label_row, table, flags=re.S)
        # Retain native table semantics on engines that drop them for display: grid/block.
        table = table.replace("<table>", '<table class="comparison" role="table">')
        table = table.replace("<thead>", '<thead role="rowgroup">').replace("<tbody>", '<tbody role="rowgroup">')
        table = table.replace("<tr ", '<tr role="row" ').replace("<th>", '<th role="columnheader" scope="col">')
    return f'<div class="wrap">{table}</div>'


def chapter(stem, by_topic, records, pages):
    content = markdown((SOURCE / f"{stem}.md").read_text())
    content = content.replace('src="comparison.svg"', 'src="../assets/comparison.svg"')
    content = re.sub(r"<colgroup>.*?</colgroup>", "", content, flags=re.S)

    def internal_link(match):
        page, anchor, label = match.groups()
        section = page or stem
        entries = by_topic.get(f"{section}--{anchor}", [])
        text = slug(plain(label))
        profile = profile_path(section, anchor)
        if profile:
            return f'<a href="../{profile}">{label}</a>'
        target = None
        # Direct mentions can disambiguate a section shared by several recipes.
        for entry in entries:
            names = [entry.name, *entry.aliases.split(", ")]
            if any(text in (slug(n), slug(n).removesuffix("-slime")) for n in names):
                target = "../" + entry.path
                break
        if not target:
            target = ("../" + guide(section) if page else "") + (f"#{anchor}" if anchor else "")
        return f'<a href="{target}">{label}</a>'

    content = re.sub(r'<a href="(?:(\w+)\.md)?(?:#([\w-]+))?">(.*?)</a>', internal_link, content)
    sections = re.split(r'(<h[123] id="[^"]+">.*?</h[123]>)', content)
    outline = []
    profiles = {}
    for i in range(1, len(sections), 2):
        heading = sections[i]
        key = re.search('id="([^"]+)"', heading)[1]
        title = plain(heading)
        topic = f"{stem}--{key}"
        profile = profile_path(stem, key)
        records.append(dict(title=title, chapter=CHAPTERS[stem], body=plain(sections[i+1]),
                            path=profile or f"{guide(stem)}#{key}", legacy=topic))
        if profile:
            path, _, subhead = profile.partition("#")
            if subhead:
                profiles[path][1] += heading.replace("h3", "h2") + sections[i+1]
                sections[i] = sections[i+1] = ""
                continue
            back = f'<a class="vol" href="../{guide(stem)}#{key}">← {escape(CHAPTERS[stem])}</a>'
            note = ("Historical reference. Published accounts may differ from current formulas. "
                    "Leave industrial processes to specialists." if stem == "commercial" else
                    "Reference only. These methods require special handling or equipment.")
            warning = f'<blockquote>{note} <a href="safety.html">Safety guide</a></blockquote>'
            profiles[path] = [title, back + f"<h1>{escape(title)}</h1>" + warning + sections[i+1]]
            level = heading[1:3]
            sections[i] = f'<{level} id="{key}"><a href="../{path}">{escape(title)} →</a></{level}>'
            sections[i+1] = f'<p>{escape(PROFILES[topic])}</p>'
        if heading.startswith("<h2"):
            dest = "../" + profile if profile else "#" + key
            outline.append(f'<a href="{dest}">{escape(title)}</a>')
        if topic in by_topic:
            sections[i] += recipe_links(by_topic[topic])
    for path, (title, body) in profiles.items():
        pages[path] = layout(f'<article>{body}</article>', f"{title} | Slime encyclopedia")
    content = "".join(sections)
    if stem != "README":
        content = content.replace("</p>", '</p><p class="outline">' + " ".join(outline) + "</p>", 1)
    return f'<article id="{stem}">{content}</article>'


def validate(pages):
    """Verify every local link, including links between recipe pages and chapter sections."""
    ids = {}
    for path, body in pages.items():
        keys = re.findall(r' id="([^"]+)"', body)
        if len(keys) != len(set(keys)) or body.count("<h1") != 1:
            raise ValueError(f"Check duplicate IDs or page title in {path}")
        ids[path] = set(keys)
    for path, body in pages.items():
        for url in re.findall(r'(?:href|src)="([^"]*)"', body):
            if url.startswith(("https://", "http://", "data:")):
                continue
            dest, _, fragment = url.partition("#")
            dest = posixpath.normpath(posixpath.join(posixpath.dirname(path), dest)) if dest else path
            if dest == "original.html" or (dest.startswith("assets/") and (ROOT / dest).is_file()):
                continue
            if dest not in pages or (fragment and fragment not in ids[dest]):
                raise ValueError(f"Broken link from {path} to {url}")


def build():
    recipes = catalog()
    entries = instructions(recipes)
    pages = {"index.html": layout(finder(recipes), "The slime encyclopedia", "finder")}
    records, by_topic = [], {}
    for recipe in recipes:
        by_topic.setdefault(recipe.anchor, []).append(recipe)
        body = card(recipe, entries[recipe.name], recipes)
        pages[recipe.path] = layout(body, f"{recipe.name} recipe | Slime encyclopedia")
        records.append(dict(title=recipe.name, chapter="Recipe", aliases=recipe.aliases,
                            body=recipe.ingredients + " " + recipe.texture, path=recipe.path))
    for stem, label in CHAPTERS.items():
        pages[guide(stem)] = layout(chapter(stem, by_topic, records, pages), f"{label} | Slime encyclopedia", stem)
    index_links = pages[guide("README")].split('id="slime-name-index"', 1)[1]
    for recipe in recipes:
        if f'href="../{recipe.path}"' not in index_links:
            raise ValueError(f"Missing A–Z entry for {recipe.name}")
    if len(pages) != 1 + len(recipes) + len(CHAPTERS) + len(PROFILES):
        raise ValueError("Check that all specialist entries have distinct pages")
    redirects = dict((stem, guide(stem)) for stem in CHAPTERS)
    for record in records:
        if "legacy" in record:
            key = record["legacy"]
            options = by_topic.get(key, [])
            redirects[key] = options[0].path if len(options) == 1 else record["path"]
    index = "const records = " + json.dumps(records, ensure_ascii=False, indent=2)
    index += "\nconst bookmarks = " + json.dumps(redirects, indent=2) + "\n"
    (ROOT / "assets/search-index.js").write_text(index)
    (ROOT / "assets/comparison.svg").write_bytes((SOURCE / "comparison.svg").read_bytes())
    validate(pages)
    for path, body in pages.items():
        (ROOT / path).parent.mkdir(exist_ok=True)
        (ROOT / path).write_text(body)
    print(f"Generated {len(recipes)} recipes, {len(PROFILES)} specialist entries, {len(CHAPTERS)} chapters and the finder.")


if __name__ == "__main__":
    build()
