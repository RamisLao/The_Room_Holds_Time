// The notes of the three written parts (flute, clarinet, double bass), one row
// each. A note is a circle (its start) with a tail whose length is its duration.
// It scrolls left and is played when the circle reaches the activation line,
// where it grows, turns orange and its tail wriggles.
//
// The note data (json/*.json) is a list of { time, duration } in seconds,
// exported from the score, so the animation is generated from the music
// instead of being animated by hand.
// Notes
let CIRCLE_SIZE = 110;
let PROPORTION_ON_MAX_SIZE = 1.5;
let TAIL_HEIGHT = 70;
// Seconds a note stays on screen after it ends.
let EXTRA_DURATION = 5;
// Notes that started more than 10 s ago are not drawn.
let PREVALENCE_AFTER_ACTIVATION_POINT = -10;
let TAIL_ALPHA = 180;
let NOTES_STROKE_WEIGHT = 10;

let Y_POS_FLUTE;
let Y_POS_FLUTE_OFFSET = -500;
let BASE_CIRCLE_COLOR_FLUTE;
let BASE_TAIL_COLOR_FLUTE;
let ACTIVE_CIRCLE_COLOR_FLUTE;
let ACTIVE_TAIL_COLOR_FLUTE;

let Y_POS_CLARINET;
let Y_POS_CLARINET_OFFSET = 0;
let BASE_CIRCLE_COLOR_CLARINET;
let BASE_TAIL_COLOR_CLARINET;
let ACTIVE_CIRCLE_COLOR_CLARINET;
let ACTIVE_TAIL_COLOR_CLARINET;

let Y_POS_DB;
let Y_POS_DB_OFFSET = 500;
let BASE_CIRCLE_COLOR_DB;
let BASE_TAIL_COLOR_DB;
let ACTIVE_CIRCLE_COLOR_DB;
let ACTIVE_TAIL_COLOR_DB;

// For each part: the notes, a "head" index (the first note still on screen)
// and the notes currently animating after crossing the line.
// Flute
let notesFlute;
let headFlute = 0;
let activeNotesFlute = [];

// Clarinet
let notesClarinet;
let headClarinet = 0;
let activeNotesClarinet = [];

// Db
let notesDb;
let headDb = 0;
let activeNotesDb = [];

function loadFlute() {
  loadJSON("./json/flute.json", data => {
    // ordered by time
    notesFlute = Object.values(data).sort((a, b) => a.time - b.time);
  });
}

function loadClarinet() {
  loadJSON("./json/clarinet.json", data => {
    // ordered by time
    notesClarinet = Object.values(data).sort((a, b) => a.time - b.time);
  });
}

function loadDb() {
  loadJSON("./json/db.json", data => {
    // ordered by time
    notesDb = Object.values(data).sort((a, b) => a.time - b.time);
  });
}

function setupNotes() {
  BASE_CIRCLE_COLOR_FLUTE = LIGHT_YELLOW;
  BASE_TAIL_COLOR_FLUTE = LIGHT_YELLOW;
  ACTIVE_CIRCLE_COLOR_FLUTE = LIGHT_ORANGE;
  ACTIVE_TAIL_COLOR_FLUTE = LIGHT_ORANGE;
  BASE_CIRCLE_COLOR_CLARINET = LIGHT_YELLOW_DOWN;
  BASE_TAIL_COLOR_CLARINET = LIGHT_YELLOW_DOWN;
  ACTIVE_CIRCLE_COLOR_CLARINET = LIGHT_ORANGE;
  ACTIVE_TAIL_COLOR_CLARINET = LIGHT_ORANGE;
  BASE_CIRCLE_COLOR_DB = LIGHT_YELLOW_DOWNX2;
  BASE_TAIL_COLOR_DB = LIGHT_YELLOW_DOWNX2;
  ACTIVE_CIRCLE_COLOR_DB = LIGHT_ORANGE;
  ACTIVE_TAIL_COLOR_DB = LIGHT_ORANGE;

  Y_POS_FLUTE = height / 2 + Y_POS_FLUTE_OFFSET;
  Y_POS_CLARINET = height / 2 + Y_POS_CLARINET_OFFSET;
  Y_POS_DB = height / 2 + Y_POS_DB_OFFSET;
}

