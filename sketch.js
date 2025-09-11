
function preload() {
  loadFlute();
  loadClarinet();
  loadDb();
  loadFullPieace();
}

function setup() {
  createCanvas(1920, 1080);
  textAlign(CENTER, CENTER);
  textSize(32);

  setupNotes();
  setupEvents();
  setupMetronome();
}

function draw() {
  if (noiseIsActive) {
    background(255);
  }
  else {
    background(0);
  }
  
  if (!isAudioStarted) {
    fill(255);
    text("Haz clic en cualquier lugar para comenzar la música", width/2, height/2);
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

  if (!timerRunning) {
    startTimer();
  }
}