# Monthly Cash Account desktop app

This project wraps the existing cashbook page in an Electron desktop window. The packaged app includes Electron and the cashbook page, so the installed app can run without an internet connection. Account data remains on the local computer in the app's Electron profile; it is not synchronized to the browser or other computers.

## Installers

- Windows x64: NSIS setup executable (`.exe`)
- Linux x64: AppImage (`.AppImage`)

The Linux AppImage includes Electron. Linux desktop system libraries required by Chromium still need to be present on the target distribution.

## Build locally

Build prerequisites: Node.js 22 and npm. The first build downloads build dependencies; the resulting installers are offline-capable.

Windows:

```powershell
npm install
npm run dist:win
```

Linux:

```sh
npm install
npm run dist:linux
```

The installer files are created in `dist/`.

## Build both platforms with GitHub Actions

Copy this project into a GitHub repository. The workflow at `.github/workflows/build-installers.yml` runs separate Windows and Linux builds when manually started from the repository's Actions tab. It publishes the two installer files as workflow artifacts.

## Existing browser data

The desktop app has its own local data store. Existing browser entries do not automatically move into the desktop app. Keep the original HTML page and its browser data until you have confirmed your records are available in the app.