// Moves the head past notes that have left the screen. The notes are sorted by
// time, so drawing can start at the head and stop at the first note that's
// too far ahead, instead of walking all of them every frame.
function updateHeadPointer(head, notes, t) {
  while (
    head < notes.length &&
    notes[head].time + notes[head].duration + EXTRA_DURATION < t - 1e-6
  ) {
    head++;
  }

  return head;
}

// Advances the play animation of notes that crossed the line (10 frames from 0 to 1).
function updateAnimationProgress(activeNotes) {
  for (let i = 0; i < activeNotes.length; i++) {
    if (activeNotes[i].animationProgress < 1) {
        activeNotes[i].animationProgress += 0.1;
      }
  }
}

// Draws one part. x comes from how far ahead the note is in time: LOOK_AHEAD
// seconds away is the right edge, 0 seconds is the activation line.
function drawNotes(head, notes, currentTime, activeNotes, noteType) {
  for (let i = head; i < notes.length; i++) {
    let n = notes[i];
    let timeToPlay = n.time - currentTime;

    if (timeToPlay > LOOK_AHEAD) break;
    if (shouldNotPlayNote(n.time) || timeToPlay < PREVALENCE_AFTER_ACTIVATION_POINT) continue;

    // X position of the top left corner of the note
    let x = map(timeToPlay, LOOK_AHEAD, 0, width, ACTIVATION_POINT_POS + ACTIVATION_LINE_WIDTH / 2 + CIRCLE_SIZE / 2);

    // width of note, proportional to the visible duration
    let w = map(n.duration, 0, LOOK_AHEAD, 0, width - ACTIVATION_POINT_POS - ACTIVATION_LINE_WIDTH / 2 - CIRCLE_SIZE / 2);

    // Check if note is crossing the activation point
    maybeAddNoteToActiveNotes(i, x, activeNotes);

    // Check if this note is currently animating
    let activeNote = activeNotes.find(an => an.id === i);

    if (activeNote) {
      if (noteType == "flute") {
        drawAnimatedNote(x, w, activeNote, Y_POS_FLUTE, BASE_CIRCLE_COLOR_FLUTE, BASE_TAIL_COLOR_FLUTE, ACTIVE_CIRCLE_COLOR_FLUTE, ACTIVE_TAIL_COLOR_FLUTE, n.time); 
      }
      else if (noteType == "clarinet") {
        drawAnimatedNote(x, w, activeNote, Y_POS_CLARINET, BASE_CIRCLE_COLOR_CLARINET, BASE_TAIL_COLOR_CLARINET, ACTIVE_CIRCLE_COLOR_CLARINET, ACTIVE_TAIL_COLOR_CLARINET, n.time); 
      }
      else {
        drawAnimatedNote(x, w, activeNote, Y_POS_DB, BASE_CIRCLE_COLOR_DB, BASE_TAIL_COLOR_DB, ACTIVE_CIRCLE_COLOR_DB, ACTIVE_TAIL_COLOR_DB, n.time); 
      }
    }
    else {
      if (noteType == "flute") {
        drawRegularNote(x, w, Y_POS_FLUTE, BASE_CIRCLE_COLOR_FLUTE, BASE_TAIL_COLOR_FLUTE, n.time);
      }
      else if (noteType == "clarinet") {
        drawRegularNote(x, w, Y_POS_CLARINET, BASE_CIRCLE_COLOR_CLARINET, BASE_TAIL_COLOR_CLARINET, n.time);
      }
      else {
        drawRegularNote(x, w, Y_POS_DB, BASE_CIRCLE_COLOR_DB, BASE_TAIL_COLOR_DB, n.time);
      }
    }
  }
}

// A note starts its play animation the first frame its circle touches the line.
function maybeAddNoteToActiveNotes(i, x, activeNotes) {
  let isCrossing = x <= ACTIVATION_POINT_POS && (x + CIRCLE_SIZE/2) >= ACTIVATION_POINT_POS;
    
    // If crossing and not already in activeNotes, add it
    if (isCrossing && !activeNotes.find(an => an.id === i)) {
      activeNotes.push({
        id: i,
        animationProgress: 0
      });
    }
}

function drawRegularNote(x, w, yPosition, circleColor, tailColor, noteStart) {
  let animationScale = 1;

  drawNoteWithTail(x, yPosition, w, animationScale, circleColor, tailColor, false, noteStart);
}

