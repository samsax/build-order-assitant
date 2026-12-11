# Build Order Assistant

Build Order Assistant is an Age of Empires II desktop companion for following preset build orders. It displays each step alongside a timer, with global hotkeys for controlling the build.

## Screenshot

<img width="3832" height="2011" alt="imagen" src="https://github.com/user-attachments/assets/40d53c7d-5610-4b6f-a793-d26f24b06f4d" />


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
