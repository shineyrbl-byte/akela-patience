# Akela Patience

A card game for one person, one cup of tea and one long afternoon.

**Play it: https://shineyrbl-byte.github.io/akela-patience/**

![Akela Patience](screenshot.png)

## How to play

Klondike patience. Tap a card, then tap where it goes. Tap it twice, and it goes home if it can. Draw one card or three, take moves back, or ask for advice.

## How it works

For “A kind afternoon” the program first plays the cards itself, and only gives you a deal that it could finish. The tests check that, and that no card is ever lost.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
