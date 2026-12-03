"""Draw the pixel-art avatar (public/avatar.svg) from a 32x32 character map."""
from pathlib import Path

L = 'KKKKKKKKKKKKKK'
ROWS = [
    "................................",
    "................................",
    "...........HHHHHHHHH............",
    ".........HHHHHHHHHHHHH..........",
    "........HHHHHhhhHHHHHHH.........",
    "........HHHHHHHHHHHHHHH.........",
    "........HHSSSHHHHHHHHHH.........",
    "........HSSSSSSSSSSSSHH.........",
    "........HSSSSSSSSSSSSSH.........",
    "........SSBBBSSSSBBBSSS.........",
    ".......sSSSSSSSSSSSSSSSs........",
    ".......sSSEESSSSSSEESSSs........",
    ".......sSSSSSSSSSSSSSSSs........",
    "........SSSSSSSsSSSSSSS.........",
    "........SSSSSSSSSSSSSSS.........",
    "........sSSSSSMMMMSSSSs.........",
    ".........sSSSSSSSSSSSs..........",
    "..........ssSSSSSSSss...........",
    "............sNNNNNNs............",
    "..........KKWWWNNWWWKK..........",
    "......KKKKKKWWWTTWWWKKKKKK......",
    "....KKKKKKKKkWWTTWWkKKKKKKKK....",
    "...KKKKKKKKKKkWTtWkKKKKKKKKKK...",
    "..KKKKKKKKKKKkWTTWkKKKKKKKKKKK..",
    "..KKKKKKKKKKKKktTkKKKKKKKKKKKK..",
    "." + L + "TT" + L + ".",
    "." + L + "Tt" + "KKKKKKPPPKKKKK" + ".",
    "." + L + "tT" + L + ".",
    "." + L + "TT" + L + ".",
    "K" * 15 + "kk" + "K" * 15,
    "K" * 32,
    "K" * 32,
]

COLORS = {
    'H': '#1b1b1b', 'h': '#3a3a3a',            # hair
    'S': '#f0c8a2', 's': '#d8a67e', 'N': '#d8a67e',  # skin
    'B': '#1b1b1b', 'E': '#1b1b1b', 'M': '#b8614a',  # brows, eyes, mouth
    'W': '#f2f2f2', 'P': '#ffffff',            # shirt, pocket square
    'K': '#161616', 'k': '#2c2c2c',            # suit, lapel edge
    'T': '#2f8f4e', 't': '#d9eadc',            # tie and its stripe
}
BG = '#0b1a0b'

assert len(ROWS) == 32 and all(len(r) == 32 for r in ROWS), [len(r) for r in ROWS]

rects = [f'<rect width="32" height="32" fill="{BG}"/>']
for y, row in enumerate(ROWS):
    x = 0
    while x < 32:
        ch = row[x]
        run = 1
        while x + run < 32 and row[x + run] == ch:
            run += 1
        if ch != '.':
            rects.append(f'<rect x="{x}" y="{y}" width="{run}" height="1" fill="{COLORS[ch]}"/>')
        x += run

svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges" '
    'role="img" aria-label="Pixel-art portrait of Wenyang (Maxwell) Qiu">'
    + ''.join(rects) + '</svg>\n'
)
out = Path(__file__).resolve().parent.parent / 'public' / 'avatar.svg'
out.write_text(svg)
print(out, len(rects), 'rects')
