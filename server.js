const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

let visitCount = 0;

app.get('/', (req, res) => {
  visitCount++; // Increment visit count
  // Send HTML with the visit count dynamically inserted
  res.send(`
    <html>
      <head><title>Visit Counter</title></head>
      <body>
        <p>Hello World!</p>
        <p>This page has been visited ${visitCount} times.</p> <!-- Server-side rendered visit count -->
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
