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

The game is saved in the browser, so reloading the page doesn't lose the board.

### Keyboard

| Key | Action |
| --- | --- |
| Space or Enter | Draw |
| U, Backspace or Cmd/Ctrl+Z | Undo |
| R | Restart (asks first) |
| F | Full screen |
| S | Settings |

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
- `app.js`: game logic, settings, keyboard, background effects
- `fonts/`: Fredoka (Latin) and Baloo Bhaijaan 2 (Arabic)
- `classic/`: the original version of the app, still playable at https://ayednaber.github.io/bingo-app/classic/

**Enjoy :)**
