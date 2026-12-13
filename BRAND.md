# funlabs — brand

**Idea.** funlabs is a small lab for building databases, consensus and storage from first principles. The mark is an "f" stacked from separate blocks, like pages on disk or entries in a log. One block is orange: the next write, not yet committed.

## Mark: Block f

Five blocks on a 50 × 64 grid. The orange block sits at the end of the crossbar.

```
top bar     x14 y0  w36 h14
upper stem  x14 y19 w18 h9
crossbar    x0  y33 w33 h13
new block   x38 y33 w12 h13   (orange)
lower stem  x14 y51 w18 h13
```

- `public/brand/mark.svg` is ink on light grounds. `public/brand/mark-light.svg` is for dark grounds.
- `public/brand/icon.svg` and `public/favicon.svg` are the app icon: the light mark on an ink tile with 22% corner radius. It works on both light and dark tabs.
- Keep the 5-unit gaps between blocks. Never outline the mark, rotate it, or move the orange block in running use.
- The orange block can drop to the mark's own colour when only one colour is available.

## Lockup

The mark beside "funlabs" set in Space Grotesk 700, tracking −0.055em, with the mark about 1.4× the cap height and a gap of a third of its height. ".systems" is optional and set in JetBrains Mono.

## Colour

| Token          | Light      | Dark       | Use                                                       |
|----------------|------------|------------|-----------------------------------------------------------|
| `--paper`      | `#f4f0e8`  | `#111216`  | Ground                                                    |
| `--ink`        | `#111216`  | `#ede8dd`  | Text, figure outlines, primary rules, the mark            |
| `--block`      | `#e8683f`  | `#e8683f`  | The orange block, the Raft leader, appended log entries   |
| `--accent`     | `#c2481a`  | `#e8683f`  | Orange as text: links on hover, numerals, labels (passes 4.5:1) |
| `--vermilion`  | `#c41f12`  | `#ff5a4a`  | Failure and alarm only. (Hamilton's own red is `#ec3013`.) |
| `--graphite`   | ink @ 58%  | ink @ 56%  | Secondary text, construction lines                        |
| `--hair`       | ink @ 14%  | ink @ 13%  | Hairline rules, faint construction                        |

Orange is the next write: use it for one thing at a time, never as a large fill.

## Light and dark mode

The site follows the system setting until the visitor presses the toggle in the masthead. The choice is stored in `localStorage` under `theme` and applied by an inline script in `<head>` before the stylesheet paints, so there is no flash. `public/theme.js` handles the toggle and keeps `theme-color` in step.

Dark tokens live in two places in `styles.css`: `:root[data-theme="dark"]` and the `prefers-color-scheme: dark` block (scoped to `:root:not([data-theme="light"])`). Keep them identical.

## Type

- **Space Grotesk** for the wordmark, headings and work titles. Weight 600–700, tight tracking (−0.03 to −0.055em).
- **Inter** for body text, 17–18 px at 1.55 leading.
- **JetBrains Mono** (shared with hamilton_db) for annotations, metadata, figure numbers, nav and code. Keep it at 11–13 px. Set small labels in uppercase with 0.12–0.14em tracking.

## Page grammar

- **Masthead**: a mono line, closed by a double rule (ink line, then a hairline 5 px below).
- **Numbering**: `§ 2` for sections, `No. 01` for works, `Fig. 1` / `Pl. I` for figures, lower-case roman numerals for lists.
- **Figures** show their working: construction lines in `--hair`, the object in `--ink`, the live part in `--block`.
- **Motion** is either drawing (stroke reveal) or state change. Nothing loops for its own sake. Respect `prefers-reduced-motion`.

## Voice

Plain, first-principles, a little wry. "Nothing here is for sale. Everything here is for understanding." Avoid marketing verbs.

## Applying it to the blog

Copy the `:root` block, both dark-mode blocks and the `.masthead` and `.theme-toggle` rules from `public/styles.css`, the inline theme script from `<head>`, and `public/theme.js`. Then:

- Load the fonts with the same Google Fonts URL.
- Set post titles in Space Grotesk 600 and dates and tags in mono `--graphite`.
- Underline links in `--accent` on hover.
- Number figures as `Fig. n`.
- Use `<hr>` as a hairline.
- Code blocks: JetBrains Mono, with `--wash` as the background.
