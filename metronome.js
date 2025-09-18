// Metronome
let BPM = 80;
let BASE_SIZE_WIDTH = 600;
let BASE_SIZE_HEIGHT = 200;
let PULSE_SIZE = 100;

let baseSizeDiameter;
let beatInterval; // ms per beat
let lastBeatTime = 0;
let baseColor;
let pulseColor;
let metronomeXPos;
let metronomeYPos;

function setupMetronome() {
  baseSizeDiameter = height;
  beatInterval = (60 / BPM); // seconds per beat
  baseColor = color(MEDIUM_GREEN);
  pulseColor = color(LIGHT_GREEN);
  metronomeXPos = 0;
  metronomeYPos = height / 2;
}

function drawMetronome(t) {
  strokeWeight(1);
  // Fractional position within the beat
  let beatPhase = (t % beatInterval) / beatInterval;
  
  // Pulse shape: exponential decay within each beat
  let sizeOffset = PULSE_SIZE * exp(-5 * beatPhase);
  let col = lerpColor(pulseColor, baseColor, beatPhase);
  
  // fill(col);
  // rectMode(CENTER);
  // strokeWeight(1);
  // // ellipse(metronomeXPos, metronomeYPos, BASE_SIZE + sizeOffset);
  // rect(ACTIVATION_POINT_POS / 2, height / 2 + Y_POS_FLUTE_OFFSET, ACTIVATION_POINT_POS, BASE_SIZE_HEIGHT + sizeOffset);
  // rect(ACTIVATION_POINT_POS / 2, height / 2 + Y_POS_CLARINET_OFFSET, ACTIVATION_POINT_POS, BASE_SIZE_HEIGHT + sizeOffset);
  // rect(ACTIVATION_POINT_POS / 2, height / 2 + Y_POS_DB_OFFSET, ACTIVATION_POINT_POS, BASE_SIZE_HEIGHT + sizeOffset);
  
  fill(col);
  stroke(WHITE);
  ellipse(width + 300, height / 2, baseSizeDiameter + sizeOffset);
}