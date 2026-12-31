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

A backing band to improvise over, on one chord or 30 chord sequences, in any major or minor key and 17 styles. Simple keeps a plain steady groove; Full adds fills, ghost notes and moving bass lines. Drums, bass, guitar and keys each have a volume slider and can be switched off. The diagram shows the current chord, and the solo view maps the notes to solo with across the whole neck, highlighting those in the current chord.

The band is made of recordings: guitar and bass from [tonejs-instruments](https://github.com/Makefully-Studios/tonejs-instruments) (CC BY 3.0), piano from Salamander Grand Piano by Alexander Holm (CC BY 3.0), and drums from GeneralUser GS by S. Christian Collins. See `sounds/CREDITS.txt`. The metronome's sounds are generated in the page.

## Run

    python3 -m http.server 8000

## Put it on an iPhone

Open https://mep-hub.github.io/Metronome/ in Safari, then Share → Add to Home Screen.

GitHub Pages publishes every push to `claude/adoring-thompson-pi9vhj` to that address.

The click stops when the phone locks or you switch apps, because iOS pauses web pages in the background.
