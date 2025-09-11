// Activation Point
let LOOK_AHEAD = 5;
let ACTIVATION_POINT = 400;
let ACTIVATION_POINT_COLOR = [255, 255, 255];
let BOTTOM_Y_POS = 0;
let TOP_Y_POS = 0;

function drawActivationPoint() {
  stroke(ACTIVATION_POINT_COLOR);
  strokeWeight(30);
  line(ACTIVATION_POINT, BOTTOM_Y_POS, ACTIVATION_POINT, height - TOP_Y_POS);
  noStroke();
}