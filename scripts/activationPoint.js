// Activation Point
let LOOK_AHEAD = 5;
let ACTIVATION_POINT_POS = 400;
let ACTIVATION_LINE_WIDTH = 20;
let BOTTOM_Y_POS = 0;
let TOP_Y_POS = 0;
let ACTIVATION_FADE_OUT_DURATION = 8000;

let activationFadeOutHasStarted = false;
let activationFadeOutStartTime;

function setupActivationPoint() {
  
}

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