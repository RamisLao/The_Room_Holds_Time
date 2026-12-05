// The activation line: the vertical bar on the left where notes are "played".
// Notes reach it exactly at their start time. The area to its left is a solid
// block whose color follows the current section.
// Activation Point
// Seconds of music visible to the right of the line.
let LOOK_AHEAD = 5;
// X position of the line, in pixels of the 4K canvas.
let ACTIVATION_POINT_POS = 800;
let ACTIVATION_LINE_WIDTH = 40;
let BOTTOM_Y_POS = 0;
let TOP_Y_POS = 0;
let ACTIVATION_FADE_OUT_DURATION = 8000;

let activationFadeOutHasStarted = false;
let activationFadeOutStartTime;

function setupActivationPoint() {

}

// Event 24 is the closing section: the block fades away instead of changing color.
function drawActivationRect() {
  noStroke();

  if (currentEvent.idx == 24) {
    if (!activationFadeOutHasStarted) {
      activationFadeOutHasStarted = true;
      activationFadeOutStartTime = millis();
    }
    fadeOutActivationRect();
  }
  else if (currentEvent.type == "sleep") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "wake") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "feed") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "nappy") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "empty") {
    fill(DARK_GRAY);
  }
  
  rectMode(CORNER);
  rect(0, 0, ACTIVATION_POINT_POS, height);
}

function drawActivationLine() {
  if (currentEvent.idx == 24) {
    fadeOutActivationLine();
  }
  else if (currentEvent.type == "sleep") {
    stroke(WHITE);
  }
  else if (currentEvent.type == "wake") {
    stroke(WHITE);
  }
  else if (currentEvent.type == "feed") {
    stroke(DARK_BLUE);
  }
  else if (currentEvent.type == "nappy") {
    stroke(DARK_BLUE);
  }
  else if (currentEvent.type == "empty") {
    stroke(WHITE);
  }
  strokeWeight(ACTIVATION_LINE_WIDTH);
  
  line(ACTIVATION_POINT_POS, BOTTOM_Y_POS, ACTIVATION_POINT_POS, height - TOP_Y_POS);
}

function fadeOutActivationRect() {
  // How far along are we? (0 → 1 over 8 seconds)
  let elapsed = millis() - activationFadeOutStartTime;
  let progress = constrain(elapsed / ACTIVATION_FADE_OUT_DURATION, 0, 1);

  // Fade alpha (255 → 0)
  let alpha = lerp(255, 0, progress);

  fill([DARK_BLUE[0], DARK_BLUE[1], DARK_BLUE[2], alpha]);
}

function fadeOutActivationLine() {
  // How far along are we? (0 → 1 over 8 seconds)
  let elapsed = millis() - activationFadeOutStartTime;
  let progress = constrain(elapsed / ACTIVATION_FADE_OUT_DURATION, 0, 1);

  // Fade alpha (255 → 0)
  let alpha = lerp(255, 0, progress);

  stroke(255, 255, 255, alpha);  // RGBA with alpha
}