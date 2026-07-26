const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('LINE Bot is running!');
});

app.post('/', (req, res) => {
  res.sendStatus(200);
});

module.exports = app;
