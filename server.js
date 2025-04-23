const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let latestBPM = 0;  // Store latest BPM

// Route to get BPM
app.get('/heartbeat', (req, res) => {
  res.json({ bpm: latestBPM });
});

// Route to update BPM
app.post('/heartbeat', (req, res) => {
  if (req.body.bpm) {
    latestBPM = req.body.bpm;
    console.log("Updated BPM:", latestBPM);
    res.sendStatus(200);
  } else {
    res.status(400).send("Missing 'bpm'");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
