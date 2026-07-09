const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

const mockExtractedPlace = {
  placeName: 'Central Park',
  latitude: 40.785091,
  longitude: -73.968285,
};

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/extract', (_req, res) => {
  res.json(mockExtractedPlace);
});

app.get('/api/extract', (_req, res) => {
  res.json(mockExtractedPlace);
});

app.listen(port, () => {
  console.log(`SpotSaver backend listening on port ${port}`);
});
