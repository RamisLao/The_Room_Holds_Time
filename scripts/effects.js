let NOISE_RESOLUTION = 12;
let WAKING_UP_DURATION = 10;
let EYE_COLOR;

let staticNoiseIsActive;
let smoothNoiseIsActive;
let wakeUpIsActive;
let wakingUpStartingTime;
let zOff = 0;

function setupEffects() {
  EYE_COLOR = WHITE;
}

function maybeDrawPreEffect(t) {
  if (wakeUpIsActive) {
    drawWakeUp(t);
  }
}

function maybeDrawPostEffect(t) {
  if (staticNoiseIsActive) {
    drawStaticNoise();
  }

  if (smoothNoiseIsActive) {
    drawSmoothNoise();
  }
}

function drawStaticNoise() {
  noStroke();
  for (let x = 0; x < width; x += NOISE_RESOLUTION) {
    for (let y = 0; y < height; y += NOISE_RESOLUTION) {
      let val = random(255);
      fill(val, 40); // semi-transparent
      rect(x, y, 8, 8); // coarse static
    }
  }
  stroke(WHITE);
}

function drawSmoothNoise() {
  noStroke();
  let noiseScale = 0.02; // controls how smooth across space
  let speed = 0.01;      // controls animation speed

  for (let x = 0; x < width; x += NOISE_RESOLUTION) {
    for (let y = 0; y < height; y += NOISE_RESOLUTION) {
      // noise() gives 0–1, scale to 0–255
      let val = noise(x * noiseScale, y * noiseScale, zOff) * 255;
      fill(val, 80); // semi-transparent
      rect(x, y, NOISE_RESOLUTION, NOISE_RESOLUTION);
    }
  }

  // move "through" noise space → animation
  zOff += speed;
}


function setupWakeUp(t) {
  wakingUpStartingTime = t;
}

function drawWakeUp(t) {
  // Progress 0 → 1 over 10 seconds
  let elapsed = t - wakingUpStartingTime;
  let progress = constrain(elapsed / WAKING_UP_DURATION, 0, 1);

  // Get current eye openness fraction (0 = closed, 1 = fully open)
  let openness = eyeTimeline(progress);

  // Convert to actual ellipse size
  let eyeHeight = openness * height;
  let eyeWidth = widthTimeline(progress);

  // Step 2: draw the eye opening
  fill(255);
  noStroke();
  ellipse(width / 2, height / 2, eyeWidth, eyeHeight);

  // Step 3: optional fade overlay to guarantee smooth full-white transition
  if (progress >= 0.9) {
    let fadeAmt = map(progress, 0.9, 1, 0, 255);
    fill(255, fadeAmt);
    rect(0, 0, width, height);
  }
}

// Defines the "blinking awake" sequence
function eyeTimeline(t) {
  // Keyframes:
  // 0.0 → closed (0)
  // 0.3 → half open (0.5)
  // 0.5 → quarter open (0.25)
  // 0.7 → half open again (0.5)
  // 1.0 → fully open (1.0 → slightly overshoot)

  if (t <= 0.3) {
    return lerp(0, 0.5, easeInOutQuad(t / 0.3));
  } else if (t <= 0.5) {
    return lerp(0.5, 0.25, easeInOutQuad((t - 0.3) / 0.2));
  } else if (t <= 0.7) {
    return lerp(0.25, 0.5, easeInOutQuad((t - 0.5) / 0.2));
  } else {
    return lerp(0.5, 1.2, easeInOutQuad((t - 0.7) / 0.3)); // overshoot a bit
  }
}

function widthTimeline(t) {
  if (t <= 0.7) {
    return width;
  } else {
    return lerp(width, width * 1.2, easeInOutQuad((t - 0.7) / 0.3));
  }
}

// Smooth easing for natural eyelid motion
function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}