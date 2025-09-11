// Activation Point
let LOOK_AHEAD = 5;
let ACTIVATION_POINT = 400;
let ACTIVATION_POINT_COLOR = [255, 255, 255];

function drawActivationPoint() {
  stroke(ACTIVATION_POINT_COLOR);
  strokeWeight(30);
  line(ACTIVATION_POINT, 250, ACTIVATION_POINT, height - 250);
  noStroke();
}