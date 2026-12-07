# funlabs — brand

**Idea.** funlabs is a lab notebook kept the way Renaissance engineers kept theirs: every project is a *study*, every figure is a *plate*, and the drawings show their construction lines. The page reads like a folio, with rules, numbered figures and marginalia. The subject is modern (databases, consensus, storage), and the presentation is a Renaissance codex.

**Thesis in one word.** *fun*labs: the italic is the play, the roman is the rigour. Wherever the name is set, "fun" is italic and "labs" is upright.

## Mark

A square and a circle that share a base line, with the circle's centre raised above the square's, as in the Vitruvian figure. A lapis dot sits at the centre.

- `public/brand/mark.svg` is ink on paper. `public/brand/mark-light.svg` is for dark grounds.
- `public/favicon.svg` switches automatically with the colour scheme.
- The geometry is fixed. Square: side *s*. Circle: radius 0.607 *s*, bottom tangent to the square's base. Dot: radius 0.08 *s*.
- Use stroke 3/64 of the mark's box at small sizes and 2.4/64 at 32 px and up. Never fill the square or circle.

## Colour

Two pigments, both historically expensive, on paper and ink.

| Token          | Light      | Dark       | Use                                                     |
|----------------|------------|------------|---------------------------------------------------------|
| `--paper`      | `#f2f0ea`  | `#111216`  | Ground                                                  |
| `--ink`        | `#17161c`  | `#ebe7de`  | Text, figure outlines, primary rules                    |
| `--lapis`      | `#2338c4`  | `#8e9dff`  | The one accent: links on hover, numerals, leader, the dot |
| `--vermilion`  | `#e3361b`  | `#ff6b4f`  | Failure and alarm only. (Hamilton's own red is `#ec3013`.) |
| `--graphite`   | ink @ 42%  | ink @ 38%  | Secondary text, construction lines                      |
| `--hair`       | ink @ 16%  | ink @ 14%  | Hairline rules, faint construction                      |

Lapis should never cover large areas. It is a pen colour, not a fill.

## Type

- **EB Garamond** (Google Fonts) for display and body, with old-style figures (`onum`). Garamond was cut in Paris in the 1530s, during Michelangelo's lifetime.
  - Wordmark: weight 450, tight tracking (−0.035em), with "fun" in italic 500.
  - Headings: italic, weight 450.
  - Body: 18–21 px at 1.5 leading.
- **JetBrains Mono** (shared with hamilton_db) for annotations, metadata, figure numbers, nav and code. Keep it at 11–13 px. Set small labels in uppercase with 0.12–0.14em tracking.

## Page grammar

- **Masthead**: a mono line, closed by a double rule (ink line, then a hairline 5 px below), like a printed folio.
- **Numbering**: `§ 2` for sections, `No. 01` for works, `Fig. 1` / `Pl. I` for figures, lower-case roman numerals for lists.
- **Figures** show their working: construction lines in `--hair`, the object in `--ink`, the live part in `--lapis`.
- **Motion** is either drawing (stroke reveal) or state change. Nothing loops for its own sake. Respect `prefers-reduced-motion`.
- **Grain**: a fractal-noise overlay at about 0.3 opacity (multiply) in light mode, about 0.09 (screen) in dark.

## Voice

Plain, first-principles, a little wry. "Nothing here is for sale. Everything here is for understanding." Avoid marketing verbs.

## Applying it to the blog

Copy the `:root` block, the dark-mode block, the `body::before` grain rule and the `.masthead` rules from `public/styles.css`. Then:

- Load the fonts with the same Google Fonts URL.
- Set post titles in EB Garamond italic and dates and tags in mono `--graphite`.
- Underline links in `--lapis` on hover.
- Number figures as `Fig. n`.
- Use `<hr>` as a hairline.
- Code blocks: JetBrains Mono, with `--wash` as the background.
