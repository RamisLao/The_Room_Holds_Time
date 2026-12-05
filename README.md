# The Room Holds Time · animated score

An animated score made in p5.js for **The Room Holds Time**, a piece by Mexican composer **Jimena Maldonado** about a day in her life raising her baby, written for flute, clarinet, double bass, piano and percussion.

The animation is projected large behind the musicians while they play. It follows the exact tempo of the recording and works as a shared guide: each musician sees when to come in and how long every note lasts, while the colors and effects carry the mood of each part of the day. It was performed live in **Amsterdam**, at the musical laboratory Splendor, and in **The Hague**.

![The animated score: notes scroll left toward the activation line while the timer and the pulse keep time](docs/preview.gif)

- [The full piece, performed live at Splendor in Amsterdam](https://youtu.be/mbVAtLoXAUk)
- [The animation with the MIDI audio used as a guide during development](https://youtu.be/nkBVrR3qonk)

## How to read the score

- **Three rows of notes**: flute, clarinet and double bass, top to bottom. A circle marks where a note starts and its tail shows how long it lasts.
- **The activation line**: the bar on the left. A note is played when its circle reaches it; there it grows, turns orange and its tail wriggles.
- **The pulse**: the big circle on the right edge swells on every beat (80 BPM).
- **The timer** at the top shows minutes and seconds into the piece.
- **Sections**: the background follows the sections of the day (sleep, wake, feed, nappy and empty moments). A coming section slides in from the right as a wall of its color, five seconds before it starts.
- **Improvised parts**: in free and polyrhythmic sections the notes disappear and an effect takes their place (soft moving noise for feeding, static for the nappy changes). Stars twinkle while the baby sleeps, and a white eye blinks open when the baby wakes up.

## Running it

The sketch loads its audio and note data with `fetch`, so it needs a local web server (opening `index.html` directly won't work). From this folder:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000> in Chrome and **click** to start: browsers only play audio after a click.

- The canvas is a fixed **3840 × 2160** (4K) frame, so it's bigger than most screens. Zoom the browser out to see all of it.
- By default it **records itself**: when the piece ends (about 11.5 minutes), it downloads `animation_with_audio.webm`. While recording, the sound goes into the video instead of the speakers. To just watch and listen, set `CAPTURE_VIDEO = false` in `scripts/capturer.js`.
- To try the timing with only the click track, swap the file in `scripts/audio.js` for `mp3/clickOnly.mp3`.

## How the code is organized

There's no build step: plain JavaScript in p5's global mode. `index.html` loads p5 and every script in `scripts/`, then `main.js`, which runs the p5 lifecycle (`preload`, `setup`, `draw`, `mousePressed`) and calls each part in order.

| File | What it does |
| --- | --- |
| `main.js` | The p5 lifecycle and the drawing order of each frame |
| `scripts/events.js` | The sections of the piece with their times, and what changes when one starts |
| `scripts/notes.js` | Loads the notes and draws the three rows |
| `scripts/activationPoint.js` | The activation line and the block to its left |
| `scripts/metronome.js` | The pulse |
| `scripts/effects.js` | Stars, the eye opening, the noise and static, and the fades |
| `scripts/timer.js` | The clock at the top |
| `scripts/audio.js` | Loads and starts the recording |
| `scripts/capturer.js` | Records the canvas and the audio to a video file |
| `scripts/colors.js`, `fonts.js`, `helpers.js` | Palette, font and a color-blending helper |
| `json/` | The notes of each part: a list of `{ "time", "duration" }` in seconds |
| `mp3/` | The full piece (padded to 688 s), the piece without padding, and the click track |

## Technical notes

- **Generated from the music, not animated by hand.** Every note had to land exactly on time, across more than a thousand of them, so animating by hand was out of the question. The notes were exported from the score as JSON (start time and duration), and the sketch builds the animation from that data in real time.
- **The audio is the clock.** Each frame reads the playback position of the recording and places everything from it, so the picture can't drift away from the music even when a heavy 4K frame takes longer to draw.
- **Only what's on screen.** Notes are sorted by time, and each part keeps a "head" index to the first note still visible. Each frame starts there and stops at the first note more than five seconds ahead, instead of looping over the whole piece.
- **Sections as data.** The structure of the piece lives in one list (`EVENTS`): a type that decides colors and effects, and a material that says whether the notes are written or improvised. Changing the form of the piece means editing that list, not the drawing code.
- **Recording at 4K.** The video is recorded in real time with `MediaRecorder`, with the audio routed into the same stream. At 4K a slow frame shows up as a glitch in the video, so the final video was assembled from the clean parts of several takes.

## Credits

- **Jimena Maldonado**: music composition
- **Ramis Lao** ([Crafted Mayhem](https://www.craftedmayhem.studio/)): programming and visual design
- Built with [p5.js](https://p5js.org/) and p5.sound (v1.10.0, in `libraries/`). Timer font: [Baloo 2](https://fonts.google.com/specimen/Baloo+2).

## License

The code (`main.js`, `scripts/`, `index.html`, `style.css`) is released under the [MIT License](LICENSE).

That license doesn't cover the rest:

- **The music**: the recordings in `mp3/` and the note data in `json/` come from Jimena Maldonado’s piece. They’re shared here with her permission so the sketch can run, and all rights stay with her.
- **Third-party files** keep their own licenses: p5.js and p5.sound (LGPL 2.1) and Baloo 2 (SIL Open Font License 1.1).
