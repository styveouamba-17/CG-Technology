---
name: CG Technology
description: Studio digital à Dakar. Site vitrine sombre bleu nuit, finition de niveau Linear, vraies captures produits.
colors:
  ground: "#021a33"
  ground-deep: "#01111f"
  navy: "#03203d"
  raise: "#062947"
  raise-2: "#0a3256"
  sky: "#639cc5"
  sky-hi: "#8ec0e3"
  red: "#eb2f33"
  red-hi: "#ff4a4e"
  text: "#e8eff6"
  text-2: "#a9bccf"
  text-3: "#7f97ae"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "80px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  h2:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  h3:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: "8px"
  button: "10px"
  button-lg: "12px"
  frame: "14px"
  panel: "16px"
  phone: "34px"
spacing:
  gutter: "32px"
  gutter-phone: "20px"
  section: "160px"
  section-tablet: "120px"
  section-phone: "96px"
  head-gap: "72px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.red-hi}"
  button-quiet:
    backgroundColor: "rgba(255,255,255,0.06)"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 20px"
    height: "46px"
  panel:
    backgroundColor: "rgba(255,255,255,0.02)"
    rounded: "{rounded.panel}"
    padding: "48px"
  tag-flagship:
    backgroundColor: "rgba(235,47,51,0.18)"
    textColor: "#ffd5d6"
    rounded: "999px"
    padding: "6px 9px"
---

# Design System: CG Technology

## Overview

The category standard for a product-led studio site, executed at linear.app's level of finish. The brand's bleu nuit plays the role Linear gives to black: one deep ground for the whole page, hairlines instead of boxes, light coming from above in sky blue. The studio's real work carries the page: the live Ekolys, Madia and Lokky screens are shown as captures in precise frames, never redrawn. The founder is the second thing a visitor meets, in a large typographic statement.

Key characteristics: one dark ground everywhere; headings that finish in a muted half; red only for the WhatsApp action and real figures; sections separated by a single hairline and generous space; no metaphor, no decoration that is not a product screen or a light.

## Colors

### Primary
- **Rouge action** `#eb2f33` (hover `#ff4a4e`): the WhatsApp button, the logo dot, the real product figures (2, 9, 23). Never a ground.

### Secondary
- **Bleu ciel** `#639cc5` / `#8ec0e3`: light sources (top glows), icons, product kind lines, focus ring, text selection.

### Neutral
- **Ground** `#021a33`, **ground-deep** `#01111f` (footer), **raise** `#062947` / `#0a3256` (avatars, small raised chips).
- **Text** `#e8eff6`, **text-2** `#a9bccf` (body copy, descriptions), **text-3** `#7f97ae` (muted heading halves, small meta).
- Hairlines: white at 8 % (`--line`) and 14 % (`--line-2`).

### Named Rules
- **The red is earned.** Red appears only on the one action that matters and on numbers that are true.
- **Light, not paint.** Colour fields are radial sky-blue light at 10–30 % opacity, never flat blocks of sky.

## Typography

Plus Jakarta Sans 700 for display and headings (brand-pinned), Inter 400/500 for text.

### Hierarchy
- Display 80px / 1.02 / -0.035em (hero h1), clamps to 40px on phones.
- H2 56px / 1.05 / -0.03em; close and promise up to 60–76px.
- Statement 44px / 600 / 1.18, for the founder paragraph.
- H3 20–34px / 700 (product names 34px).
- Lead 20px, body 16px / 1.6, label 13px / 500.

### Named Rules
- **The muted half.** A display line may end in `text-3`: the first clause says what it is, the second softens it. One per heading.
- **No kickers.** Headings speak alone; no eyebrow labels above them.

## Layout

One `.wrap` of 1200px with a 32px gutter (20px on phones). Sections are `160px` top and bottom (120 tablet, 96 phone), separated by one full-width hairline. Section heads are a two-column row: heading left, one sentence right, aligned to the bottom. Lists use hairline rows (offers), hairline columns (problems), or a hairline timeline (method), never a grid of equal cards.

## Motion

Short exponential ease-outs (`--ease`), never a bounce. On load the hero enters in three beats: title, then lead and actions, then the product capture fading in. Further down, section heads, statements and list rows rise 22px into place as they enter the viewport (`.reveal`, `.reveal-list`), using CSS scroll-driven animations only: browsers without support show the content as is. Sticky heads (offers, questions) are never animated. Everything is switched off under `prefers-reduced-motion`.

## Elevation & Depth

Depth comes from light and hairlines. Product frames carry a 1px white-14 % ring plus a long soft drop shadow; the hero frame also casts sky light upward. Panels have an inset 1px hairline and a faint top-to-bottom white wash; a radial sky light follows the pointer on panels and frames.

## Shapes

Buttons 10px (12px large), frames 14px, panels 16px, phones 34px with a 7px bezel. Pills only for the small flagship tag.

## Components

### Buttons
Primary: red, 46px (54px large), inset top highlight, soft red shadow; presses to 0.97. Quiet: 6 % white with a 14 % white ring. Never a third style.

### Cards / Containers
Product panels only (Ekolys wide, Madia and Lokky side by side). Content is never placed in a card for its own sake.

### Navigation
Sticky 64px bar, ground at 80 % with blur; its hairline appears only once the page has scrolled. The link of the section in view turns to `text`. Links in `text-2`, the red "Nous écrire" button at right. Under 860px a menu button opens a full-screen sheet (focus kept inside, Escape closes it); under 640px a fixed bottom bar carries the WhatsApp action, shown only while neither the hero nor the contact button is on screen.

### Questions
A two-column row like the offers: sticky head left, hairline rows of native `details` right, one open at a time, the answer opening with a height transition where supported. Answers restate only facts from the brief; the list is mirrored in a `FAQPage` JSON-LD block.

### Contact QR
On desktop (pointer devices from 1024px), the close section adds a small hairline-ringed QR code of the WhatsApp link, navy on white for reliable scanning, so a visitor on a computer can continue on their phone.

### Product frame (signature)
A browser frame (light bar with three dots and the product URL) holding a real capture. In the hero it starts tilted back in perspective and settles flat as it scrolls into view (CSS scroll-driven animation, static tilt fallback, flat under reduced motion), with the Madia phone standing in front of its right edge. On phones the capture is cropped to its left part so it stays readable, and the Madia phone stays in front.

## Do's and Don'ts

### Do:
- Show real captures of the studio's own products, at a size where they can be read.
- Keep the WhatsApp action wording identical everywhere: « Diagnostic gratuit sur WhatsApp ».
- Use the muted half and hairlines to create hierarchy.

### Don't:
- Don't redraw product interfaces in HTML when a real capture exists.
- Don't use metaphors or costumes (tailor, ticket, ruler); this is a digital studio.
- Don't add eyebrow labels, stat strips, gradient text or grids of icon cards.
- Don't put red on large areas or sky blue as small text on white.
