let CAPTURE_VIDEO = false;
let CAPTURE_AUDIO = false;

let recorder;
let chunks;
let isCapturing = false;

function setupCapturer() {
    if (!CAPTURE_VIDEO) return;

    chunks = []
    chunks.length = 0;
    const canvas = document.querySelector('canvas');
    const videoStream = canvas.captureStream(30);

    if (CAPTURE_AUDIO) {
        // Create a MediaStreamDestination from p5.sound's AudioContext
        audioDest = getAudioContext().createMediaStreamDestination();
        AUDIO_FULL_PIECE.disconnect(); // disconnect from default output
        AUDIO_FULL_PIECE.connect(audioDest); // connect to the destination
    
        // Merge audio into video stream
        audioDest.stream.getAudioTracks().forEach(track => {
            videoStream.addTrack(track);
        });
    }

    recorder = new MediaRecorder(videoStream);
    recorder.ondataavailable = e => {
        if (e.data.size) chunks.push(e.data);
    };
    recorder.onstop = exportVideo;
}

function startCapturing() {
    if (!CAPTURE_VIDEO) return;

    isCapturing = true;
    recorder.start();
}

function stopCapturing() {
    if (!CAPTURE_VIDEO) return;

    isCapturing = false;
    recorder.stop();
}

function exportVideo(e) {
    const blob = new Blob(chunks, { type: 'video/webm' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'animation_with_audio.webm';
    a.click();
    URL.revokeObjectURL(a.href);
}