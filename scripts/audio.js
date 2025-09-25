// FullPiece
let AUDIO_FULL_PIECE;

// Loop
let isAudioStarted = false;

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