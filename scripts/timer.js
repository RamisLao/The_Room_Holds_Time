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
    strokeWeight(1);
    push();
    fill(TIMER_BG_COLOR);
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