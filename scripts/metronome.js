// The pulse: a huge circle just off the right edge of the canvas, so only its
// curved edge shows. It swells and brightens on every beat (80 BPM), showing the
// tempo at a glance.
// Metronome
let BPM = 80;
let PULSE_SIZE = 200;
let METRONOME_FADE_OUT_DURATION = 8000;

let BASE_SIZE_DIAMETER;
let BEAT_INTERVAL; // seconds per beat
let METRONOME_BASE_COLOR;
let METRONOME_PULSE_COLOR;
let METRONOME_X_POS;
let METRONOME_Y_POS;

let lastBeatTime = 0;
let metronomeFadeOutHasStarted = false;
let metronomeFadeOutStartTime;

function setupMetronome() {
  BASE_SIZE_DIAMETER = height;
  BEAT_INTERVAL = (60 / BPM);
  METRONOME_BASE_COLOR = color(MEDIUM_GREEN);
  METRONOME_PULSE_COLOR = color(LIGHT_GREEN);
  METRONOME_X_POS = 0;
  METRONOME_Y_POS = height / 2;
}

function drawMetronome(t) {
  //strokeWeight(METRONOME_STROKE_WEIGHT);
  // Fractional position within the beat
  let beatPhase = (t % BEAT_INTERVAL) / BEAT_INTERVAL;
  
  // Pulse shape: exponential decay within each beat
  // Big right on the beat, shrinking quickly after it.
  let sizeOffset = PULSE_SIZE * exp(-5 * beatPhase);
  let col = lerpColor(METRONOME_PULSE_COLOR, METRONOME_BASE_COLOR, beatPhase);
  
  specifyStrokeAndFillForMetronome(col);
  ellipse(width + 300, height / 2, BASE_SIZE_DIAMETER + sizeOffset);
}

function specifyStrokeAndFillForMetronome(col) {
  if (currentEvent.idx == 24) {
    if (!metronomeFadeOutHasStarted) {
      metronomeFadeOutHasStarted = true;
      metronomeFadeOutStartTime = millis();
    }
    fadeOutMetronome(col);
    return;
  }

  fill(col);
  if (currentEvent.type == "sleep") {
    stroke([255, 255, 255, 150]);
    strokeWeight(20);
  }
  else if (currentEvent.type == "wake") {
    stroke([255, 255, 255, 150]);
    strokeWeight(20);
  }
  else if (currentEvent.type == "feed") {
    stroke(WHITE);
    strokeWeight(0);
  }
  else if (currentEvent.type == "nappy") {
    stroke(DARK_BLUE);
    strokeWeight(0);
  }
  else if (currentEvent.type == "empty") {
    stroke(DARK_BLUE);
    strokeWeight(0);
  }
}

function fadeOutMetronome(col) {
  // How far along are we? (0 → 1 over 8 seconds)
  let elapsed = millis() - metronomeFadeOutStartTime;
  let progress = constrain(elapsed / METRONOME_FADE_OUT_DURATION, 0, 1);

  // Fade alpha (255 → 0)
  let alpha = lerp(255, 0, progress);

  // Apply fading stroke and fill
  stroke(255, 255, 255, alpha);  // RGBA with alpha
  strokeWeight(20);
  col.setAlpha(alpha);
  fill(col);
}