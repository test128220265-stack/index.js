const express = require('express');
const app = express();

app.use(express.json());

app.all('/', (req, res) => {
  res.status(200).send('OK');
});

module.exports = app;
