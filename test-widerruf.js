/* Prüfung der Widerrufsfunktion. Aufruf: node test-widerruf.js */
var fs = require("fs");
var path = require("path");
var api = require("./api/widerruf.js");

var failed = 0;

function ok(name, cond) {
  if (cond) console.log("ok", name);
  else {
    failed += 1;
    console.error("FAIL", name);
  }
}

var good = api.parseWithdrawal({
  name: "Ada Beispiel",
  email: "Ada@Example.com",
  product: "Persönlicher Bericht",
  purchaseDate: "2026-12-20",
  reference: "pi_123",
  confirmed: true
});
ok("gültige Angaben", good.data && good.data.email === "ada@example.com");

ok("ohne Bestätigung", api.parseWithdrawal({
  name: "Ada",
  email: "ada@example.com",
  product: "Bericht",
  confirmed: false
}).error === "confirm");

ok("honeypot", api.parseWithdrawal({
  name: "Ada",
  email: "ada@example.com",
  product: "Bericht",
  website: "https://spam.example",
  confirmed: true
}).spam === true);

ok("ungültige Mail", api.parseWithdrawal({
  name: "Ada",
  email: "keine-mail",
  product: "Bericht",
  confirmed: true
}).error === "email");

var stamp = api.berlinStamp(new Date("2027-01-01T12:00:00Z"));
ok("Berlin-Zeit enthält Uhrzeit", /\d{2}:\d{2}:\d{2}/.test(stamp));

var text = api.withdrawalText(good.data, stamp);
ok("Bestätigung nennt Produkt", text.indexOf("Persönlicher Bericht") !== -1);
ok("Bestätigung nennt Europe/Berlin", text.indexOf("Europe/Berlin") !== -1);

function walk(dir, files) {
  fs.readdirSync(dir).forEach(function (name) {
    var full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      if (name === "node_modules" || name === ".git") return;
      walk(full, files);
    } else if (name.endsWith(".html")) files.push(full);
  });
}

var pages = [];
walk(__dirname, pages);
ok("HTML-Seiten gefunden", pages.length > 100);
pages.forEach(function (file) {
  var html = fs.readFileSync(file, "utf8");
  var rel = path.relative(__dirname, file);
  ok(rel + " hat Vertrag widerrufen", html.indexOf('href="/widerruf"') !== -1 && html.indexOf("Vertrag widerrufen") !== -1);
  ok(rel + " lädt consent.js", html.indexOf("consent.js") !== -1);
});

var agb = fs.readFileSync(path.join(__dirname, "agb.html"), "utf8");
ok("AGB nennt Stripe als Vertragspartner", agb.indexOf("Bei Käufen über Stripe-Zahlungslinks bin ich dein Vertragspartner.") !== -1);
ok("AGB enthält Muster-Widerrufsformular", agb.indexOf("Muster-Widerrufsformular") !== -1);
ok("AGB ohne Gedankenstrich", agb.indexOf("\u2013") === -1 && agb.indexOf("\u2014") === -1);

if (failed) {
  console.error(failed + " Fehler");
  process.exit(1);
}
console.log("alle Prüfungen ok");
