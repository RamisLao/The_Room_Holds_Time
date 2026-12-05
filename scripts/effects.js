// Full-screen effects tied to the sections of the piece:
//   sleep: twinkling stars          wake: an eye blinking open
//   feed (free material): soft moving noise
//   nappy: TV-like static
// processNewEvent() in events.js switches them on and off.
// Also the fade in from black at the start and the fade out at the end.
let NOISE_RESOLUTION = 24;
let SMOOTH_NOISE_SCALE = 0.02;
let SMOOTH_NOISE_SPEED = 0.01;
let SMOOTH_NOISE_ALPHA = 80;

let WAKING_UP_DURATION = 10;
let EYE_COLOR;

let NUM_STARS = 150;
let BASE_STAR_SIZE_MIN = 0.01;
let BASE_STAR_SIZE_MAX = 0.05;

let FADE_IN_DURATION = 2000;
let FADE_OUT_DURATION = 2000;

let stars;
let staticNoiseIsActive;
let smoothNoiseIsActive;
let starsIsActive;
let wakeUpIsActive;
let wakingUpStartingTime;
let zOff = 0;
let fadeInStartTime;
let fadeInIsDone;
let fadeOutStartTime;
let fadeOutHasStarted;

function setupEffects() {
  EYE_COLOR = WHITE;
  stars = [];
  fadeInIsDone = false;
  fadeOutHasStarted = false;

  //Loop through however many stars you want
	for (i = 0; i < NUM_STARS; i++){
		
		// Create a new 'star' object, to store an X and Y value.
		// Assign each X and Y value a random number within the 
		// bounds of the sketch.
		
		// This is not really an object, just a short way to store
		// 2 variables (since we need both x and y)
		
		let star = {
			x:random(0,width),
			y:random(0,height)
		};
		
		// Add this 'star' to the array from before.
		stars.push(star);		
	}
}

// Drawn under the notes.
function maybeDrawPreEffect(t) {
  if (wakeUpIsActive) {
    drawWakeUp(t);
  }

  if (starsIsActive) {
    drawStars();
  }
}

// Drawn over the notes.
function maybeDrawPostEffect(t) {
  if (staticNoiseIsActive) {
    drawStaticNoise();
  }

  if (smoothNoiseIsActive) {
    drawSmoothNoise();
  }
}

function setupFadeIn() {
  fadeInStartTime = millis();
}

function drawFadeIn() {
  let elapsed = millis() - fadeInStartTime;
  let progress = constrain(elapsed / FADE_IN_DURATION, 0, 1);

  let alpha = lerp(255, 0, progress);

  fill([0, 0, 0, alpha]);
  rect(0, 0, width, height);

  if (alpha == 1) {
    fadeInIsDone = true;
  }
}

// 686 s: two seconds before the last section ends.
function maybeDrawFadeOut(t) {
  if (t >= 686) {
    if (!fadeOutHasStarted) {
      fadeOutStartTime = millis();
      fadeOutHasStarted = true;
    }

    let elapsed = millis() - fadeOutStartTime;
    let progress = constrain(elapsed / FADE_OUT_DURATION, 0, 1);

    let alpha = lerp(0, 255, progress);

    fill([0, 0, 0, alpha]);
    rect(0, 0, width, height);
  }
}

function drawStaticNoise() {
  noStroke();
  for (let x = 0; x < width; x += NOISE_RESOLUTION) {
    for (let y = 0; y < height; y += NOISE_RESOLUTION) {
      let val = random(255);
      fill(val, 40); // semi-transparent
      rect(x, y, 16, 16); // coarse static
    }
  }
  stroke(WHITE);
}

function drawSmoothNoise() {
  noStroke();
  let noiseScale = SMOOTH_NOISE_SCALE; // controls how smooth across space
  let speed = SMOOTH_NOISE_SPEED;      // controls animation speed

  for (let x = 0; x < width; x += NOISE_RESOLUTION) {
    for (let y = 0; y < height; y += NOISE_RESOLUTION) {
      let val = noise(x * noiseScale, y * noiseScale, zOff) * 255; 
      fill(val, SMOOTH_NOISE_ALPHA); // semi-transparent 
      rect(x, y, NOISE_RESOLUTION, NOISE_RESOLUTION);
    }
  }

  // move "through" noise space → animation
  zOff += speed;
}

function setupWakeUp(t) {
  wakingUpStartingTime = t;
}

// The "wake" sections: a white eye opens, half closes, then opens wide
// over WAKING_UP_DURATION seconds, ending in a full-white frame. Uses the
// music's time, not millis(), so it lines up with the score.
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

  if (progress > 0.7) {
    let activationPointColor = activationPointColorTimeline(progress);
    stroke(activationPointColor);
    strokeWeight(ACTIVATION_LINE_WIDTH);
    line(ACTIVATION_POINT_POS, BOTTOM_Y_POS, ACTIVATION_POINT_POS, height - TOP_Y_POS);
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

function activationPointColorTimeline(t) {
  if (t <= 0.7) {
    return WHITE;
  }
  else {
    return lerpColorArray(WHITE, DARK_BLUE, easeInOutQuad((t - 0.7) / 0.3));
  }
}

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - pow(-2 * x + 2, 2) / 2;
}

// Each star gets a new random size every frame, which makes them twinkle.
function drawStars() {
  noStroke();
  // Beginning of stars loops
	// Loop through all the stars in the array
	for (i = 0; i < NUM_STARS; i++){
		
		// Define local variables based on the X and Y values of *this* star.
		// This is not strictly necessary, but it makes the code a bit
		// easier to read. 
		let x = stars[i].x;
		let y = stars[i].y;
		
		// Define colour of star
		fill(255);
		
		// Draw an ellipse with this particular star's X and Y value,
		// Also, choose a random size fore this frame. The random size 
		// is what gives us the glittery effect.
		
		ellipse(x,y,random(2.5,25),random(2.5,25));
	}
	//End of stars loop
}