# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
A family playing bingo together at a gathering. One person is the caller: they sit with a laptop and press draw. Everyone else sits across the room holding paper cards, reading the called number and the board from a TV or projector the laptop is cast to.

## Product Purpose
A 75-ball bingo caller that replaces drawing physical balls. It draws numbers at random without repeats, shows each call large, and keeps every called number visible to the whole room so nobody has to ask "was that one called already?". Success: the room can read the current call and the board from the sofa, and the caller never has to look away from the people to run the game.

## Positioning
Built for one family's living-room ritual, not for halls or online play: a single shared screen read by a bilingual room (English and Arabic), and a game that carries the name of the night it is played on.

## Operating Context
Started as the family's New Year's Eve tradition and is now used for other gatherings too (Christmas, any game night). Played in a living room in the evening, on a TV or projector across the room, with a laptop as the controller. The room is mixed-age and bilingual (English and Arabic).

## Capabilities and Constraints
- Standard 75-ball bingo: columns B (1–15), I (16–30), N (31–45), G (46–60), O (61–75).
- Draw (starts the game on first press), undo last draw, restart; alert when all 75 are drawn.
- Current call shown huge; recent calls strip (last few draws) so late arrivals catch up; full board marks every called number.
- Keyboard controls so the caller can draw without aiming a mouse.
- Card checker: the family plays with 30 printed cards (No. 201–230, stored in `cards.js`). When someone calls bingo, the caller types the card number and picks the game (any line, across, down, diagonal, X, L, full card); the app says whether it wins and shows the card with its called numbers. Checking never clears the board; the caller restarts when they choose.
- Settings modal holding every option: theme, gathering name, drumroll, recent-calls strip, background animation, keyboard controls.
- No spoken call-outs: the family tried reading calls aloud and chose to remove it; the caller announces numbers themselves.
- Three themes: New Year's Eve, Christmas, General.
- Custom gathering name shown near the board (e.g. "Christmas Gathering at X").
- Vanilla HTML, CSS and JavaScript; runs by opening index.html, no build step or server. The app lives at the repo root (served by GitHub Pages); the original version is kept in `classic/`.

## Brand Commitments
Name: Bingo (the original page reads "B I N G O"). No other binding identity.

## Evidence on Hand
README.md tells the origin: a New Year's Eve family tradition that used physical balls. No photos, testimonials or other assets. `wallpaper3.jpg` is the old background and is not a commitment.

## Product Principles
- Readable from across the room beats everything else on screen.
- The caller runs the game without looking at the laptop.
- Nothing is lost by accident: a mistaken draw can be undone, and the game survives a page reload.
- Every option lives in one settings place; the main screen stays about the game.
- Both languages of the room are first-class (gathering names may be Arabic).

## Accessibility & Inclusion
Mixed ages including older relatives: large type, strong contrast at a distance, called state must not rely on color alone, reduced-motion respected.
