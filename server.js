const express = require("express");
const next = require("next");
const compression = require("compression"); // Added compression

const port = parseInt(process.env.PORT, 10) || 4000;
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  // Enable GZIP compression for faster responses
  server.use(compression());

  // Handle all requests with Next.js
  server.all("*", (req, res) => {
    return handle(req, res);
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`✅ Server running on http://localhost:${port}`);
    console.log(`🌱 Environment: ${process.env.NODE_ENV}`);
  });
});
