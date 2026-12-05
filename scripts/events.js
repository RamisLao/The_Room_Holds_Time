// The structure of the piece: the sections of a day with a baby, with their
// start and end times in seconds of the recording.
//
//   type      sleep · wake · feed · nappy · empty: sets the colors and effects
//   material  fixed: written notes, shown on the score
//             free / polyrhythms: improvised, so their notes are hidden
//             (see shouldNotPlayNote) and an effect takes their place
// Events
let EVENTS = [
  {
    idx: 0,
    type: "sleep",
    startTime: 0,
    endTime: 6,
    material: "fixed"
  },
  {
    idx: 1,
    type: "wake",
    startTime: 6,
    endTime: 16.496,
    material: "fixed"
  },
  {
    idx: 2,
    type: "feed",
    startTime: 16.496,
    endTime: 51,
    material: "fixed"
  },
  {
    idx: 3,
    type: "empty",
    startTime: 51,
    endTime: 81,
    material: "fixed"
  },
  {
    idx: 4,
    type: "nappy",
    startTime: 81,
    endTime: 86.248,
    material: "polyrhythms"
  },
  {
    idx: 5,
    type: "empty",
    startTime: 86.248,
    endTime: 126,
    material: "fixed"
  },
  {
    idx: 6,
    type: "feed",
    startTime: 126,
    endTime: 143.248,
    material: "free"
  },
  {
    idx: 7,
    type: "empty",
    startTime: 143.248,
    endTime: 178.496,
    material: "fixed"
  },
  {
    idx: 8,
    type: "sleep",
    startTime: 178.496,
    endTime: 251,
    material: "fixed"
  },
  {
    idx: 9,
    type: "wake",
    startTime: 251,
    endTime: 261,
    material: "fixed"
  },
  {
    idx: 10,
    type: "nappy",
    startTime: 261,
    endTime: 265.496,
    material: "polyrhythms"
  },
  {
    idx: 11,
    type: "feed",
    startTime: 265.496,
    endTime: 296.248,
    material: "free"
  },
  {
    idx: 12,
    type: "sleep",
    startTime: 296.248,
    endTime: 365,
    material: "fixed"
  },
  {
    idx: 13,
    type: "wake",
    startTime: 365,
    endTime: 375,
    material: "fixed"
  },
  {
    idx: 14,
    type: "empty",
    startTime: 375,
    endTime: 397.496,
    material: "fixed"
  },
  {
    idx: 15,
    type: "feed",
    startTime: 397.496,
    endTime: 418.496,
    material: "free"
  },
  {
    idx: 16,
    type: "empty",
    startTime: 418.496,
    endTime: 454.496,
    material: "fixed"
  },
  {
    idx: 17,
    type: "feed",
    startTime: 454.496,
    endTime: 468,
    material: "free"
  },
  {
    idx: 18,
    type: "nappy",
    startTime: 468,
    endTime: 473.248,
    material: "polyrhythms"
  },
  {
    idx: 19,
    type: "sleep",
    startTime: 473.248,
    endTime: 491.588,
    material: "fixed"
  },
  {
    idx: 20,
    type: "wake",
    startTime: 491.588,
    endTime: 501.588,
    material: "fixed"
  },
  {
    idx: 21,
    type: "empty",
    startTime: 501.588,
    endTime: 550.496,
    material: "fixed"
  },
  {
    idx: 22,
    type: "nappy",
    startTime: 550.496,
    endTime: 554.248,
    material: "polyrhythms"
  },
  {
    idx: 23,
    type: "sleep",
    startTime: 554.248,
    endTime: 669,
    material: "fixed"
  },
  {
    idx: 24,
    type: "sleep",
    startTime: 669,
    endTime: 688,
    material: "fixed"
  },
]
let EVENTS_WITH_DURATION;
let EVENT_COLORS;
let NO_NOTES_EVENTS;
// Section changes that don't scroll in as a colored wall from the right
// (see drawEventChanges): the color stays the same, or the section comes right
// after a wake-up, whose eye-opening effect already makes the transition.
let EVENTS_CHANGES_TO_IGNORE = [0, 1, 2, 9, 10, 13, 14, 20, 21, 24];

// Index of the current section; only moves forward, like the audio.
let headEvent;
let lastEvent;
let currentEvent;
let scoreHasEnded;

// Precomputes durations and the list of sections whose notes are hidden.
function setupEvents() {
    scoreHasEnded = false;
    headEvent = 0;
    EVENT_COLORS = {
      "sleep": DARK_GRAY,
      "wake": DARK_GRAY,
      "feed": WHITE,
      "nappy": WHITE,
      "empty": DARK_BLUE,
    };
    
    NO_NOTES_EVENTS = [];
    EVENTS_WITH_DURATION = [];
    for (let i = 0; i < EVENTS.length; i++) {
      let event = EVENTS[i];
      event.duration = event.endTime - event.startTime;
      if (event.material == "free" || event.material == "polyrhythms") {
        NO_NOTES_EVENTS.push(event);
      }
      
      EVENTS_WITH_DURATION.push(event);
    }
    
    currentEvent = EVENTS_WITH_DURATION[headEvent];
    lastEvent = {type: -1, startTime: -1, endTime: -1};
  }

