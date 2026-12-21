# Bingo Caller (improved)

A redesign of the family New Year's Eve bingo caller, built to be read from across the room on a TV or projector.

## Running it

Open `index.html` in Chrome, Edge or Safari. No install, no server, and it works offline (fonts are bundled in `fonts/`).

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
- **Gathering name**: e.g. "Christmas Gathering at the Haddads". Arabic names work too.
- **Drumroll before each ball**: a short tumble of numbers before the reveal.
- **Last called strip** and how many balls it shows.
- **Background animation**: confetti, snow or bubbles, depending on the theme.
- **Keyboard shortcuts** on or off.

## Files

- `index.html`: page structure, settings and restart dialogs
- `styles.css`: themes, layout, ball and board styling, animations
- `app.js`: game logic, settings, keyboard, background effects
- `fonts/`: Fredoka (Latin) and Baloo Bhaijaan 2 (Arabic)

Motion is reduced automatically when the system's "Reduce motion" setting is on.
