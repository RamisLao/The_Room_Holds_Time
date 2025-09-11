// FullPiece
let audioFullPiece;

// Loop
let isAudioStarted = false;

function loadFullPieace() {
  audioFullPiece = loadSound("./mp3/fullPiece.mp3");
}

function playAudios() {
  // Iniciar audio solo cuando el usuario hace clic
    userStartAudio().then(function() {
      audioFullPiece.play();
      // audioFullPiece.jump(30);
      isAudioStarted = true;
    }).catch(function(error) {
      console.error("Error al iniciar audio:", error);
    });
}