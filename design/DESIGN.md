# Design: My Sri Lanka Cafe Diary

Feel: a personal scrapbook of cafes I love. Warm, playful, handmade. Phone first, then laptop.

## Reference
https://nekoandkopi.vercel.app/ (designed by Ammar Shaffy)
Take the mood only. Do not copy its logo, name, photos, drawings, text or exact layout.

## Colours
| Name | Code | Use |
|---|---|---|
| Paper (cream) | #F6ECDF | Page and header background, text on Coffee and Espresso |
| Espresso Brown | #3B211A | Text, main buttons |
| Coffee Brown | #80513A | Section background, handwritten accents, outlines, stars |
| Biscuit | #D8B28F | Section background, tape, stamps, tags |

Only these four colours (photos are the exception). No red, pink or green.
Text: Espresso on Paper or Biscuit. Paper on Coffee or Espresso.
Coffee text only on Paper. Never Coffee text on Biscuit.
Main button: Paper text on Espresso.

## Fonts (Google Fonts)
- Headings: Abhaya Libre ExtraBold (made in Sri Lanka by Mooniak)
- Handwritten captions and notes: Caveat (short lines only)
- Small labels: Special Elite (typewriter, never for long text)
- Body: Alegreya Sans, at least 16px

## Signature pieces
- Polaroid photos with a handwritten caption, slightly tilted (1 to 4 degrees)
- Strips of washi tape holding photos
- Sticky notes for opening hours and reviews
- Big serif headings mixed with one handwritten word
- Paper header and landing page; Biscuit and Coffee for section backgrounds
- A few doodles of my own, drawn on paper and scanned
- Any drawing uses the colours above

## Screens
1. Landing: title, my coffee drawing and one "Explore" button
2. Explore: polaroids stacked like a deck of cards. Only the top one is readable, with the cafe photo and name. "Next cafe" or swipe sends it to the back, "Previous" brings it back, counter "1 of 2". Tapping it opens the cafe
3. Cafe details (own link, e.g. /cafes/neko-and-kopi, works after refresh): photo pile, all cafe details, sticky note for hours and price, study score, reviews, review form, back button to the same card
4. Map: cafe pins in Espresso, tapping a pin opens a small polaroid
5. Passport: scrapbook page with stamps, dates and my notes

Phone navigation: bottom bar with Explore, Map, Passport (icon and word).

## Make it feel human, not AI-made
- Use my real photos and my own words ("the corner seat with the plug"), never filler text
- Lay things out a little unevenly; no rows of three identical cards
- No purple or blue gradients, glass effects, glowing blobs or emoji used as icons
- No slogans like "Discover your perfect cafe experience"
- One or two small animations only (card deck switch, stamp press)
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