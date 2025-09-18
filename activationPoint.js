// Activation Point
let LOOK_AHEAD = 5;
let ACTIVATION_POINT_POS = 400;
let ACTIVATION_LINE_WIDTH = 10;
let BOTTOM_Y_POS = 0;
let TOP_Y_POS = 0;
let activationPointColor;

function setupActivationPoint() {
  activationPointColor = WHITE;
}

function drawActivationPoint() {
  stroke(WHITE);
  strokeWeight(ACTIVATION_LINE_WIDTH);
  line(ACTIVATION_POINT_POS, BOTTOM_Y_POS, ACTIVATION_POINT_POS, height - TOP_Y_POS);

  noStroke();
  if (currentEvent.type == "sleep") {
    fill(BLUE_DIANNE);
  }
  else if (currentEvent.type == "wake") {
    fill(BLUE_DIANNE);
  }
  else if (currentEvent.type == "feed") {
    fill(WHITE);
  }
  else if (currentEvent.type == "nappy") {
    fill(WHITE);
  }
  else if (currentEvent.type == "empty") {
    fill(BLUE_DIANNE);
  }
    
  rectMode(CORNER);
  rect(0, 0, ACTIVATION_POINT_POS, height);
}