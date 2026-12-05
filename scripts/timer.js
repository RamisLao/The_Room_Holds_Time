// The clock at the top (MM:SS from the start of the piece), so everyone can
// see where they are in the piece. Positions are for the 4K canvas.
let TIMER_BG_COLOR;
let TIMER_FONT_COLOR;
let TIMER_TEXT_SIZE = 120;
let TIMER_TEXT_X_POS;
let TIMER_TEXT_Y_POS = 120;
let TIMER_RECT_X_POS = 1600;
let TIMER_RECT_Y_POS = 50;
let TIMER_RECT_WIDTH;
let TIMER_RECT_HEIGHT = 200;
let TIMER_RECT_CORNER_RADIUS = 25;

let isTimerRunning = false;

function setupTimer() {
    TIMER_TEXT_X_POS = width / 2;
    TIMER_RECT_WIDTH = width - 3200;
    TIMER_BG_COLOR = DARK_GRAY;
    TIMER_FONT_COLOR = WHITE;
}

function startTimer() {
    isTimerRunning = true;
}

function drawTimerDisplay(currentTime) {
    noStroke();
    push();
    specifyFillColorForTimer();
    rectMode(CORNER);
    rect(TIMER_RECT_X_POS, TIMER_RECT_Y_POS, TIMER_RECT_WIDTH, TIMER_RECT_HEIGHT, TIMER_RECT_CORNER_RADIUS);
    
    // Calculate elapsed time
    let elapsed = isTimerRunning ? currentTime : 0;
    let seconds = floor(elapsed) % 60;
    let minutes = floor(elapsed / 60);
    
    // Format time as MM:SS
    let timeString = nf(minutes, 2) + ":" + nf(seconds, 2);
    
    // Display timer
    textSize(TIMER_TEXT_SIZE);
    fill(TIMER_FONT_COLOR);
    setMainFont();
    text(timeString, TIMER_TEXT_X_POS, TIMER_TEXT_Y_POS);
    pop();
}

function specifyFillColorForTimer() {
  if (currentEvent.type == "sleep") {
    fill(DARK_GRAY);
  }
  else if (currentEvent.type == "wake") {
    fill(DARK_GRAY);
  }
  else if (currentEvent.type == "feed") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "nappy") {
    fill(DARK_BLUE);
  }
  else if (currentEvent.type == "empty") {
    fill(DARK_GRAY);
  }
}