let TIMER_BG_COLOR;
let TIMER_FONT_COLOR;

let isTimerRunning = false;

function setupTimer() {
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
    rect(800, 50, width - 1600, 100, 10);
    
    // Calculate elapsed time
    let elapsed = isTimerRunning ? currentTime : 0;
    let seconds = floor(elapsed) % 60;
    let minutes = floor(elapsed / 60);
    
    // Format time as MM:SS
    let timeString = nf(minutes, 2) + ":" + nf(seconds, 2);
    
    // Display timer
    textSize(60);
    fill(TIMER_FONT_COLOR);
    setMainFont();
    text(timeString, width / 2, 85);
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