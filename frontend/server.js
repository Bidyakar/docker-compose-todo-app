const express = require('express');
const path = require('node:path');

const app = express();
const port = Number(process.env.PORT) || 3000;
const backendUrl = process.env.FLASK_BACKEND_URL || 'http://backend:8000';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function forwardToBackend(req, res) {
  try {
    const url = new URL(req.originalUrl, backendUrl);
    const response = await fetch(url, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.method === 'GET' ? undefined : JSON.stringify(req.body),
    });
    const responseBody = await response.text();

    res.status(response.status);
    res.type(response.headers.get('content-type') || 'application/json');
    res.send(responseBody);
  } catch (error) {
    console.error('Unable to reach the Flask backend:', error);
    res.status(502).json({ error: 'The backend service is unavailable.' });
  }
}

app.all(['/api', '/submittodoitem'], forwardToBackend);

app.listen(port, '0.0.0.0', () => {
  console.log(`Frontend listening on port ${port}`);
});
