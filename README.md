# Cute Forgive Me

A small interactive apology website. A pleading teddy, floating hearts, flowers, and sparkles do the talking. There is no letter to read. Whichever button she presses, the screen answers with a thank-you.

## Features

- Kawaii scene in blush, baby pink, and white, with soft gradients and rounded controls
- Animated teddy with pleading, happy, and crying faces
- Hearts orbiting the bear, plus hearts drifting through the background
- Decorative flowers and twinkling sparkles
- Two buttons:
  - **forgive me** opens a full-screen thank-you with hearts and confetti
  - **I am pissed and don't wanna talk to you** opens the same kind of celebration, with a crying teddy and a bigger burst of hearts, flowers, and sparkles
- Responsive layout for phones, tablets, and desktops
- Keyboard focus, dialog semantics, and a reduced-motion path

## Technologies

- React
- Vite
- JavaScript
- CSS

Fonts are bundled with the app (`@fontsource-variable/fredoka` and `@fontsource-variable/nunito`). There is no backend, database, authentication, or external API.

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Vite serves the site at [http://localhost:5173/](http://localhost:5173/).

## Build for production

```bash
npm run build
```

The static site is written to `dist/`. Preview that build with:

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    TeddyBear.jsx
    FloatingHearts.jsx
    Decorations.jsx
    Button.jsx
    ActionButtons.jsx
    SuccessPopup.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```
