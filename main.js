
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
  setupCapturer();
}

function draw() {
  if (scoreHasEnded) {
    stopCapturing();
  }

  if (noiseIsActive) {
    background(255);
  }
  else {
    background(0);
  }
  
  if (!isAudioStarted) {
    drawIntroText();
    return;
  }
  
  let t = audioFullPiece.currentTime(); // in seconds

  drawEventChanges(t);
  drawTimerDisplay(t);
  drawMetronome(t);
  drawActivationPoint();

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

  drawNotes(headFlute, notesFlute, t, activeNotesFlute, "flute");
  drawNotes(headClarinet, notesClarinet, t, activeNotesClarinet, "clarinet");
  drawNotes(headDb, notesDb, t, activeNotesDb, "db");

  if (noiseIsActive) {
    drawNoise();
  }
}

function mousePressed() {
  if (!isAudioStarted) {
    playAudios();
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