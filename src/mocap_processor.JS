// FILE: src/mocap_processor.js
document.addEventListener('DOMContentLoaded', () => {
    const videoElement = document.getElementById('input-video');
    const canvasElement = document.getElementById('mocap-canvas');
    const canvasCtx = canvasElement.getContext('2d');
    const outputConsole = document.getElementById('mocap-output');

    // Initialize MediaPipe Pose
    const pose = new Pose({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
    });

    pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });

    pose.onResults((results) => {
        canvasCtx.save();
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
        canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
        
        if (results.poseLandmarks) {
            // Draw skeleton
            canvasCtx.strokeStyle = '#00bcd4';
            canvasCtx.lineWidth = 2;
            // Simplified drawing for brevity: connect shoulders to hips
            const landmarks = results.poseLandmarks;
            const drawLine = (i1, i2) => {
                canvasCtx.beginPath();
                canvasCtx.moveTo(landmarks[i1].x * canvasElement.width, landmarks[i1].y * canvasElement.height);
                canvasCtx.lineTo(landmarks[i2].x * canvasElement.width, landmarks[i2].y * canvasElement.height);
                canvasCtx.stroke();
            };
            drawLine(11, 12); // Shoulders
            drawLine(11, 23); // Left torso
            drawLine(12, 24); // Right torso
            drawLine(23, 24); // Hips
            
            outputConsole.textContent = `Status: Tracking ${results.poseLandmarks.length} landmarks.\nReady to apply to rig.`;
        }
        canvasCtx.restore();
    });

    document.getElementById('btn-process-mocap')?.addEventListener('click', async () => {
        const file = document.getElementById('mocap-video-input').files[0];
        if (!file) return;
        
        outputConsole.textContent = "Status: Processing video locally...";
        const url = URL.createObjectURL(file);
        videoElement.src = url;
        
        videoElement.onloadeddata = () => {
            canvasElement.width = videoElement.videoWidth;
            canvasElement.height = videoElement.videoHeight;
            videoElement.play();
            
            const processFrame = async () => {
                if (videoElement.paused || videoElement.ended) return;
                await pose.send({ image: videoElement });
                requestAnimationFrame(processFrame);
            };
            processFrame();
        };
    });

    document.getElementById('btn-apply-to-rig')?.addEventListener('click', () => {
        outputConsole.textContent += "\nAction: Mapping landmark deltas to active skeleton bones... (Simulation)";
        // In a full implementation, this would calculate quaternion rotations from landmark positions 
        // and apply them to the THREE.Skeleton bones stored in window.APP.Store.getState().activeModel
    });
});