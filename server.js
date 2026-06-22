const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

let trackingData = {
  checked: {},
  giftData: {}
};

app.get('/api/data', (req, res) => {
  res.json(trackingData);
});

app.post('/api/check', (req, res) => {
  const { name } = req.body;
  trackingData.checked[name] = !trackingData.checked[name];
  res.json({ success: true, checked: trackingData.checked });
});

app.post('/api/gift', (req, res) => {
  const { name, field, value } = req.body;
  if (!trackingData.giftData[name]) {
    trackingData.giftData[name] = {};
  }
  trackingData.giftData[name][field] = value;
  res.json({ success: true });
});

app.post('/api/export', (req, res) => {
  res.json({ data: trackingData });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
