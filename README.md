# Rock · Paper · Scissors

A clean, fully responsive Rock Paper Scissors game built with vanilla HTML, CSS, and JavaScript — no frameworks, no libraries, no build step. Designed with a paper-craft / stationery theme to match the subject of the game itself.

## Live Demo
[https://afshedev10-game.netlify.app/]


## Features

- **Classic gameplay** — pick Rock, Paper, or Scissors and the computer responds with a random choice
- **Round animation** — hands shake before revealing, then pop into place with the winning hand highlighted
- **Rubber-stamp result badge** — a signature visual element that "stamps" the outcome (You Win / CPU Wins / Tie) with a quick rotate-and-scale animation
- **Persistent scoreboard** — tracks wins, losses, and draws for the current session
- **Reset button** — clears all scores and returns the board to its starting state
- **Fully responsive** — scales cleanly from mobile up to desktop
- **Accessible by default** — visible focus states, `aria-live` result updates, descriptive button labels, and `prefers-reduced-motion` support
- **Zero dependencies** — no web fonts, icon libraries, or images, which keeps Lighthouse performance scores high on both desktop and mobile

## Design

The visual direction is a stationery / paper-craft aesthetic rather than a generic UI-kit look, since the game itself is played on "paper":

| Element | Color | Purpose |
|---|---|---|
| Paper cream | `#F6F0E3` | Base card background |
| Paper dark | `#ECE0C8` | Secondary surfaces, page background |
| Ink | `#26221A` | Primary text |
| Stamp red | `#B23A32` | Wins, primary accent, hover states |
| Slate | `#56708A` | Losses, secondary accent |
| Kraft | `#A9884F` | CPU score, draw accent |

Signature touches:
- A stack of slightly rotated "paper sheets" sits behind the main card
- A dashed rule under the header mimics a torn notebook page
- Choice cards tilt subtly on hover, like loose paper scraps
- Georgia serif headings paired with system-ui body text for a handwritten-meets-clean feel

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, keyframe animations)
- Vanilla JavaScript

## File Structure

```
rock-paper-scissors/
├── index.html      # Markup / structure
├── style.css       # All styling and animations
├── script.js       # Game logic and DOM interaction
└── README.md
```

## How It Works

1. The player clicks one of the three choice buttons (Rock, Paper, or Scissors).
2. The computer's move is picked at random via `Math.random()`.
3. The result is calculated with a simple "beats" lookup:
   - Rock beats Scissors
   - Scissors beats Paper
   - Paper beats Rock
4. The scoreboard and result stamp update accordingly, and the buttons briefly disable to prevent double-clicks mid-round.

## Running Locally

No installation or build step needed.

Open the folder in VS Code and launch it with the Live Server extension.

## Browser Support

Works in all modern evergreen browsers (Chrome, Firefox, Safari, Edge). No polyfills required.

## Notes

This is a personal portfolio project built to practice clean vanilla JS game logic, accessible UI patterns, and CSS-driven micro-animations without relying on frameworks or external assets.
