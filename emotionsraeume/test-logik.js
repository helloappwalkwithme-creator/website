/* Rechnung des Emotionsräume-Tests. Aufruf: node emotionsraeume/test-logik.js */
var assert = require("assert");
var api = require("./test.js");

function eq(name, got, want) {
  assert.strictEqual(got, want, name + " got " + got + " want " + want);
  console.log("ok", name);
}

function fuellen(wertFuer) {
  return api.FRAGEN.map(function (f) {
    var raumOffen = typeof wertFuer === "function" ? wertFuer(f.raum) : wertFuer;
    if (f.reverse) return raumOffen;
    return 4 - raumOffen;
  });
}

eq("22 fragen", api.FRAGEN.length, 22);
eq("11 raeume", api.ROOMS.length, 11);
eq("2 spiegel", api.SPIEGEL.length, 2);

var zaehlung = {};
api.ROOMS.forEach(function (r) { zaehlung[r.id] = 0; });
var reverse = 0;
api.FRAGEN.forEach(function (f) {
  zaehlung[f.raum] += 1;
  if (f.reverse) reverse += 1;
  assert.ok(f.text.length <= 62, "frage zu lang: " + f.text);
});
api.ROOMS.forEach(function (r) {
  eq(r.id + " zwei fragen", zaehlung[r.id], 2);
});
eq("elf reverse", reverse, 11);

var offen = api.werte(fuellen(4));
api.ROOMS.forEach(function (r) { eq("offen " + r.id, offen[r.id], 10); });
var zu = api.werte(fuellen(0));
api.ROOMS.forEach(function (r) { eq("zu " + r.id, zu[r.id], 0); });

var gemischt = fuellen(function (id) {
  if (id === "trauer") return 0;
  if (id === "scham") return 1;
  return 4;
});
var r = api.auswerten(gemischt, "trennung");
eq("trauer klein", r.raeume.trauer, 0);
eq("scham klein", r.raeume.scham, 2.5);
eq("schluessel trauer", r.schluessel && r.schluessel.zuerst, "trauer");
eq("lage trennung", r.lageSatz.indexOf("sie weg") !== -1, true);
eq("kompensation trauer", api.kompensationRaum("trauer", { aerger: 8, trauer: 0 }).indexOf("Ärger") !== -1, true);
api.ROOMS.forEach(function (r) {
  assert.ok(r.signals && r.signals.length >= 3, r.id + " signale");
  assert.ok(r.first && r.first.length >= 3, r.id + " uebung");
});
console.log("ok signale und erste uebung");
assert.ok(r.titel.length > 10, "titel fehlt");
console.log("ok titel", r.titel);

eq("ungueltig", api.werte([1, 2, 3]), null);

if (!process.exitCode) console.log("alle faelle ok");
