let INTRO_TEXT_SIZE = 120;

function preload() {
  loadFlute();
  loadClarinet();
  loadDb();
  loadFullPieace();
  loadFonts();
}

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

function draw() {
  if (scoreHasEnded) {
    stopCapturing();
  }
  
  let t = AUDIO_FULL_PIECE.currentTime(); // in seconds

  updateCurrentEvent(t);
  if (!eventsAreTheSame(lastEvent, currentEvent)) {
    lastEvent = currentEvent;
    processNewEvent(currentEvent);
  }
  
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