# Design: My Sri Lanka Cafe Diary

Feel: a personal scrapbook of cafes I love. Warm, playful, handmade. Phone first, then laptop.

## Reference
https://nekoandkopi.vercel.app/ (designed by Ammar Shaffy)
Take the mood only. Do not copy its logo, name, photos, drawings, text or exact layout.

## Colours
| Name | Code | Use |
|---|---|---|
| Paper | #F6ECDF | Page background |
| Espresso | #2A1813 | Text, main buttons, dark section |
| Coffee | #80513A | Secondary text, outlines |
| Brick | #A8352A | Handwritten accents, stars |
| Blush | #F2DCD3 | Alternate section background |
| Biscuit | #D8B28F | Tape, stamps |
| Sage | #A9C3B0 | Second tape colour, tags |

Main button: Paper text on Espresso. Brick text only on Paper or Blush.

## Fonts (Google Fonts)
- Headings: Fraunces
- Handwritten captions and notes: Caveat (short lines only)
- Small labels: Special Elite (typewriter, never for long text)
- Body: Inter, at least 16px

## Signature pieces
- Polaroid photos with a handwritten caption, slightly tilted (1 to 4 degrees)
- Strips of washi tape holding photos
- Sticky notes for opening hours and reviews
- Big serif headings mixed with one handwritten word
- Sections alternate: paper, blush, espresso
- A few doodles of my own, drawn on paper and scanned

## Screens
1. Home: handwritten hello, big heading, mood stickers, one polaroid cafe card, skip and save buttons
2. Map: cafe pins in Espresso, tapping a pin opens a small polaroid
3. Passport: scrapbook page with stamps, dates and my notes
4. Cafe details: photo pile, sticky note for hours and price, study score, reviews, review form

Phone navigation: bottom bar with Home, Map, Passport (icon and word).

## Make it feel human, not AI-made
- Use my real photos and my own words ("the corner seat with the plug"), never filler text
- Lay things out a little unevenly; no rows of three identical cards
- No purple or blue gradients, glass effects, glowing blobs or emoji used as icons
- No slogans like "Discover your perfect cafe experience"
- One or two small animations only (card swipe, stamp press)
- Leave out any section that has nothing real to say

## Easy to use
- Text stays straight and readable; tilt only the frames a little
- Buttons at least 44px, and swipe always has buttons too
- Alt text on photos; respect "reduce motion"

## Tools
This file cannot install anything. Install tools in Claude Code first.

### Use now
- Frontend Design plugin (Anthropic), for design work
  `/plugin install frontend-design@claude-plugins-official` then `/reload-plugins`
- Rough Notation (approved library): hand-drawn circles and underlines, only one or two per screen
  https://github.com/rough-stuff/rough-notation
- Open Doodles (CC0 drawings): a few, recoloured to our colours
  https://opendoodles.com/about

### Optional, try one at a time, only after I have read its files and said yes
- Impeccable (critique and polish): https://github.com/pbakaus/impeccable
- Taste Skill (layout and style): https://github.com/Leonxlnx/taste-skill
- avoid-ai-design (checks for AI-looking signs): https://github.com/funboy322/avoid-ai-design

Do not install any of these on your own. If a tool's advice clashes with this file, follow this file.