/* Lokaler Server für die Widerrufsfunktion. Aufruf:
   WIDERRUF_MAIL_MOCK=1 node scripts/widerruf-dev-server.js */
var http = require("http");
var fs = require("fs");
var path = require("path");
var handler = require("../api/widerruf.js");

var root = path.join(__dirname, "..");
var port = Number(process.env.PORT || 4173);

var types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4"
};

function send(res, status, body, type) {
  res.writeHead(status, { "Content-Type": type || "text/plain; charset=utf-8" });
  res.end(body);
}

function resolveFile(urlPath) {
  var clean = decodeURIComponent(urlPath.split("?")[0]);
  if (clean === "/") clean = "/index.html";
  var candidates = [clean];
  if (!path.extname(clean)) {
    candidates.push(clean + ".html");
    candidates.push(path.join(clean, "index.html"));
  }
  for (var i = 0; i < candidates.length; i++) {
    var full = path.normalize(path.join(root, candidates[i]));
    if (!full.startsWith(root)) continue;
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  }
  return null;
}

var server = http.createServer(function (req, res) {
  if (req.url.split("?")[0] === "/api/widerruf") {
    handler(req, res);
    return;
  }
  var file = resolveFile(req.url);
  if (!file) {
    send(res, 404, "Nicht gefunden");
    return;
  }
  var ext = path.extname(file);
  send(res, 200, fs.readFileSync(file), types[ext] || "application/octet-stream");
});

server.listen(port, "127.0.0.1", function () {
  console.log("Widerruf-Dev-Server auf http://127.0.0.1:" + port);
});
