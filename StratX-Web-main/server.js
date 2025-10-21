const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// This 'serves' all files from the current directory
app.use(express.static(__dirname));

// This sends the 'index.html' file when a user visits the main page (/)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Game server is running at http://localhost:${PORT}`);
});