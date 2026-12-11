# Smart Calendar

Files: index.html, css/style.css, js/app.js, manifest.json, sw.js, icons/icon.svg

## Run
Double-click index.html (works offline, no install).
For installable PWA + offline cache, serve over http(s):  python3 -m http.server 8000  then open http://localhost:8000
Service workers do not run from file:// URLs.

## Features
Month/agenda views, events (drag & drop, overlap warning, reminders), tasks, Gregorian/Ethiopian/both calendars,
English/Amharic, Ethiopian holidays, light/dark theme.

## Event reminders
Set "Remind me" in the event form, then tap Enable notifications in Settings.
Reminders fire only while the app/tab is open (no background push without a server).

## Data
Saved in browser localStorage. Dates are stored as Gregorian YYYY-MM-DD.

## Not included yet
Firebase Auth/Firestore, AI assistant, background push, recurring events, analytics, global search.
