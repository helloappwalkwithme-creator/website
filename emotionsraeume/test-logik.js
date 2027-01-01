/* Rechnung des Typ-Tests. Aufruf: node emotionsraeume/test-logik.js */
var assert = require("assert");
var api = require("./test.js");

function eq(name, got, want) {
  assert.strictEqual(got, want, name + " got " + got + " want " + want);
  console.log("ok", name);
}

function alle(typIndex) {
  return api.FRAGEN.map(function () { return typIndex; });
}

eq("16 fragen", api.FRAGEN.length, 16);
eq("4 typen", api.TYPEN.length, 4);
eq("11 raeume", api.ROOMS.length, 11);

var typen = { macher: 0, kaempfer: 1, rueckzieher: 2, anpasser: 3 };
api.FRAGEN.forEach(function (f, i) {
  assert.ok(f.optionen && f.optionen.length === 4, "frage " + i + " braucht 4 antworten");
  assert.ok(f.text.length <= 70, "frage zu lang: " + f.text);
  var seen = {};
  f.optionen.forEach(function (o) {
    assert.ok(typen[o.typ] !== undefined, "unbekannter typ " + o.typ);
    assert.ok(o.offen >= 0 && o.offen <= 10, "offen ausserhalb");
    seen[o.typ] = true;
  });
  eq("frage " + i + " deckt alle typen", Object.keys(seen).length, 4);
});

["macher", "kaempfer", "rueckzieher", "anpasser"].forEach(function (id, idx) {
  var r = api.auswerten(alle(idx));
  eq("typ " + id, r.typ.id, id);
  eq("kein neben bei eindeutig " + id, r.neben, null);
  eq("drei raeume " + id, r.klein.length, 3);
  assert.ok(r.basis.indexOf("Dieser Typ basiert auf") === 0, "basis fehlt");
});

var gemischt = alle(0);
var n;
for (n = 0; n < 7; n++) gemischt[n] = 1;
var nah = api.auswerten(gemischt);
eq("macher bleibt vorn", nah.typ.id, "macher");
eq("kaempfer als neben", nah.neben && nah.neben.id, "kaempfer");

var rueck = api.werte(alle(2));
eq("rueckzieher naehe klein", rueck.liebe <= 3, true);
eq("ungueltig", api.werte([1, 2, 3]), null);

api.ROOMS.forEach(function (r) {
  assert.ok(r.signals && r.signals.length >= 3, r.id + " signale");
  assert.ok(r.first && r.first.length >= 3, r.id + " uebung");
});
console.log("ok signale und erste uebung");

eq("8 einschaetzungen", api.SCHAETZUNG.length, 8);

function hoch() {
  return { selbstwert: 4, kontrolle: 4, scham: 4, trauer: 4, angst: 4, naehe: 4, aerger: 4, fuermich: 4 };
}
function nahDran(raeume) {
  var s = {};
  api.SCHAETZUNG.forEach(function (item) {
    if (!item.raum) { s[item.id] = 2; return; }
    var v = raeume[item.raum];
    s[item.id] = v >= 7 ? 3 : v >= 4 ? 2 : 1;
  });
  s.kontrolle = 2;
  return s;
}

var macherHoch = api.auswerten(alle(0), hoch());
assert.ok(macherHoch.fleck && macherHoch.fleck.saetze.length >= 1, "fleck fehlt");
assert.ok(macherHoch.fleck.zusammenfassung.indexOf("Selbstwert") !== -1, "macher selbstwert");
assert.ok(macherHoch.fleck.johari.indexOf("Johari") !== -1, "johari");
console.log("ok macher blinder fleck", macherHoch.fleck.zusammenfassung);

var kaempferHoch = api.auswerten(alle(1), hoch());
assert.ok(kaempferHoch.fleck.zusammenfassung.indexOf("Ärger") !== -1 || kaempferHoch.fleck.zusammenfassung.indexOf("direkt") !== -1, "kaempfer aerger");
console.log("ok kaempfer blinder fleck");

var passend = api.auswerten(alle(0), nahDran(api.werte(alle(0))));
assert.ok(passend.fleck.zusammenfassung.indexOf("nah beieinander") !== -1, "kein grosser fleck");
console.log("ok kein grosser fleck");

eq("ohne schaetzung kein fleck", api.auswerten(alle(0)).fleck, null);
console.log("alle faelle ok");
