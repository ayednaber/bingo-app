# Bingo Caller App

**Play it:** https://ayednaber.github.io/bingo-app/

## Description
Every year on New Year's Eve, my family and I have a tradition of playing Bingo together, and we would normally call numbers out using physical balls. Then I thought that I create a virtual version of the Bingo Caller App, where this would:
- Allow the caller to play.
- Show all called numbers to everyone seated to prevent questions about if the number has been called out previously or not.

It's built to be read from across the room on a TV or projector, using Vanilla JavaScript, HTML, and CSS.

## Running the App
Open the link above, or clone this repository and open `index.html` in Chrome, Edge or Safari. No install and no server, and it works offline (fonts are bundled in `fonts/`).

For the TV: cast or mirror the laptop, then press **F** (or the full-screen button) to fill the screen.

## Playing

- **Start game / Draw next ball**: draws a random number that hasn't been called. The ball drops in and its chip lights up on the board.
- **Undo**: takes back the last ball if it was drawn by mistake.
- **Restart**: asks first, then clears the board for a new game.
- **Last called**: the previous balls, so anyone who missed one can catch up.
- **Check card**: when someone shouts bingo, type their card number to see if it won (see below).

The game is saved in the browser, so reloading the page doesn't lose the board.

### Keyboard

| Key | Action |
| --- | --- |
| Space or Enter | Draw |
| U, Backspace or Cmd/Ctrl+Z | Undo |
| R | Restart (asks first) |
| C | Check a card |
| F | Full screen |
| S | Settings |

### Checking a card

Press **Check card** (or **C**), pick the game being played, type the number printed on the card (201–230) and press **Check**. The card appears with its called numbers lit:

- **Winner**: the winning line or shape is ringed.
- **Not yet**: the closest line is shown, with the numbers it still needs outlined in red.

Games: **Any line** (across, down or diagonal), **Across**, **Down**, **Diagonal** (either direction), **X** (both diagonals), **L** (the B column and the bottom row) and **Full card**. The centre square is always free.

Checking a card never changes or clears the board; restart the game yourself when you're ready. The cards' numbers live in `cards.js`.

## Settings

Open them with the gear button (or **S**). Every change applies immediately and is remembered.

- **Theme**: New Year's Eve, Christmas or Game night.
- **Gathering name**: e.g. "Christmas Gathering". Arabic names work too.
- **Drumroll before each ball**: a short tumble of numbers before the reveal.
- **Last called strip** and how many balls it shows.
- **Background animation**: confetti, snow or bubbles, depending on the theme.
- **Keyboard shortcuts** on or off.

Motion is reduced automatically when the system's "Reduce motion" setting is on.

## Files

- `index.html`: page structure, settings and restart dialogs
- `styles.css`: themes, layout, ball and board styling, animations
- `app.js`: game logic, card checker, settings, keyboard, background effects
- `cards.js`: the numbers on each printed card (No. 201–230)
- `fonts/`: Fredoka (Latin) and Baloo Bhaijaan 2 (Arabic)
- `classic/`: the original version of the app, still playable at https://ayednaber.github.io/bingo-app/classic/

**Enjoy :)**
