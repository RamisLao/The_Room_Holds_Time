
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

  setupEvents();
  setupMetronome();
}

function draw() {
  background(0);
  
  if (!isAudioStarted) {
    fill(255);
    text("Haz clic en cualquier lugar para comenzar la música", width/2, height/2);
    return;
  }
  
  let t = audioFullPiece.currentTime(); // in seconds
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

  drawNotes(headFlute, notesFlute, t, activeNotesFlute, height / 2 - 150, "flute");
  drawNotes(headClarinet, notesClarinet, t, activeNotesClarinet, height / 2, "clarinet");
  drawNotes(headDb, notesDb, t, activeNotesDb, height / 2 + 150, "db");

  if (noiseIsActive) {
    drawNoise();
  }
}

function mousePressed() {
  if (!isAudioStarted) {
    playAudios();
  }

  if (!timerRunning) {
    setupTimer();
  }
}