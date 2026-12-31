# Guitar metronome

A metronome web app for iPhone. Plain HTML, CSS and JavaScript with no build step.

- Tempo from 30 to 260 by slider, − / + (hold to repeat) or tapping
- 1 to 7 beats per bar; tap a beat on the neck to switch it between accent, normal and mute
- Quarter, eighth, triplet or sixteenth clicks
- Keeps the screen awake while playing, plays with the silent switch on, works offline, remembers settings

## Run

    python3 -m http.server 8000

## Put it on an iPhone

Open https://surf-green-metronome.netlify.app in Safari, then Share → Add to Home Screen.

The site is uploaded to Netlify by hand; pushing to GitHub does not update it. Upload `index.html`, `sw.js`, `manifest.webmanifest` and the two icons.

The click stops when the phone locks or you switch apps, because iOS pauses web pages in the background.
