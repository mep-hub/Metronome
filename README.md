# Guitar metronome, tuner and chords

A guitar practice web app for iPhone. Plain HTML, CSS and JavaScript with no build step.

- Tempo from 30 to 260 by slider, − / + (hold to repeat) or tapping
- 1 to 7 beats per bar; tap a beat on the neck to switch it between accent, normal and mute
- Quarter, eighth, triplet or sixteenth clicks
- Six sounds: click, woodblock, cowbell, hi-hat, drums, beep
- Keeps the screen awake while playing, plays with the silent switch on, works offline, remembers settings

## Tuner

Listens through the microphone; the sound is analysed on the phone and never leaves it. Standard down to 2 steps low, drop D to drop B, DADGAD and open tunings, or any note. It finds the string by itself; tap a string to tune only that one.

## Chords

12 roots and 18 chord types, each with one or more shapes for standard tuning. Dots show which finger to use, and red dots are the root.

## Jam

Backing tracks of drums, bass and guitar in any major or minor key, in 17 styles and 30 chord sequences, with the current chord's fingering shown. Any instrument can be switched off.

## Run

    python3 -m http.server 8000

## Put it on an iPhone

Open https://surf-green-metronome.netlify.app in Safari, then Share → Add to Home Screen.

Netlify deploys every push to `claude/adoring-thompson-pi9vhj` to the live site. An update shows up the second time the app is opened.

The click stops when the phone locks or you switch apps, because iOS pauses web pages in the background.
