// Notes
let CIRCLE_SIZE = 30;
let TAIL_HEIGHT = 20;
let EXTRA_DURATION = 5;

// Flute
let notesFlute;
let headFlute = 0;
let activeNotesFlute = [];
let yPositionFlute;
let BASE_CIRCLE_COLOR_FLUTE = [189, 60, 60];
let BASE_TAIL_COLOR_FLUTE = [189, 60, 60, 200];
let ACTIVE_CIRCLE_COLOR_FLUTE = [255, 0, 0];
let ACTIVE_TAIL_COLOR_FLUTE = [255, 0, 0, 200];

// Clarinet
let notesClarinet;
let headClarinet = 0;
let activeNotesClarinet = [];
let yPositionClarinet;
let BASE_CIRCLE_COLOR_CLARINET = [191, 191, 65];
let BASE_TAIL_COLOR_CLARINET = [191, 191, 65, 200];
let ACTIVE_CIRCLE_COLOR_CLARINET = [255, 255, 0];
let ACTIVE_TAIL_COLOR_CLARINET = [255, 255, 0, 200];

// Db
let notesDb;
let headDb = 0;
let activeNotesDb = [];
let yPositionDb;
let BASE_CIRCLE_COLOR_DB = [63, 63, 186];
let BASE_TAIL_COLOR_DB = [63, 63, 186, 200];
let ACTIVE_CIRCLE_COLOR_DB = [0, 0, 255];
let ACTIVE_TAIL_COLOR_DB = [0, 0, 255, 200];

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
  yPositionFlute = height / 2 - 150;
  yPositionClarinet = height / 2;
  yPositionDb = height / 2 + 150;
}

function updateHeadPointer(head, notes, t) {
  while (
    head < notes.length &&
    notes[head].time + notes[head].duration + EXTRA_DURATION < t - 1e-6
  ) {
    head++;
  }

  return head;
}

function updateAnimationProgress(activeNotes) {
  for (let i = 0; i < activeNotes.length; i++) {
    if (activeNotes[i].animationProgress < 1) {
        activeNotes[i].animationProgress += 0.1;
      }
  }
}

function drawNotes(head, notes, currentTime, activeNotes, noteType) {
  for (let i = head; i < notes.length; i++) {
    let n = notes[i];
    let timeToPlay = n.time - currentTime;

    if (timeToPlay > LOOK_AHEAD) break;
    if (timeIsInNoNoteEvent(n.time)) continue; // TODO Do not play notes that are in no notes events

    // X position of the top left corner of the note
    let x = map(timeToPlay, LOOK_AHEAD, 0, width, ACTIVATION_POINT);

    // width of note, proportional to the visible duration
    let w = map(n.duration, 0, LOOK_AHEAD, 0, width - ACTIVATION_POINT);

    // Check if note is crossing the activation point
    maybeAddNoteToActiveNotes(i, x, activeNotes);

    // Check if this note is currently animating
    let activeNote = activeNotes.find(an => an.id === i);

    if (activeNote) {
      if (noteType == "flute") {
        drawAnimatedNote(x, w, activeNote, yPositionFlute, BASE_CIRCLE_COLOR_FLUTE, BASE_TAIL_COLOR_FLUTE, ACTIVE_CIRCLE_COLOR_FLUTE, ACTIVE_TAIL_COLOR_FLUTE); 
      }
      else if (noteType == "clarinet") {
        drawAnimatedNote(x, w, activeNote, yPositionClarinet, BASE_CIRCLE_COLOR_CLARINET, BASE_TAIL_COLOR_CLARINET, ACTIVE_CIRCLE_COLOR_CLARINET, ACTIVE_TAIL_COLOR_CLARINET); 
      }
      else {
        drawAnimatedNote(x, w, activeNote, yPositionDb, BASE_CIRCLE_COLOR_DB, BASE_TAIL_COLOR_DB, ACTIVE_CIRCLE_COLOR_DB, ACTIVE_TAIL_COLOR_DB); 
      }
    }
    else {
      if (noteType == "flute") {
        drawRegularNote(x, w, yPositionFlute, BASE_CIRCLE_COLOR_FLUTE, BASE_TAIL_COLOR_FLUTE);
      }
      else if (noteType == "clarinet") {
        drawRegularNote(x, w, yPositionClarinet, BASE_CIRCLE_COLOR_CLARINET, BASE_TAIL_COLOR_CLARINET);
      }
      else {
        drawRegularNote(x, w, yPositionDb, BASE_CIRCLE_COLOR_DB, BASE_TAIL_COLOR_DB);
      }
    }
  }
}

function maybeAddNoteToActiveNotes(i, x, activeNotes) {
  let isCrossing = x <= ACTIVATION_POINT && (x + CIRCLE_SIZE/2) >= ACTIVATION_POINT;
    
    // If crossing and not already in activeNotes, add it
    if (isCrossing && !activeNotes.find(an => an.id === i)) {
      activeNotes.push({
        id: i,
        animationProgress: 0
      });
    }
}

function drawRegularNote(x, w, yPosition, circleColor, tailColor) {
  let animationScale = 1;

  drawNoteWithTail(x, yPosition, w, animationScale, circleColor, tailColor);
}

function drawAnimatedNote(
  x, w, activeNote, yPosition,
  baseCircleColor, baseTailColor,
  activeCircleColor, activeTailColor
) {
  let progress = activeNote.animationProgress; // 0 → 1
  let animationScale;
  let circleColor, tailColor;

  // --- Scale animation (grow then shrink) ---
  if (progress < 0.5) {
    // First half: 1 → 1.5
    animationScale = lerp(1, 1.5, progress * 2);
  } else {
    // Second half: 1.5 → 1
    animationScale = lerp(1.5, 1, (progress - 0.5) * 2);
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

  drawNoteWithTail(x, yPosition, w, animationScale, circleColor, tailColor);
}

// --- Color interpolation ---
// For colors we can interpolate the individual RGBA components
function lerpColorArray(c1, c2, amt) {
  return c1.map((v, i) => lerp(v, c2[i], amt));
}

function drawNoteWithTail(x, y, width, scale = 1, circleColor, tailColor) {  
  // Draw the tail as a triangle that extends from the circle
  fill(tailColor[0], tailColor[1], tailColor[2], tailColor[3]);
  noStroke();
  
  // Create a tapered tail using a custom shape
  beginShape();
  vertex(x + CIRCLE_SIZE/2, y - TAIL_HEIGHT/2);
  vertex(x + CIRCLE_SIZE/2 + width, y);
  vertex(x + CIRCLE_SIZE/2, y + TAIL_HEIGHT/2);
  endShape(CLOSE);
  
  // Draw the attack circle with scaling effect
  fill(circleColor[0], circleColor[1], circleColor[2]);
  noStroke();
  
  // Apply scaling by adjusting the circle size
  let scaledSize = CIRCLE_SIZE * scale;
  ellipse(x, y, scaledSize, scaledSize);
  
  // Add a highlight to the circle for more visual interest
  fill(255, 255, 255, 100);
  ellipse(x - scaledSize/6, y - scaledSize/6, scaledSize/3, scaledSize/3);
}
