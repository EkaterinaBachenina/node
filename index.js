const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let notes = [];

app.get('/notes', (req, res) => {
  res.json(notes);
});

app.post('/notes', (req, res) => {
  const note = { ...req.body, id: Date.now() };
  notes.push(note);
  res.status(201).json(note);
});

app.put('/notes/update', (req, res) => {
  const { id, text, tag, date } = req.body;
  notes = notes.map(n => n.id === id ? { ...n, text, tag, date } : n);
  res.json({ success: true });
});

app.delete('/notes/delete', (req, res) => {
  const { id } = req.body;
  notes = notes.filter(n => n.id !== id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
