
function preload() {
  loadFlute();
  loadClarinet();
  loadDb();
  loadFullPieace();
  loadFonts();
}

function setup() {
  createCanvas(1920, 1080);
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

  drawBackground();
  
  if (!isAudioStarted) {
    drawIntroText();
    return;
  }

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

function drawIntroText() {
  fill(255);
  setMainFont();
  text("Haz clic en cualquier lugar para comenzar la música", width/2, height/2);
}