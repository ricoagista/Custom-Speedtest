const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Increase payload size limit for upload tests
app.use(express.raw({ limit: '500mb', type: 'application/octet-stream' }));

// Utility to generate random buffer
const randomBuffer = crypto.randomBytes(1024 * 1024); // 1MB buffer to repeat

// Ping endpoint for latency
app.get('/api/ping', (req, res) => {
    res.send('pong');
});

// Download endpoint
// Accepts size query param in MB (default 10)
app.get('/api/download', (req, res) => {
    const sizeMB = parseInt(req.query.size) || 10;
    const chunkSize = 1024 * 1024; // 1MB
    const totalChunks = sizeMB;

    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', sizeMB * chunkSize);

    let chunksSent = 0;
    
    const stream = () => {
        if (chunksSent >= totalChunks) {
            res.end();
            return;
        }

        // We can just reuse the same buffer for speed
        const ok = res.write(randomBuffer);
        chunksSent++;

        if (ok) {
            stream();
        } else {
            res.once('drain', stream);
        }
    };

    stream();
});

// Upload endpoint
app.post('/api/upload', (req, res) => {
    // We just need to receive the data. Express.raw hopefully handles standard consumption.
    // However, for speedtest, we might want to just consume the stream as fast as possible without storing.
    
    req.on('data', () => {
        // Discard data
    });

    req.on('end', () => {
        res.send('ok');
    });
});

app.listen(PORT, () => {
    console.log(`Speedtest server running on port ${PORT}`);
});
