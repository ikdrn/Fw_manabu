const express = require('express');

const app = express();
const items = [];

app.use(express.json());

app.get('/items', (_, res) => res.json(items));

app.post('/items', (req, res) => {
  if (!req.body?.name) return res.status(400).json({ message: 'name is required' });
  const item = { id: items.length + 1, name: req.body.name };
  items.push(item);
  return res.status(201).json(item);
});

app.listen(3001, () => console.log('Express API: http://localhost:3001/items'));
