const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number.parseInt(process.env.PORT || "3000", 10);
const PAGE_PATH = path.join(__dirname, "directadmin-upload", "index.html");

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`).pathname;

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
    res.end("Method Not Allowed");
    return;
  }

  if (pathname === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("ok");
    return;
  }

  if (pathname !== "/" && pathname !== "/index.html") {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("صفحه موردنظر پیدا نشد.");
    return;
  }

  fs.readFile(PAGE_PATH, (error, content) => {
    if (error) {
      console.error("Unable to read website entry file:", error);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("خطا در خواندن فایل صفحه اصلی.");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": content.length,
      "Cache-Control": "no-cache"
    });

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    res.end(content);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Foolad Machine local preview: http://${HOST}:${PORT}`);
  console.log("Press Ctrl+C to stop the server.");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Try another port, for example PORT=3001 npm run dev`);
  } else {
    console.error(error);
  }
  process.exitCode = 1;
});
