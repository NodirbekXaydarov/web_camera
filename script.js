const startCameraBtn = document.getElementById('start-camera-btn');
const cameraWrapper = document.querySelector('.camera-wrapper');
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('capture-btn');
const closeBtn = document.getElementById('close-btn');

let cameraStream = null;

startCameraBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 }
            },
            audio: false
        });

        cameraStream = stream;
        video.srcObject = stream;
        startCameraBtn.style.display = 'none';
        cameraWrapper.style.display = 'block';

    } catch (err) {
        console.error("Kameraga ulanishda xatolik:", err);
        alert("Kameraga ulanib bo'lmadi. Brauzerga ruxsat berganingizni yoki kamera band emasligini tekshiring.");
    }
});

closeBtn.addEventListener('click', () => {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
    }
    video.srcObject = null;
    cameraStream = null;

    cameraWrapper.style.display = 'none';
    startCameraBtn.style.display = 'block';
});

captureBtn.addEventListener('click', () => {
    if (!cameraStream) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `rasm-${Date.now()}.png`;
    link.click();
});