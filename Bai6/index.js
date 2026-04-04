const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Ung dung Node.js dang chay tren Docker Multi-stage!</h1>');
});

app.listen(port, () => {
  console.log(`App dang chay tai http://localhost:${port}`);
});