// Metronome
let BPM = 80;
let BASE_SIZE_WIDTH = 600;
let BASE_SIZE_HEIGHT = 200;
let PULSE_SIZE = 100;
let METRONOME_STROKE_WEIGHT = 3;

let BASE_SIZE_DIAMETER;
let BEAT_INTERVAL; // seconds per beat
let METRONOME_BASE_COLOR;
let METRONOME_PULSE_COLOR;
let METRONOME_X_POS;
let METRONOME_Y_POS;

let lastBeatTime = 0;

function setupMetronome() {
  BASE_SIZE_DIAMETER = height;
  BEAT_INTERVAL = (60 / BPM);
  METRONOME_BASE_COLOR = color(MEDIUM_GREEN);
  METRONOME_PULSE_COLOR = color(LIGHT_GREEN);
  METRONOME_X_POS = 0;
  METRONOME_Y_POS = height / 2;
}

function drawMetronome(t) {
  specifyStrokeColorForMetronome();
  strokeWeight(METRONOME_STROKE_WEIGHT);
  // Fractional position within the beat
  let beatPhase = (t % BEAT_INTERVAL) / BEAT_INTERVAL;
  
  // Pulse shape: exponential decay within each beat
  let sizeOffset = PULSE_SIZE * exp(-5 * beatPhase);
  let col = lerpColor(METRONOME_PULSE_COLOR, METRONOME_BASE_COLOR, beatPhase);

  fill(col);
  ellipse(width + 300, height / 2, BASE_SIZE_DIAMETER + sizeOffset);
}

function specifyStrokeColorForMetronome() {
  if (currentEvent.type == "sleep") {
    stroke(DARK_GRAY);
  }
  else if (currentEvent.type == "wake") {
    stroke(DARK_GRAY);
  }
  else if (currentEvent.type == "feed") {
    stroke(DARK_BLUE);
  }
  else if (currentEvent.type == "nappy") {
    stroke(DARK_BLUE);
  }
  else if (currentEvent.type == "empty") {
    stroke(DARK_BLUE);
  }
}