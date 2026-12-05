// The Room Holds Time: an animated score for live musicians.
//
// The sketch plays the recorded piece and draws, frame by frame, what the
// players need to stay in sync: each note scrolls in from the right and is
// "played" when it reaches the activation line on the left. The background
// changes with the sections of the piece (sleep, wake, feed, nappy, empty).
//
// Time comes from the audio file, not from frame counts, so the picture never
// drifts from the music, even when a 4K frame takes longer to draw.
//
// All scripts share p5's global mode: each file in scripts/ owns one part
// (notes, events, metronome...) and exposes setupX() / drawX() functions
// that main.js calls in order. index.html loads them before this file.

let INTRO_TEXT_SIZE = 120;

// p5 waits for everything loaded here before calling setup().
function preload() {
  loadFlute();
  loadClarinet();
  loadDb();
  loadFullPieace();
  loadFonts();
}

// The canvas is a fixed 4K frame (the video was projected large behind the
// musicians). pixelDensity(1) keeps it at exactly 3840x2160 on high-DPI screens.
function setup() {
  pixelDensity(1);
  createCanvas(3840, 2160);
  textAlign(CENTER, CENTER);
  textSize(32);

  setupNotes();
  setupEvents();
  setupMetronome();
  setupTimer();
  setupActivationPoint();
  setupCapturer();
  setupEffects();
}

// One frame. Order matters: what's drawn later sits on top
// (background, activation zone, upcoming sections, notes, metronome, effects, timer, fades).
function draw() {
  if (scoreHasEnded) {
    stopCapturing();
  }
  
  // The audio clock drives everything below.
  let t = AUDIO_FULL_PIECE.currentTime(); // in seconds

  // Section changes switch the visual effects on and off.
  updateCurrentEvent(t);
  if (!eventsAreTheSame(lastEvent, currentEvent)) {
    lastEvent = currentEvent;
    processNewEvent(currentEvent);
  }
  
  // Skip notes that are long gone, so each frame only walks the visible ones.
  headFlute = updateHeadPointer(headFlute, notesFlute, t);
  headClarinet = updateHeadPointer(headClarinet, notesClarinet, t);
  headDb = updateHeadPointer(headDb, notesDb, t);
  
  updateAnimationProgress(activeNotesFlute);
  updateAnimationProgress(activeNotesClarinet);
  updateAnimationProgress(activeNotesDb);

  if (!isAudioStarted) {
    drawWaitingBg();
    return;
  }

  drawBackground();

  drawActivationRect(); 
  drawActivationLine();
  maybeDrawPreEffect(t);
  
  drawEventChanges(t);
  
  drawNotes(headFlute, notesFlute, t, activeNotesFlute, "flute");
  drawNotes(headClarinet, notesClarinet, t, activeNotesClarinet, "clarinet");
  drawNotes(headDb, notesDb, t, activeNotesDb, "db");
  
  drawMetronome(t);
  
  maybeDrawPostEffect(t);
  drawTimerDisplay(t);

  if (!fadeInIsDone) {
    drawFadeIn();
  }

  maybeDrawFadeOut(t);
}

// Browsers only allow audio after a user gesture, so a click starts the piece,
// the timer and the video recording together.
function mousePressed() {
  if (!isAudioStarted) {
    playAudios();
    setupFadeIn();
  }

  if (!isTimerRunning) {
    startTimer();
  }

  if (!isCapturing) {
    startCapturing();
  }
}

function drawWaitingBg() {
  background([0, 0, 0, 255]);
}