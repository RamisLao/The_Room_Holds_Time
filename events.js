// Events
let events = [
  {
    type: "sleep",
    startTime: 0,
    endTime: 6,
    material: "fixed"
  },
  {
    type: "wake",
    startTime: 6,
    endTime: 16.496,
    material: "fixed"
  },
  {
    type: "feed",
    startTime: 16.496,
    endTime: 51,
    material: "fixed"
  },
  {
    type: "empty",
    startTime: 51,
    endTime: 81,
    material: "fixed"
  },
  {
    type: "nappy",
    startTime: 81,
    endTime: 86.248,
    material: "polyrhythms"
  },
  {
    type: "empty",
    startTime: 86.248,
    endTime: 126,
    material: "fixed"
  },
  {
    type: "feed",
    startTime: 126,
    endTime: 143.248,
    material: "free"
  },
  {
    type: "empty",
    startTime: 143.248,
    endTime: 178.496,
    material: "fixed"
  },
  {
    type: "sleep",
    startTime: 178.496,
    endTime: 261,
    material: "fixed"
  },
  {
    type: "nappy",
    startTime: 261,
    endTime: 265.496,
    material: "polyrhythms"
  },
  {
    type: "feed",
    startTime: 265.496,
    endTime: 296.248,
    material: "free"
  },
  {
    type: "sleep",
    startTime: 296.248,
    endTime: 375,
    material: "fixed"
  },
  {
    type: "empty",
    startTime: 375,
    endTime: 397.496,
    material: "fixed"
  },
  {
    type: "feed",
    startTime: 397.496,
    endTime: 418.496,
    material: "free"
  },
  {
    type: "empty",
    startTime: 418.496,
    endTime: 454.496,
    material: "fixed"
  },
  {
    type: "feed",
    startTime: 454.496,
    endTime: 468,
    material: "free"
  },
  {
    type: "nappy",
    startTime: 468,
    endTime: 473.248,
    material: "polyrhythms"
  },
  {
    type: "sleep",
    startTime: 473.248,
    endTime: 500.248,
    material: "fixed"
  },
  {
    type: "empty",
    startTime: 500.248,
    endTime: 550.496,
    material: "fixed"
  },
  {
    type: "nappy",
    startTime: 550.496,
    endTime: 554.248,
    material: "polyrhythms"
  },
  {
    type: "sleep",
    startTime: 554.248,
    endTime: 669,
    material: "fixed"
  },
]
let eventsFull;
let eventColors;
let headEvent;
let lastEvent;
let currentEvent;
let noNotesEvents;
let scoreHasEnded;

function setupEvents() {
    scoreHasEnded = false;
    headEvent = 0;
    currentEvent = events[headEvent];
    lastEvent = currentEvent;
    eventColors = {
      "sleep": BLUE_DIANNE,
      "empty": BLUE_DIANNE,
      "wake": BLUE_DIANNE,
      "feed": WHITE,
      "nappy": WHITE,
    };

    noNotesEvents = [];
    eventsFull = [];
    for (let i = 0; i < events.length; i++) {
        let event = events[i];
        event.duration = event.endTime - event.startTime;
        if (event.material == "free" || event.material == "polyrhythms") {
          noNotesEvents.push(event);
        }
        
        eventsFull.push(event);
    }
}

function updateCurrentEvent(currentTime) {
    if (currentTime > currentEvent.endTime) {
        headEvent++;

        if (headEvent <= events.length - 1) {

            // Remove event from noNotesEvents if the event is done
            if (lastEvent.material == "free" || lastEvent.material == "polyrhythms") {
                let index = noNotesEvents.indexOf(lastEvent);
                noNotesEvents.splice(index, 1);
            }

            lastEvent = currentEvent;
            currentEvent = events[headEvent];
        }
        else {
            scoreHasEnded = true;
        }
    }
}

function timeIsInNoNoteEvent(currentTime) {
    for (let i = 0; i < noNotesEvents.length; i++) {
        if (currentTime > noNotesEvents[i].startTime && currentTime <= noNotesEvents[i].endTime) {
            return true;
        }
    }

    return false;
}

function eventsAreTheSame(event1, event2) {
    return event1.type == event2.type && event1.startTime == event2.startTime && event1.endTime == event2.endTime;
}

function processNewEvent(newEvent) {
  if (newEvent.type == "sleep") {

    noiseIsActive = false;
    wakeUpIsActive = false;
  }
  else if (newEvent.type == "wake") {
    setupWakeUp(newEvent.startTime);
    
    noiseIsActive = false;
    wakeUpIsActive = true;
  }
  else if (newEvent.type == "feed") {

    noiseIsActive = false;
    wakeUpIsActive = false;
  }
  else if (newEvent.type == "nappy") {

    noiseIsActive = true;
    wakeUpIsActive = false;
  }
  else if (newEvent.type == "empty") {

    noiseIsActive = false;
    wakeUpIsActive = false;
  }
}

function drawEventChanges(currentTime) {
  return;

  for (let i = 0; i < eventsFull.length; i++) {
    let event  = eventsFull[i];
    let timeToPlay = event.startTime - currentTime;

    if (timeToPlay > LOOK_AHEAD) break;

    // X position of the top left corner of the note
    let x = map(timeToPlay, LOOK_AHEAD, 0, width, ACTIVATION_POINT_POS);

    // width of note, proportional to the visible duration
    let w = map(event.duration, 0, LOOK_AHEAD, 0, width - ACTIVATION_POINT_POS);

    fill(255, 255, 255);
    rect(x, 0, width * 2, height);
  }
}

function drawBackground() {
  background(eventColors[currentEvent.type]);
}