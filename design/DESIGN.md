# Design: My Sri Lanka Cafe Diary

Feel: a personal scrapbook of cafes I love. Warm, playful, handmade. Phone first, then laptop.

## Reference
https://nekoandkopi.vercel.app/ (designed by Ammar Shaffy)
Take the mood only. Do not copy its logo, name, photos, drawings, text or exact layout.

## Colours
| Name | Code | Use |
|---|---|---|
| Oat (grey-beige) | #E2D9C9 | Page background, mood tags |
| Milk (off-white) | #F6F3EE | Cards, second buttons, text on Roast |
| Roast (very dark brown) | #2E231B | Text, main buttons |
| Cherry (red) | #B3261E | Small things only: map pins, one hand-drawn line |
| Honey (yellow) | #F4B92F | Review stars only, always with a Roast outline |

Only these five colours (photos and the coffee in my drawing are the exception). The photos bring the colour.
Text: Roast on Oat or Milk. Milk on Roast. No Cherry text.
Main button: Milk text on Roast.

## Fonts (Google Fonts)
- Headings: Abhaya Libre ExtraBold (made in Sri Lanka by Mooniak)
- Handwritten words and my note about a cafe: Caveat, large enough to read easily
- Small labels and the bill: Special Elite (typewriter, never for long text)
- Body: Alegreya Sans, at least 16px

## Signature pieces
- Rounded photo cards with the cafe name and area, slightly tilted in the deck (1 to 4 degrees)
- A big cafe photo with a rounded card floating on it
- Drawings with a white edge, like cut-out stickers
- A red map pin next to the area
- Big serif headings with a handwritten line
- One Oat background on every page, with no coloured blocks behind sections
- A few doodles of my own, drawn on paper and scanned
- Any drawing uses the colours above

## Screens
1. Landing: the name "The Corner Seat", with "My Sri Lanka cafe diary" handwritten below. The whole screen is a cafe table, with coffee pictures scattered around the title, a cafe bill with "My usual order" and the number of cafes (no cafe names or cafe photos here), and my drawing of a cat sitting in a coffee cup. One "Explore" button. On phones it is the same: the title and button in the middle, photos around the edges, and the bill and cat in the bottom right corner
2. Explore: a pretend town map behind everything, the site name big at the top left (it links to the start page), and in the middle photo cards stacked like a deck of cards. Only the top one is readable, with the cafe photo, name, area and a price tag. Swipe or the right arrow button sends it to the back, the left arrow button brings it back, counter "1 of 2", and a handwritten line "Swipe the polaroids". My drawing asks "Where shall we sit today?" (next to the site name on phones), and a dotted path leads to a red pin. Tapping it opens the cafe. On phones there is no deck: every cafe card lies along the dotted path, left and right in turn, the page scrolls, and the path ends at the red pin with "More cafes soon..."
3. Cafe details (own link, e.g. /cafes/neko-and-kopi, works after refresh): big photo (my drawing if there is none), a card with all cafe details, my note in a speech bubble, and links to the cafe's other pages. On wide screens they are a handwritten list in a drawer at the right side, with a small hand-drawn red line under the current page. The drawer is open on the first page. On the other pages it slides away, and a small dark "Pages" handle at the edge opens it with a click or a pull. On phones and tablets they are a row of small handwritten paper labels that scrolls sideways (the current one is dark). The first page's photo starts at the very top; on phones the labels lie on it, just above the card, and the back button is an arrow. The links lead to a separate page for each part: photos, Menu & prices (a receipt slides out of a small printer with price ranges as bars, a pretend barcode, and a link to the cafe's own menu), What's there, Map (the address in big letters, then my cat drawing on a map of the real streets; tapping the map opens Google Maps), Opening hours, and Contact. The photos are a row of polaroids that moves by itself; tapping one shows it big. Cat cafes get paw prints. Then study score, back button to the same card. The Reviews page has approved reviews with yellow stars, a form in the same colour as the page (nickname, stars, comment, bot check) and a link to the reviews on Google
4. Map: cafe pins in Cherry, tapping a pin opens a small photo card
5. Passport: scrapbook page with stamps, dates and my notes

Phone navigation: bottom bar with Explore, Map, Passport (icon and word).

## Make it feel human, not AI-made
- Use my real photos and my own words ("the corner seat with the plug"), never filler text
- Lay things out a little unevenly; no rows of three identical cards
- No purple or blue gradients, glass effects, glowing blobs or emoji used as icons
- No slogans like "Discover your perfect cafe experience"
- Few, small animations only (card deck switch, receipt printing, moving photos with a stop button for keyboard users, stamp press)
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