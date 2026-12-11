# Build Order Assistant

Build Order Assistant is an Age of Empires II desktop companion for following preset build orders. It displays each step alongside a timer, with global hotkeys for controlling the build.

## Screenshot

Screenshot coming soon.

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

Electron loads the app from `http://localhost:3000`. The global shortcuts are:

| Key | Action |
| --- | --- |
| F6 | Start |
| F7 | Pause |
| F8 | Next step |
| F9 | Reset |
