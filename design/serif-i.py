"""Give the capital I its serifs in all three font files.

Iula gets read as Lula because a sans-serif I and l are the same stick. This redraws the
I in Truculenta and Familjen Grotesk (both SIL OFL, no reserved name) as a slab, across the
whole variable range. Run it on the subset files from Fontsource:

    python3 design/serif-i.py <folder with the original woff2 files>
"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.ttLib.tables.ttProgram import Program
from fontTools.varLib.hvar import add_HVAR
from array import array

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', 'assets', 'fonts')


def slab(side, over, stem, thick, top, wonk=0, slant=0):
    """Outline of a slab I, clockwise from the bottom left, plus its advance width."""
    l, r = side, side + 2 * over + stem
    a, b = l + over, l + over + stem
    w = wonk
    pts = [(l, w // 2), (l + w // 2, thick + w // 2), (a, thick - w // 2), (a - w // 2, top - thick + w // 2),
           (l - w // 2, top - thick), (l + w // 2, top + w // 2), (r - w // 2, top + w), (r, top - thick + w),
           (b, top - thick - w // 2), (b - w // 2, thick), (r + w // 2, thick + w // 2), (r - w // 2, 0)]
    return [(round(x + y * slant), y) for x, y in pts], l + r


def redraw(f, glyph, axis, default, others):
    pts, adv = slab(**default)
    g = Glyph()
    g.numberOfContours = 1
    g.coordinates, g.flags, g.endPtsOfContours = GlyphCoordinates(pts), array('B', [1] * len(pts)), [len(pts) - 1]
    g.program = Program()
    g.program.fromBytecode(b'')
    g.recalcBounds(f['glyf'])
    f['glyf'][glyph] = g
    f['hmtx'][glyph] = (adv, g.xMin)
    f['gvar'].variations[glyph] = []
    for tent, spec in others:
        p, a = slab(**spec)
        d = [(x - x0, y - y0) for (x, y), (x0, y0) in zip(p, pts)] + [(0, 0), (a - adv, 0), (0, 0), (0, 0)]
        f['gvar'].variations[glyph].append(TupleVariation({axis: tent}, d))


def save(f, name):
    del f['HVAR']  # rebuilt from the new outlines
    add_HVAR(f)
    f.flavor = 'woff2'
    f.save(os.path.join(OUT, name + '.woff2'))


def twin(f):
    """Truculenta swaps in a second drawing of a letter when it sits near another one."""
    for lookup in f['GSUB'].table.LookupList.Lookup:
        for t in lookup.SubTable:
            m = getattr(getattr(t, 'ExtSubTable', t), 'mapping', {})
            if 'I' in m:
                return m['I']


f = TTFont(os.path.join(SRC, 'truculenta.woff2'))
for glyph, wonk in (('I', 8), (twin(f), -8)):
    redraw(f, glyph, 'wdth', dict(side=20, over=62, stem=152, thick=140, top=702, wonk=wonk),
           [((-1, -1, 0), dict(side=17, over=44, stem=112, thick=138, top=702, wonk=wonk)),
            ((0, 1, 1), dict(side=22, over=84, stem=192, thick=142, top=702, wonk=wonk))])
save(f, 'truculenta')

for name, slant in (('familjen-grotesk', 0), ('familjen-grotesk-italic', 1 / 6)):
    f = TTFont(os.path.join(SRC, name + '.woff2'))
    redraw(f, 'I', 'wght', dict(side=52, over=92, stem=112, thick=94, top=780, slant=slant),
           [((0, 1, 1), dict(side=42, over=84, stem=168, thick=140, top=780, slant=slant))])
    save(f, name)
