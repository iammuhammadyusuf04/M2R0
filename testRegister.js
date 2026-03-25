const http = require('http');

const body = JSON.stringify({
    name: "Test",
    email: "saidahmadovich004@gmail.com",
    password: "123456"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
    }
};

const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        console.log("Server javobi:", data);
    });
});

req.on('error', (e) => {
    console.error("Ulanish xatosi:", e.message);
});

req.write(body);
req.end();
