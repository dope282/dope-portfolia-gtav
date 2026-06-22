# Los Santos Portfolio

A GTA V–inspired single-page portfolio, built with **React + Vite**. Converted
from the original static HTML prototype (kept in [`_reference/`](./_reference)).

## Features

- **Loading screen** with a fake progress bar and *PRESS ENTER TO START*.
- **Hero** with three switchable "vibes" (Neon Night / Pop Art / Pause Mono).
- **GTA-style character wheel** (open with the `TAB` key or the SWITCH button).
- **Pause-menu sections**: About, Projects (mission cards), Skills (animated
  stat bars), Map (interactive career pins), Contact (iFruit phone), Resume.
- **HUD** with an animated money counter, wanted stars and a minimap.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Make it yours

All copy, links and images live in [`src/data/content.js`](./src/data/content.js):

- Edit `projects`, `skills`, `tools`, `experience` and `contacts`.
- Drop real images in the `public/` folder and point the `image` fields (and the
  `art` object) at them, e.g. `image: '/projects/exchange.jpg'`. Empty fields
  show a labelled placeholder so the layout still works.

## Keyboard

| Key     | Action                          |
| ------- | ------------------------------- |
| `Enter` | Start (on the loading screen)   |
| `Tab`   | Open / close the character wheel|
| `Esc`   | Close the character wheel       |

## Project structure

```
src/
  App.jsx                 state machine: loading → hero → pause menu
  data/content.js         all editable content + theme presets
  components/
    LoadingScreen.jsx
    Hero.jsx
    PauseMenu.jsx
    Hud.jsx
    CharacterWheel.jsx
    ImageSlot.jsx         image-or-placeholder helper
    sections/             About, Projects, Skills, ExperienceMap, Contact, Resume
```
