let NOISE_RESOLUTION = 12;

function drawNoise() {
  noStroke();
  for (let x = 0; x < width; x += NOISE_RESOLUTION) {
    for (let y = 0; y < height; y += NOISE_RESOLUTION) {
      let val = random(255);
      fill(val, 40); // semi-transparent
      rect(x, y, 8, 8); // coarse static
    }
  }
}