// Moves to the next section once its time has passed; past the last one, the score has ended.
function updateCurrentEvent(t) {
    let lastHeadEvent = headEvent;

    while(
      headEvent < EVENTS_WITH_DURATION.length &&
      EVENTS_WITH_DURATION[headEvent].startTime + EVENTS_WITH_DURATION[headEvent].duration < t - 1e-6
    ) {
      headEvent++;
    }

    if (lastHeadEvent != headEvent) {
      if (headEvent <= EVENTS_WITH_DURATION.length - 1) {
        lastEvent = currentEvent;
        currentEvent = EVENTS_WITH_DURATION[headEvent];
      }
      else {
          scoreHasEnded = true;
      }
    }
}

// True for notes inside free or polyrhythm sections, which the musicians improvise.
function shouldNotPlayNote(playTime) {
    for (let i = 0; i < NO_NOTES_EVENTS.length; i++) {
        if (playTime > NO_NOTES_EVENTS[i].startTime && playTime <= NO_NOTES_EVENTS[i].endTime) {
          // play first attack in 3rd and 4th nappy
          if (NO_NOTES_EVENTS[i].idx == 18 || NO_NOTES_EVENTS[i].idx == 22) {
            if (playTime < NO_NOTES_EVENTS[i].startTime + 0.1) return false;
          }
            
          return true;
        }
    }

    return false;
}

function eventsAreTheSame(event1, event2) {
    return event1.type == event2.type && event1.startTime == event2.startTime && event1.endTime == event2.endTime;
}

// Runs once when a section starts: switches the effects for that section.
function processNewEvent(newEvent) {
  if (newEvent.type == "sleep") {
    staticNoiseIsActive = false;
    smoothNoiseIsActive = false;
    wakeUpIsActive = false;
    starsIsActive = true;
  }
  else if (newEvent.type == "wake") {
    setupWakeUp(newEvent.startTime);
    staticNoiseIsActive = false;
    smoothNoiseIsActive = false;
    wakeUpIsActive = true;
    starsIsActive = true;
  }
  else if (newEvent.type == "feed" && newEvent.material == "fixed") {
    staticNoiseIsActive = false;
    smoothNoiseIsActive = false;
    wakeUpIsActive = false;
    starsIsActive = false;
  }
  else if (newEvent.type == "feed" && newEvent.material == "free") {
    staticNoiseIsActive = false;
    smoothNoiseIsActive = true;
    wakeUpIsActive = false;
    starsIsActive = false;
  }
  else if (newEvent.type == "nappy") {
    staticNoiseIsActive = true;
    smoothNoiseIsActive = false;
    wakeUpIsActive = false;
    starsIsActive = false;
  }
  else if (newEvent.type == "empty") {
    staticNoiseIsActive = false;
    smoothNoiseIsActive = false;
    wakeUpIsActive = false;
    starsIsActive = false;
  }
}

// Upcoming sections scroll in from the right like a wall of their color, so the
// musicians can see a change coming LOOK_AHEAD seconds ahead.
function drawEventChanges(currentTime) {
  noStroke();
  for (let i = headEvent; i < EVENTS_WITH_DURATION.length; i++) {
    if (EVENTS_CHANGES_TO_IGNORE.includes(i) ||
        i == currentEvent.idx) continue;

    let event  = EVENTS_WITH_DURATION[i];
    let timeToPlay = event.startTime - currentTime;

    if (timeToPlay > LOOK_AHEAD) break;

    // X position of the top left corner of the note
    let x = map(timeToPlay, LOOK_AHEAD, 0, width, ACTIVATION_POINT_POS + ACTIVATION_LINE_WIDTH / 2);

    // width of note, proportional to the visible duration
    // let w = map(event.duration, 0, LOOK_AHEAD, 0, width - ACTIVATION_POINT_POS);

    if (i == 11 || i == 18) {
      fill(LIGHT_GRAY); // Exception to make the event visible
    }
    else {
      fill(EVENT_COLORS[event.type]);
    }
    rect(x, 0, width, height);
  }
}

function drawBackground() {
  background(EVENT_COLORS[currentEvent.type]);
}

// Which section a note belongs to, to style it. Only checks the current, next
// and previous sections, since those are the only ones on screen.
function getEventFromNoteStart(noteStart) {
  if (noteStart > currentEvent.startTime && noteStart <= currentEvent.endTime) {
    return currentEvent;
  }

  if (headEvent < EVENTS_WITH_DURATION.length - 1) {
    let nextEvent = EVENTS_WITH_DURATION[headEvent + 1];

    if (noteStart > nextEvent.startTime) {
      return nextEvent;
    }
  }

  if (headEvent > 0) {
    let lastEvent = EVENTS_WITH_DURATION[headEvent - 1];

    if (noteStart <= lastEvent.endTime) {
      return lastEvent;
    }
  }
}