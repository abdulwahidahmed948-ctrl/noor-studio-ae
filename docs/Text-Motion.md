# Text Motion

210 presets in 24 categories. The engine creates real text layers with text
animators, range selectors, transform keyframes and native effects. The text
stays editable with the Type tool.

## Categories

| Category | Presets |
|---|---|
| Cinematic Titles | Epic Title, Slow Cinema, Teaser, Credit Line, Scope Title |
| Professional Typography | Editorial, Rule Line, Type Stack, Grid Caption, Kicker + Headline |
| 3D Text Animations | 3D Flip In, Cube Spin, Depth Stack, Swing Tense, Orbit Text |
| Kinetic Typography | Word Pop, Slam, Marquee, Beat Sync, Word Swap |
| Smooth Text Reveals | Mask Reveal, Rise Reveal, Blur In, Fade Letters, Soft Wipe |
| Modern Text Animations | Glass Type, Neon Outline, Pill Label, Minimal Fade, Split Lines |
| Typographic Transitions | Type Slide, Type Scale Cut, Type Wipe, Type Roll, Type Glitch Cut |
| Glitch Text | RGB Split Text, Tear Text, Scanline Text, Corrupt, Flicker |
| Neon Text | Neon Glow, Neon Tube, Neon Flicker, Sign Board, Pulse |
| Luxury Titles | Gold Standard, Serif Elegance, Line & Type, Monogram, Invitation |
| Social Media Titles | Hook Title, Caption Bar, Vertical Story, Subscribe, Follow |
| Animated Lower Third Titles | Name Lower Third, News Lower Third, Minimal Lower Third, Accent Lower Third, Social Handle |

## Controls

Every text preset exposes:

- text (multi-line is supported)
- font size
- text colour and accent colour
- duration
- stagger
- easing (smooth / expo / back / linear)
- direction
- tracking
- blur

Several presets add decorative elements: a hairline rule, a lower-third accent
bar or a social pill. These are shape layers behind or beside the text and
remain editable.

## How the reveal works

The engine adds a Text Animator with an opacity (and possibly position, scale,
tracking or blur) offset, then animates the range selector's **Start** property
from 0 to 100. That means:

- all characters start hidden,
- the selector sweeps through the text,
- characters become visible as the selector leaves them.

For word-based presets the selector range type is set to **Words**. Kinetic
multi-line presets create one text layer per line and offset their start times,
so each line can be retimed independently.

## Fonts

The default is Arial, which is present on Windows. Change the font in the
Character panel; the animation animators survive font changes. For Arabic text,
choose a font with Arabic glyphs (for example Tahoma or Segoe UI).

## Editing after applying

- Change the wording directly on the text layer.
- Open **Text → Animators** to adjust the range selector or offsets.
- The layer transform keyframes are normal AE keyframes.
- Effects such as Glow and Turbulent Displace are native and adjustable.

## 3D text

3D presets enable the layer's 3D switch and animate Y rotation. They do not
require a camera. Add a camera from **Tools → Add camera** for stronger
perspective.
