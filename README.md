# Build Order Assistant

Build Order Assistant is an Age of Empires II desktop companion for following preset build orders. It displays each step alongside a timer, with global hotkeys for controlling the build.

## Screenshots

### Desktop

![Build Order Assistant desktop layout](docs/screenshots/desktop.png)

### Mobile

![Build Order Assistant mobile layout](docs/screenshots/mobile.png)

## Tech stack

- Next.js and React
- TypeScript
- Electron

## Run locally

Install the dependencies:

```bash
npm install
```

In one terminal, start the Next.js app:

```bash
npm run dev
```

In a second terminal, start the Electron window:

```bash
npx electron ./electron
```

Electron loads the app from `http://localhost:3000`.

## Keyboard shortcuts

Electron registers these shortcuts globally. They work while the desktop overlay is open, even when another window has focus.

| Key | Action |
| --- | --- |
| F6 | Start |
| F7 | Pause |
| F8 | Next step |
| F9 | Reset |
| F10 | Show or hide the overlay |
