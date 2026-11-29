# Útvarp Ísland

[![License: MIT](https://img.shields.io/badge/License-MIT-red.svg)](./LICENSE.md)
[![Platforms](https://img.shields.io/badge/desktop-Windows%20%7C%20Linux-blue)](https://github.com/Fl0rk3/icelandic_radio/releases/latest)
![GitHub Release](https://img.shields.io/github/v/release/Fl0rk3/icelandic_radio)


**Icelandic radio in a compact desktop player.**

Útvarp Ísland is an internet radio player built with Electron, Next.js, and React. Browse a curated selection of Icelandic stations and control playback from a single, compact window.

## Features

- **Six radio stations** available from a simple station list.
- **Automatic playback** when a station is selected.
- **Playback controls** to play and pause the current stream.
- **Volume control** with locally saved settings in the desktop app.
- **Active station highlighting**, station names, and logos.
- **Compact interface** in a fixed 400 × 700 desktop window.

Streaming requires an internet connection and an available broadcast from the selected station.

## Available Stations

| Station | Url |
| --- | --- |
| K100 | https://ice-11.spilarinn.is/kaninnmobile |
| Létt Bylgjan | http://icecast.365net.is:8000/orbLettBylgjan.aac |
| Útvarp Saga | https://stream.utvarpsaga.is/Hljodver |
| Suðurland FM | http://178.19.58.119:1818/ |
| Radio Flash Back | https://ice-11.spilarinn.is/flashback |
| Kiss FM | https://ice-11.spilarinn.is/truv2 |

Station definitions and stream URLs are maintained in `app/data/stations.json`.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Electron | Desktop window and native application runtime |
| Next.js and React | User interface and static export |
| TypeScript | Component and data types |
| Tailwind CSS | Interface styling |
| electron-store | Local settings persistence |
| HTML Audio | Radio stream playback |
| electron-builder | Included tooling for application distribution |

## Getting Started

### Prerequisites

- Node.js and npm compatible with the dependencies in `package.json`.
- An internet connection for dependency installation and radio playback.

### Install Dependencies

Run the following command from the project directory:

```bash
npm ci
```

### Run the Web Interface

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Persistent volume settings use the Electron bridge and are available in the desktop app. The browser interface runs without this integration.

### Run the Desktop App

The development URL in `main/main.js` must match the development server before starting Electron. The current code loads `https://localhost:3000`, while `npm run dev` serves HTTP by default. Align the URL or configure HTTPS first.

With the development server running, open a second terminal in the project directory:

```bash
npx electron .
```

## Building

```bash
npm run build
```

Next.js is configured with `output: "export"`. The build generates static files in `out/`. When packaged, Electron loads `out/index.html` from the application directory.

The repository includes `electron-builder`, but does not define a dedicated packaging script. Creating an installer requires a separate packaging step.

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application and generate its static export |
| `npm run lint` | Run ESLint |
| `npx electron .` | Launch Electron in development mode |

The existing `npm run start` script invokes `next start`. With the current static export configuration, serve the generated `out/` directory instead.

## Project Structure

| Path | Responsibility |
| --- | --- |
| `app/components/RadioPlayer.tsx` | Audio playback and volume controls |
| `app/components/StationCard.tsx` | Individual station entry |
| `app/components/StationList.tsx` | Station list rendering |
| `app/data/stations.json` | Station names, stream URLs, and logo references |
| `app/layouts/RadioLayout.tsx` | Application layout and shared station state |
| `app/types/` | Station types and Electron bridge declarations |
| `app/globals.css` | Global styles |
| `main/main.js` | Electron main process, window creation, and settings handlers |
| `main/preload.js` | Bridge between the renderer and Electron |
| `public/` | Station logos and playback icons |
| `next.config.ts` | Next.js and static export configuration |

## Adding a Station

1. Add the station logo to `public/`.
2. Add a new entry to `app/data/stations.json`.
3. Assign a unique `id` and provide a direct audio stream URL.

```json
{
  "id": 7,
  "name": "Station Name",
  "url": "https://example.com/live.mp3",
  "image": "station_logo.png"
}
```

The `image` field references a file in `public/`. The `type` field is currently descriptive; the player passes the `url` directly to the HTML audio element.

## Settings

The desktop app stores volume locally using `electron-store`, with a default value of **20%**.

The React interface reads and writes settings through `window.settings`, exposed by the preload script. Requests are handled by the Electron main process through IPC.

## Current Limitations

- Stream availability depends on external broadcasters. Some configured streams use HTTP.
- Playback errors are logged to the console without a dedicated message in the interface.
- The mute control needs further synchronization between the volume state and the audio element.
- No automated test suite is included.

## Releases

Desktop releases for **Windows** and **Linux** are planned. Download links will be added after the first installers have been built and tested.

| Platform | Planned package | Status |
| --- | --- | --- |
| Windows | `.exe` installer (NSIS) | Planned |
| Linux | `.AppImage` | Planned |

Release assets should identify their version and CPU architecture. Platform support will be confirmed through testing before publication.

## Version History

### 1.0.1 — Initial Release
- A selection of six Icelandic radio stations.
- Automatic playback on station selection.
- Play and pause controls.
- Volume adjustment with local persistence in Electron.
- Station logos and active station highlighting.
- A compact Electron window and a Next.js interface.
- Update checks at startup, with user confirmation before downloading and installing updates.

## Author

**Florian Ficek**

## License

This project's original source code is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 Florian Ficek.

Third-party dependencies remain subject to their own licenses. Station names, logos, and broadcasts are not covered by the application's software license; their use remains subject to the rights and terms of their respective owners.
