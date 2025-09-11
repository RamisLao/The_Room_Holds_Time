let timerRunning = false;

function setupTimer() {
    timerRunning = true;
}

function drawTimerDisplay(currentTime) {
    push();
    fill(50);
    stroke(100);
    strokeWeight(2);
    rect(800, 40, width - 1600, 80, 10);
    
    // Calculate elapsed time
    let elapsed = timerRunning ? currentTime : 0;
    let seconds = floor(elapsed) % 60;
    let minutes = floor(elapsed / 60);
    
    // Format time as MM:SS
    let timeString = nf(minutes, 2) + ":" + nf(seconds, 2);
    
    // Display timer
    textSize(40);
    fill(255);
    noStroke();
    text(timeString, width / 2, 80);
    pop();
}