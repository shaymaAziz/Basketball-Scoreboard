# Basketball Scoreboard

Interactive web scoreboard for **HOME** and **GUEST** teams, built with HTML5, CSS3, and JavaScript, and served locally with Vite.
Live Demo: https://basketball-scoreboard-ahid.netlify.app/
## Features

- `+1`, `+2`, and `+3` controls for each team.
- Independent score state for **HOME** and **GUEST**.
- `RESET` button that sets both scores back to `0`.
- Digital score display using the `Cursed Timer ULiL` font.

## Tech Stack

- **HTML5** for structure.
- **CSS3** for layout (Flexbox) and the custom font (`@font-face`).
- **JavaScript** for score state and button logic.
- **Vite** for local development.

## Design

| Element | Value |
| --- | --- |
| Card color | `#1B244A` |
| Score box size | `155px × 120px` |
| Score box background | `#080001` |
| Score text | `#F94F6D` |
| Score buttons | `#9AABD8` |

## Getting Started

Requires [Node.js](https://nodejs.org/).

```bash
npm install
npm run dev
```

Then open the local URL that Vite prints in the terminal.

## Implementation Notes

- The two team columns use a relatively responsive Flexbox layout.
- `RESET` sits in its own row below the board. Inside `.container`, it behaved as a third column.

## Manual QA

- Sequential point increments.
- Team state isolation.
- Full reset after active scoring.

## Known Issues

**Score overflow:** large scores overflow the fixed `155px × 120px` box. It is clearly visible around `200+` (e.g., `252`) and with 4-digit values (e.g., `1023`). Values in the `100s` fit better because `1` is narrow in `Cursed Timer ULiL`. Score calculation and `RESET` remain accurate.

## Roadmap

- [ ] Reduce the score font size based on the number of digits.
- [ ] Verify the fix with `99`, `100`, `252`, and `1023`, then `RESET`.
