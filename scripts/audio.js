// The recording the animation follows. Its playback position is the master
// clock for the whole sketch (see draw() in main.js).
// FullPiece
let AUDIO_FULL_PIECE;

// Loop
let isAudioStarted = false;

// fullPieceExtra.mp3 is the piece padded to 688.01 s: a little past the end of
// the last section (688 s), so the score can detect its own end and stop
// recording. clickOnly.mp3 is the click track, handy for checking timing.
function loadFullPieace() {
  AUDIO_FULL_PIECE = loadSound("./mp3/fullPieceExtra.mp3");
  //AUDIO_FULL_PIECE = loadSound("./mp3/clickOnly.mp3");
}

function playAudios() {
  // Iniciar audio solo cuando el usuario hace clic
    userStartAudio().then(function() {
      AUDIO_FULL_PIECE.play();
      //AUDIO_FULL_PIECE.setVolume(0);
      //AUDIO_FULL_PIECE.jump(11 * 60 + 10);
      isAudioStarted = true;
    }).catch(function(error) {
      console.error("Error al iniciar audio:", error);
    });
}