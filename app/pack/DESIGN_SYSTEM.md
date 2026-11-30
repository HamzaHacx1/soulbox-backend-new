# SoulBox design system

The screens in `/screens` are the visual source of truth. This file lists the parts they're built from. **Any screen that isn't drawn is built only from these parts.** If something isn't covered, ask; don't invent it.

All values are in `tokens.css`. The mock-ups are at phone size (390 × 844, iPhone 14).

## Page
- The navy gradient background on every app screen. Never beige or white.
- 22px side padding.
- Vertically balance each screen's content so the bottom third is never empty.
- Desktop: the same phone-width column, centred, with the navy background filling the rest.

## Quiz frame (every quiz screen)
- A back button (34px circle, gold chevron) on the left.
- The chapter label in the middle, in gold caps:
  - I · YOUR SHELF
  - II · WHY YOU READ
  - III · HOW YOUR MIND WORKS
  - IV · THE SNOB OLYMPICS
  - V · KEEP READING?
- The % on the right.
- A thin gold progress bar under the chapter label. It's the only progress indicator, so intros have no "Part One/Two/Three".
- The question title (h1), centred. No subtitles.

## Answer parts
- **Image card:** your image fills the card, with the title over a dark gradient at the bottom. 12px radius, gold border.
- **Text card:** a full-width dark card with a serif title, for the gate-2 "writing" screen and the snob answers.
- **Colour swatch:** your colour images, with no labels.
- **Genre door:** your existing clothbound door images, all 8 the same size.
- **Selected state:** a gold glow plus a gold tick in the top-right corner. Wait 250ms, then advance automatically.

## Story parts
- **Passage page:** the image (3:2) on top, then the passage on a dark "page" panel. Keep every paragraph break.
  - If the passage is too long for the screen, it scrolls inside the panel and the buttons stay fixed.
- **Two buttons, stacked:** gold (Keep reading) and gold outline (Put it down).

## Buttons
- **Primary:** gold pill, navy Jost 600 text, full width.
- **Secondary:** gold outline pill, gold text.
- **Tertiary:** small grey Jost text link (for example "Download cards" or "Not now").
- **"Next" panel:** a bordered panel with the gold label NEXT, a serif title and a gold arrow circle. Use it for moving on to the next section.

## Results story
- **Six progress segments** across the top.
- **SKIP** (a small outlined pill, top right) jumps straight to the share page.
- **The chapter label,** then your 4:5 Canva card (with a small save icon in its corner), then the cream italic line underneath.
- **"Tap to continue"** shows on slide 1 only. Tap right to go on, tap left to go back.
- **Reveals:** two animations, both skippable, both showing "THE SOULBOX READING QUIZ" near the top, inside the area TikTok and Instagram don't cover.
  - **House (2.5s):** four crests appear, three fade, and theirs grows into the centre in its House colour. "You belong to… HOUSE OF X", then the House line.
  - **Archetype (at least 3s):** 13 mascots appear in a ring, the others dim, and theirs grows with a gold glow. "You are… THE X", then "HOUSE OF X · N% OF READERS". Then the archetype card.

## Reports and profile
- **Section header:** gold caps label with a thin gold rule under it.
- **Stat bar:** a gold fill on a faint track. The "Friend ?" bar is a dashed empty track.
- **Tiles:** dark panels with a gold label, a serif value and a small italic sub-line.
- **Mascot circle:** a gold ring with a drop shadow.

## Generated images (drawn on the phone, never on the server)
- Master Card: 1080×1920 (`templates/mastercard`)
- Title cover: `templates/cover.html`
- Pair card: `templates/pair.html`

Each is HTML plus the reader's data, drawn to an image on the device. **Don't redesign them; feed them data.**

## Map
- One fixed image (`map/`). Every label, the compass text and the flag are live text and elements on top of the image, never baked in.
- The flag sits at the reader's country point. North–south moves with the snob score (higher means further north). East–west stays at the centre of the country for now.
