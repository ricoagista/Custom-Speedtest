const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const startBtn = document.getElementById('start-btn');
const statusMsg = document.getElementById('status-message');
const pingVal = document.getElementById('ping-val');
const downloadVal = document.getElementById('download-val');
const uploadVal = document.getElementById('upload-val');

// Theme Logic
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.className = savedTheme;
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.className = 'dark-mode';
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-mode')) {
        body.classList.replace('light-mode', 'dark-mode');
        localStorage.setItem('theme', 'dark-mode');
    } else {
        body.classList.replace('dark-mode', 'light-mode');
        localStorage.setItem('theme', 'light-mode');
    }
});

// Speedtest Logic
startBtn.addEventListener('click', async () => {
    startBtn.disabled = true;
    startBtn.textContent = 'Running...';

    resetValues();

    try {
        await runPingTest();
        await runDownloadTest();
        await runUploadTest();
        statusMsg.textContent = 'Test Completed';
    } catch (err) {
        console.error(err);
        statusMsg.textContent = 'Error occurred';
    } finally {
        startBtn.disabled = false;
        startBtn.textContent = 'Start Test';
    }
});

function resetValues() {
    pingVal.textContent = '--';
    downloadVal.textContent = '--';
    uploadVal.textContent = '--';
    statusMsg.textContent = 'Preparing...';
}

async function runPingTest() {
    statusMsg.textContent = 'Testing Ping...';
    const pings = [];
    for (let i = 0; i < 5; i++) {
        const start = performance.now();
        await fetch('/api/ping');
        const end = performance.now();
        pings.push(end - start);
    }
    const avgPing = pings.reduce((a, b) => a + b, 0) / pings.length;
    pingVal.textContent = Math.round(avgPing);
}

async function runDownloadTest() {
    statusMsg.textContent = 'Testing Download...';
    const startTime = performance.now();
    const sizeInMB = 10; // Request 10MB
    const response = await fetch(`/api/download?size=${sizeInMB}`);
    const reader = response.body.getReader();

    let receivedLength = 0;

    while (true) {
        const { done, value } = await reader.read();

        if (done) {
            break;
        }

        receivedLength += value.length;

        // Calculate current speed
        const currentTime = performance.now();
        const durationSeconds = (currentTime - startTime) / 1000;
        const bitsLoaded = receivedLength * 8;
        const speedBps = bitsLoaded / durationSeconds;
        const speedMbps = (speedBps / (1024 * 1024)).toFixed(2);

        downloadVal.textContent = speedMbps;
    }
}

async function runUploadTest() {
    statusMsg.textContent = 'Testing Upload...';

    // Generate 5MB of random data
    const sizeInMB = 5;
    const chunk = new Uint8Array(1024 * 1024); // 1MB chunk
    // We will just send the same chunk multiple times to save memory

    const startTime = performance.now();
    let uploadedBytes = 0;

    // We can't easily stream upload with fetch in all browsers and track progress effectively without XHR 
    // or more complex streams (which are experimental).
    // For simplicity, we'll try to send a few large chunks and measure time.

    // Easier approach: Use XHR for upload progress
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/upload', true);

        // Create a large payload
        const payload = new Uint8Array(sizeInMB * 1024 * 1024);
        // We leave it empty (zeros) for speed, or fill if needed. Zeros are fine for bandwidth test usually, 
        // unless compression is involved. HTTPS/TLS might compress?
        // Let's assume raw TCP speed.

        xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
                const currentTime = performance.now();
                const durationSeconds = (currentTime - startTime) / 1000;
                if (durationSeconds > 0) {
                    const bitsLoaded = e.loaded * 8;
                    const speedBps = bitsLoaded / durationSeconds;
                    const speedMbps = (speedBps / (1024 * 1024)).toFixed(2);
                    uploadVal.textContent = speedMbps;
                }
            }
        };

        xhr.onload = () => resolve();
        xhr.onerror = () => reject();

        xhr.send(payload);
    });
}
