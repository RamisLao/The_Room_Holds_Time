let isTimerRunning = false;
let timerBgColor;
let timerFontColor;

function setupTimer() {
    timerBgColor = DARK_GRAY;
    timerFontColor = WHITE;
}

function startTimer() {
    isTimerRunning = true;
}

function drawTimerDisplay(currentTime) {
    strokeWeight(1);
    push();
    fill(timerBgColor);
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
    fill(timerFontColor);
    setMainFont();
    text(timeString, width / 2, 85);
    pop();
}