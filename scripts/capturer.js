// Records the canvas and the audio to a .webm file, which became the video
// projected at the performances. Turn CAPTURE_VIDEO off to just watch it.
//
// The recording runs in real time, so a frame that takes too long to draw at
// 4K shows up as a glitch in the video. The final video was assembled from
// the clean parts of several takes.
let CAPTURE_VIDEO = true;
let CAPTURE_AUDIO = true;

let recorder;
let chunks;
let isCapturing = false;

function setupCapturer() {
    if (!CAPTURE_VIDEO) return;

    chunks = []
    chunks.length = 0;
    const canvas = document.querySelector('canvas');
    const videoStream = canvas.captureStream(30);

    // Routing the sound into the recording takes it away from the speakers,
    // so the piece plays silently while it's being captured.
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

    recorder = new MediaRecorder(videoStream, {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: 14_000_000 // increase bitrate for 4K
    });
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

// Runs when the recorder stops: joins the chunks and downloads the video.
function exportVideo(e) {
    const blob = new Blob(chunks, { type: 'video/webm' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'animation_with_audio.webm';
    a.click();
    URL.revokeObjectURL(a.href);
}

// An alternative kept for reference: writes chunks straight to disk with the
// File System Access API instead of holding the whole 4K video in memory.
// let CAPTURE_VIDEO = true;
// let CAPTURE_AUDIO = true;

// let recorder;
// let fileHandle;
// let writable;
// let isCapturing = false;

// async function setupCapturer() {
//   if (!CAPTURE_VIDEO) return;

//   const canvas = document.querySelector('canvas');
//   const videoStream = canvas.captureStream(30);

//   if (CAPTURE_AUDIO) {
//     const audioDest = getAudioContext().createMediaStreamDestination();
//     AUDIO_FULL_PIECE.disconnect();
//     AUDIO_FULL_PIECE.connect(audioDest);

//     audioDest.stream.getAudioTracks().forEach(track => {
//       videoStream.addTrack(track);
//     });
//   }

//   // Ask user where to save
//   fileHandle = await window.showSaveFilePicker({
//     suggestedName: 'animation_with_audio.webm',
//     types: [{ description: 'WebM video', accept: { 'video/webm': ['.webm'] } }]
//   });

//   writable = await fileHandle.createWritable();

//   recorder = new MediaRecorder(videoStream, {
//     mimeType: 'video/webm;codecs=vp9',
//     videoBitsPerSecond: 20_000_000 // reduce for stability
//   });

//   recorder.ondataavailable = async e => {
//     if (e.data && e.data.size > 0) {
//       await writable.write(e.data); // append chunk directly to disk
//     }
//   };

//   recorder.onstop = async () => {
//     await writable.close();
//     console.log('Recording saved successfully.');
//   };
// }

// function startCapturing() {
//   if (!CAPTURE_VIDEO) return;
//   isCapturing = true;
//   recorder.start(5000); // request ~5s chunks, but they go straight to file
// }

// function stopCapturing() {
//   if (!CAPTURE_VIDEO) return;
//   isCapturing = false;
//   recorder.stop(); // closes the file properly
// }