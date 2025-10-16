const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

let visitCount = 0;

app.get('/', (req, res) => {
  visitCount++;
  res.send(`
    <html>
      <head><title>Visit Counter</title></head>
      <body>
        <p>Hello World!</p>
        <script>
          console.log("This page has been visited ${visitCount} times");
        </script>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
