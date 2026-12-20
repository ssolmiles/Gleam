# Gleam

A calm Pomodoro focus timer for students. Pick a rhythm, watch your time turn into a star, track your tasks, and keep your PDF notes one tap away.

## Install on your phone or tablet

It installs straight from your browser. It's free and there's no app store.

### [Tap here to install: ssolmiles.github.io/POMODORO/?install](https://ssolmiles.github.io/POMODORO/?install)

Or scan this with your phone or tablet camera:

![QR code for the install link](qr-install.png)

Once installed, it opens full screen like any other app and keeps working offline.

### Android phone or tablet (Chrome)

1. Open the install link in **Chrome**.
2. Tap **Install app** on the card that appears.
   If you don't see it, tap the **⋮** menu, then **Install app** (or **Add to Home screen**).
3. Confirm. The star icon appears on your home screen.

### iPhone or iPad (Safari)

1. Open the install link in **Safari**. It won't work inside Messenger, Facebook or other in-app browsers.
2. Tap the **Share** button (the square with an arrow).
3. Choose **Add to Home Screen**, then tap **Add**.

### Laptop or desktop (Chrome or Edge)

Open the link and click the **install** icon at the right end of the address bar.

### The icon is missing or looks old?

1. Delete the old shortcut or app from your home screen.
2. In your browser, clear the site data for this page.
3. Open the install link again and reinstall.

## What's inside

- **Focus**: Default, Sprint, Deep Work and Flow State rhythms. Rhythm and skip are locked while the timer runs, so you can't cheat yourself.
- **Five timer looks**: hourglass, spiral, pie, a star that forms as you focus, and a star with two plants growing inside.
- **Tracks**: a daily task list; pick a task to focus on.
- **Progress**: sessions, streaks, daily goal and an activity calendar.
- **Settings**: sounds, auto-start, keep-screen-awake, session lengths and 18 colour themes (the softer ones in light mode).
- **Library**: add your own PDFs (worksheets, notes, textbooks) and read them without leaving the app. The timer stays visible while you read.

## Your data stays on your device

Tasks, progress, settings and PDFs are saved only in your own browser or app. Nothing is uploaded anywhere. Clearing your browser's site data will erase them.

## For the owner: publish it with GitHub Pages

1. Upload all the files in this repo (`index.html`, `manifest.json`, `sw.js`, `README.md`, `qr-install.png` and the `icons` folder) to the root of the `main` branch.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then save.
3. After a minute your app is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`. The install link is that address plus `?install`.

If you rename the repo or change your username, update the link at the top of this file and make a new QR code.

When you change the app, bump the version name in `sw.js` (for example `Gleam-v2` to `Gleam-v3`) so installed copies update.
