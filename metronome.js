// Metronome
let BPM = 80;
let BASE_SIZE = 500;
let PULSE_SIZE = 100; 

let beatInterval; // ms per beat
let lastBeatTime = 0;
let baseColor;
let pulseColor;

function setupMetronome() {
  beatInterval = (60 / BPM); // seconds per beat
  baseColor = color(150, 150, 200); // desaturated bluish
  pulseColor = color(220, 220, 255); // brighter version
}

function drawMetronome(t) {
  // Fractional position within the beat
  let beatPhase = (t % beatInterval) / beatInterval;
  
  // Pulse shape: exponential decay within each beat
  let sizeOffset = PULSE_SIZE * exp(-5 * beatPhase);
  let col = lerpColor(pulseColor, baseColor, beatPhase);
  
  fill(col);
  ellipse(width/2, height, BASE_SIZE + sizeOffset);
}