// A played note: grows then shrinks back, and blends from its base color to orange.
function drawAnimatedNote(
  x, w, activeNote, yPosition,
  baseCircleColor, baseTailColor,
  activeCircleColor, activeTailColor,
  noteStart
) {
  let progress = activeNote.animationProgress; // 0 → 1
  let animationScale;
  let circleColor, tailColor;

  // --- Scale animation (grow then shrink) ---
  if (progress < 0.5) {
    animationScale = lerp(1, PROPORTION_ON_MAX_SIZE, progress * 2);
  } else {
    animationScale = lerp(PROPORTION_ON_MAX_SIZE, 1, (progress - 0.5) * 2);
  }

  if (progress < 0.5) {
    // Blend from base → active in the first half
    let amt = progress * 2;
    circleColor = lerpColorArray(baseCircleColor, activeCircleColor, amt);
    tailColor   = lerpColorArray(baseTailColor, activeTailColor, amt);
  } else {
    // Stay at active color in second half
    circleColor = activeCircleColor;
    tailColor   = activeTailColor;
  }

  drawNoteWithTail(x, yPosition, w, animationScale, circleColor, tailColor, true, noteStart);
}

// The tail tapers from the circle to a point. Played notes get a wavy tail
// built from a sine wave that's strongest near the circle.
function drawNoteWithTail(x, y, width, scale = 1, circleColor, tailColor, wriggle = false, noteStart) {  
  fill(tailColor[0], tailColor[1], tailColor[2], TAIL_ALPHA);
  specifyStrokeForNotes(noteStart);
  
  if (wriggle) {
    let segments = 12; // smoothness
    let tailLength = width;
    let tailAmplitude = 10 * scale; // vibration amplitude
    let tailFreq = 0.25; // speed of vibration

    beginShape();
    // --- Top edge ---
    for (let i = 0; i <= segments; i++) {
      let t = i / segments;
      let px = x + CIRCLE_SIZE/2 + tailLength * t;
      let offset = sin(frameCount * tailFreq + t * PI * 2) * tailAmplitude * (1 - t);
      
      // taper height → from full TAIL_HEIGHT near circle to 0 at the tip
      let halfHeight = (TAIL_HEIGHT/2) * (1 - t);
      let py = y - halfHeight + offset;
      vertex(px, py);
    }

    // --- Bottom edge (reverse order) ---
    for (let i = segments; i >= 0; i--) {
      let t = i / segments;
      let px = x + CIRCLE_SIZE/2 + tailLength * t;
      let offset = sin(frameCount * tailFreq + t * PI * 2 + PI) * tailAmplitude * (1 - t);
      
      let halfHeight = (TAIL_HEIGHT/2) * (1 - t);
      let py = y + halfHeight + offset;
      vertex(px, py);
    }
    endShape(CLOSE);
  } else {
    // Static triangle tail
    beginShape();
    vertex(x + CIRCLE_SIZE/2, y - TAIL_HEIGHT/2);
    vertex(x + CIRCLE_SIZE/2 + width, y);
    vertex(x + CIRCLE_SIZE/2, y + TAIL_HEIGHT/2);
    endShape(CLOSE);
  }

  // --- Circle (same as before) ---
  fill(circleColor[0], circleColor[1], circleColor[2]);
  let scaledSize = CIRCLE_SIZE * scale;
  ellipse(x, y, scaledSize, scaledSize);
}

// An outline that keeps notes readable over dark sections.
function specifyStrokeForNotes(noteStart) {

  let event = getEventFromNoteStart(noteStart);

  if (event.type == "sleep") {
    stroke([255, 255, 255, 150]);
    strokeWeight(NOTES_STROKE_WEIGHT);
  }
  else if (event.type == "wake") {
    stroke([255, 255, 255, 150]);
    strokeWeight(NOTES_STROKE_WEIGHT);
  }
  else if (event.type == "feed") {
    stroke(DARK_BLUE);
    strokeWeight(0);
  }
  else if (event.type == "nappy") {
    stroke(WHITE);
    strokeWeight(0);
  }
  else if (event.type == "empty") {
    stroke(DARK_BLUE);
    strokeWeight(0);
  }
}