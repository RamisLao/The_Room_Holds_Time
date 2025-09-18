// Activation Point
let LOOK_AHEAD = 5;
let ACTIVATION_POINT_POS = 400;
let ACTIVATION_LINE_WIDTH = 20;
let BOTTOM_Y_POS = 0;
let TOP_Y_POS = 0;

function setupActivationPoint() {
  
}

function drawActivationRect() {
  noStroke();
  if (currentEvent.type == "sleep") {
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
    fill(DARK_BLUE);
  }
  
  rectMode(CORNER);
  rect(0, 0, ACTIVATION_POINT_POS, height);
}

function drawActivationLine() {
  if (currentEvent.type == "sleep") {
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