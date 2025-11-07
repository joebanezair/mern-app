const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve React app
app.use(express.static(path.join(__dirname, 'react-app/build')));

// Handle all other routes and return React's index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'react-app/build', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
