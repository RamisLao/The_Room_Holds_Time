function drawNoise() {
  noStroke();
  for (let x = 0; x < width; x += 8) {
    for (let y = 0; y < height; y += 8) {
      let val = random(255);
      fill(val, 40); // semi-transparent
      rect(x, y, 8, 8); // coarse static
    }
  }
}