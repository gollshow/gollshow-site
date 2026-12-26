# Design — round 4

The owner reads as an artist who directs sensory media art. The pigment flow on the home screen is the one bold thing; everything else stays quiet so the paintings carry the colour.

## Rules

- **Home**: the first screen is the pigment motion only, no artwork. Below it, one compact list of rooms with the latest film beside it.
- **Ground**: black `#0C0C0D` (ink `#ECE9E2`, secondary `#ACA79E`) by default; white paper `#F2F0EB` (ink `#1E1D1B`) only with `?bg=white`. Colour lives only in the pigment and in the works.
- **Type**: wordmark in `--f-mark` (Instrument Serif for now, one variable); menu Instrument Sans 500 14px; titles in Instrument Serif with Gowun Batang for Korean; running Korean text in IBM Plex Sans KR.
- **Sheet**: every page shares one frame. A low strip of pigment (192 px, 152 on phones) holds the menu, the page's name and, on the same line, its other-language name and count; content sits on one width (`--max`) with one gutter, and the menu shares its edges. Three columns for films. Headings inside a page are all one size (`.section-title`). Text and captions start at the left edge.
- **Works**: calm ground behind the art, no moving shader. A folding screen of the ten latest works across the full width, about 40% of the screen tall, one panel open at its own proportions, its caption and controls on one line; then a tidy index on one baseline. Page titles never overlap the banner or the text under them. No cards, borders, shadows or hover zoom (pointing at a work quietens the others). Captions only when there is a title.
- **Film** leads the menu, as a grid that can keep growing: the newest film large (two columns, two rows) with its logline and laurels, every other film a 16:9 tile of the same size. Format words appear above the grid once there are more than six films. A film's page shows the trailer, title, facts and laurels together on the first screen, and ends with the other films as tiles.
- **Viewer**: same ground, ink-bleed reveal (~700 ms noise mask; plain fade with reduced motion), only the filled caption fields, never more than 1.5× an image's natural size.
- **Motion**: one vocabulary, focus. The gathering-ink motion belongs to the home page only, where a click also lets a drop fall. Everything else comes into focus, soft to sharp: room names, page names, film screens, works, the viewer, page changes. Pointing at one thing keeps it sharp and lets its neighbours soften. No particles, nothing bouncy. Reduced motion turns all of it off.
- **Avoid**: cards with shadows, all-caps eyebrow labels, numbered 01/02 markers, "→" on links, cream + terracotta.
- **Access**: 360 px wide and up with 16 px gutters, visible keyboard focus, alt text from titles ("Untitled, painting" otherwise), reduced motion respected.
