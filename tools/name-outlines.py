"""Traces the letters of his name, for the writing animation at the top of the page.

Run it again if the name, the font, or the weight or letter spacing of the h1 changes:

    pip install fonttools brotli uharfbuzz skia-pathops
    python tools/name-outlines.py
"""

import io
import json
import re
from pathlib import Path

import pathops
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).parent.parent
FONTS = ROOT / "node_modules/@fontsource-variable"
WEIGHT = 700

# Language: font file, and the letter spacing of the h1 in em.
LANGUAGES = {
    "en": ("noto-serif/files/noto-serif-latin-wght-normal.woff2", -0.025),
    "bn": ("noto-serif-bengali/files/noto-serif-bengali-bengali-wght-normal.woff2", 0),
}


def trace(lang: str, file: str, spacing: float) -> dict:
    name = re.search(r"\bname: '([^']+)'", (ROOT / f"src/i18n/{lang}.ts").read_text("utf-8")).group(1)
    font = instantiateVariableFont(TTFont(FONTS / file), {"wght": WEIGHT})
    font.flavor = None
    data = io.BytesIO()
    font.save(data)
    shaper = hb.Font(hb.Face(data.getvalue()))
    glyphs, order = font.getGlyphSet(), font.getGlyphOrder()
    scale = 1000 / font["head"].unitsPerEm
    # Browsers turn ligatures off when letters are spaced.
    features = {"liga": False, "clig": False} if spacing else {}

    words = []
    for word in name.split(" "):
        buffer = hb.Buffer()
        buffer.add_str(word)
        buffer.guess_segment_properties()
        hb.shape(shaper, buffer, features)
        letters: dict[int, pathops.Path] = {}
        x = 0.0
        for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
            assert info.codepoint, f"{word}: a letter is missing from {file}"
            path = letters.setdefault(info.cluster, pathops.Path())
            place = (scale, 0, 0, -scale, (x + position.x_offset) * scale, -position.y_offset * scale)
            glyphs[order[info.codepoint]].draw(TransformPen(path.getPen(glyphSet=glyphs), place))
            x += position.x_advance + spacing / scale * 1000
        outlines = []
        for path in letters.values():
            path.simplify()
            pen = SVGPathPen(None, ntos=lambda value: f"{value:.0f}")
            path.draw(pen)
            outlines.append(pen.getCommands())
        words.append({"text": word, "letters": outlines})
    return {"name": name, "words": words}


result = {lang: trace(lang, *settings) for lang, settings in LANGUAGES.items()}
target = ROOT / "src/data/name-outlines.json"
target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", "utf-8")
print(target.stat().st_size, "bytes,", {k: [len(w["letters"]) for w in v["words"]] for k, v in result.items()})
