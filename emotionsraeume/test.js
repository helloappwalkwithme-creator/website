/* Emotionsräume-Test. Rechnung im Browser. Lead und Mail erst nach dem E-Mail-Tor. */
(function (factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document !== "undefined" && api.boot) api.boot();
})(function () {
  "use strict";

  var SKALA = [
    { wert: 0, text: "Trifft nicht zu", stufe: 1 },
    { wert: 1, text: "Eher nicht", stufe: 2 },
    { wert: 2, text: "Teils, teils", stufe: 3 },
    { wert: 3, text: "Eher schon", stufe: 4 },
    { wert: 4, text: "Trifft zu", stufe: 5 }
  ];

  var LAGE = {
    id: "lage",
    art: "lage",
    frage: "Was ist gerade bei dir los?",
    antworten: [
      { wert: "trennung", text: "Sie ist weg oder die Beziehung ist am Ende" },
      { wert: "job", text: "Der Job ist weg oder steht auf der Kippe" },
      { wert: "leer", text: "Ich funktioniere noch, innen ist es leer" },
      { wert: "familie", text: "Familie oder Freunde ziehen sich zurück" },
      { wert: "unklar", text: "Schwer zu sagen, aber so geht es nicht weiter" }
    ]
  };

  var ROOMS = [
    {
      id: "freude", name: "Freude", short: "Freude", ideal: 9,
      closed: "Freude wird oft gebremst: „Nicht zu früh freuen.“ Dann läuft das Leben wie Funktionieren.",
      cost: "Schöne Momente gehen vorbei, ohne dass du sie mitnimmst.",
      umfeld: "Für die anderen wirktest du oft ernst, selten wirklich froh.",
      question: "Wann hast du dich zuletzt gefreut, ohne es kleinzureden?",
      signals: ["Ein guter Moment geht vorbei, und du bist schon beim nächsten Punkt.", "Du sagst schnell: war nicht so besonders.", "Der Körper bleibt angespannt, auch wenn etwas Schönes da ist."],
      first: ["Setz dich zwei Minuten hin.", "Denk an einen kleinen guten Moment von heute.", "Bleib drei Atemzüge dabei, ohne ihn kleinzureden."],
      days: ["Heute: Bleib bei einem guten Moment drei Atemzüge.", "Diese Woche: Schreib abends einen kleinen guten Moment auf.", "Einmal: Teil eine Freude, ohne sie kleinzureden."]
    },
    {
      id: "trauer", name: "Trauer", short: "Trauer", ideal: 9,
      closed: "Trauer wird weggeschoben. Übrig bleibt oft Taubheit, Funktionieren oder Gereiztheit.",
      cost: "Der Schmerz verschwindet nicht. Er kommt als Müdigkeit oder Leere wieder.",
      umfeld: "Die anderen sahen dich weitermachen. Den Abschied hast du kaum gezeigt.",
      question: "Welchen Abschied hast du vielleicht nie richtig betrauert?",
      signals: ["Gereiztheit ohne klaren Anlass.", "Enge im Hals oder Druck auf der Brust.", "Du stürzt dich in Arbeit, sobald es still wird."],
      first: ["Setz dich fünf Minuten hin, das Handy weg.", "Sag innerlich: Das fehlt mir.", "Bleib bei dem Gefühl, ohne es wegzumachen.", "Danach ein Glas Wasser und aufstehen."],
      days: ["Heute: Nimm fünf Minuten und benenne, was fehlt.", "Diese Woche: Wenn Trauer kommt, bleib kurz sitzen.", "Einmal: Schreib drei Sätze an das, was weg ist."]
    },
    {
      id: "scham", name: "Scham", short: "Scham", ideal: 8,
      closed: "Scham wird versteckt. Nach außen wirkst du unangreifbar, innen sitzt die Angst, nicht zu genügen.",
      cost: "Nähe wird schwer, weil jemand die wunde Stelle sehen könnte.",
      umfeld: "Kritik kam bei dir oft als Angriff an, nicht als Hinweis.",
      question: "Wo sagst du „Mit mir stimmt etwas nicht“ statt „Das habe ich nicht gut gemacht“?",
      signals: ["Hitze im Gesicht oder der Wunsch, zu verschwinden.", "Du wirst hart oder rechtfertigst dich sofort.", "Nach einem Fehler gehst du niemandem mehr in die Augen."],
      first: ["Wenn Scham kommt, halte drei Minuten inne.", "Sag innerlich: Das ist Scham. Ich bleibe bei mir.", "Nenne die Tat, nicht dich als Mensch.", "Danach eine Sache weiter tun, die du sowieso tun wolltest."],
      days: ["Heute: Sag innerlich: „Das ist Scham. Ich bleibe bei mir.“", "Diese Woche: Trenne einmal Tat und Person.", "Einmal: Erzähl einen kleinen Fehler, ohne dich zu rechtfertigen."]
    },
    {
      id: "angst", name: "Angst", short: "Angst", ideal: 8,
      closed: "Angst wird überspielt. Dann steuerst du über Kontrolle, Härte oder Vermeidung.",
      cost: "Die Angst bleibt und bestimmt unbemerkt die Entscheidungen.",
      umfeld: "Die anderen sahen Kontrolle oder Rückzug, selten die Unsicherheit darunter.",
      question: "Wovor schützt dich dein Rückzug gerade, und was kostet er dich?",
      signals: ["Flacher Atem oder ein enger Brustkorb.", "Du kontrollierst Kleinigkeiten, die du sonst liegen lässt.", "Du sagst ab oder schiebst etwas, ohne den Grund zu nennen."],
      first: ["Setz dich drei Minuten hin.", "Spür die Füße auf dem Boden.", "Sag innerlich: Das ist Angst.", "Atme zweimal ein und einmal lang aus."],
      days: ["Heute: Benenne einmal: „Das ist Angst.“", "Diese Woche: Frag vor einer Vermeidung, was sie dich kostet.", "Einmal: Tu eine kleine Sache, vor der du sonst zurückschreckst."]
    },
    {
      id: "aerger", name: "Ärger und Wut", short: "Ärger", ideal: 8,
      closed: "Ärger wird geschluckt. Später kommt er als Gereiztheit, Groll oder plötzlicher Ausbruch.",
      cost: "Grenzen bleiben unklar. Irgendwann kommt der Ärger an der falschen Stelle.",
      umfeld: "Zuhause spürten die anderen die Gereiztheit, selten ein klares Nein.",
      question: "Wo sagst du Ja, obwohl in dir ein Nein sitzt?",
      signals: ["Kiefer oder Schultern werden fest.", "Du wirst gereizt bei Kleinigkeiten.", "Du sagst Ja und merkst danach den Groll."],
      first: ["Nimm dir drei Minuten.", "Frag: Wo sitzt in mir gerade ein Nein?", "Schreib einen Satz: Das möchte ich nicht.", "Sag den Satz einmal leise, ohne ihn schon jemandem zu schicken."],
      days: ["Heute: Merk dir eine Stelle, an der in dir ein Nein sitzt.", "Diese Woche: Sag einmal ruhig: „Das möchte ich nicht.“", "Einmal: Schreib auf, welche Grenze dein Ärger schützen will."]
    },
    {
      id: "schuld", name: "Schuld", short: "Schuld", ideal: 7,
      closed: "Schuld wird abgewehrt oder zur Dauerschuld. Dann lähmt sie oder kippt in Scham.",
      cost: "Entweder bleibt etwas unbereinigt, oder du trägst eine Last, die dich festsetzt.",
      umfeld: "Die anderen hörten oft Gründe, selten ein klares „Das war mein Teil“.",
      question: "Was könntest du wiedergutmachen, ohne dich als Mensch abzuwerten?",
      signals: ["Du gehst eine Szene immer wieder durch.", "Du suchst schnell Gründe bei anderen.", "Ein schweres Gefühl bleibt, ohne dass du etwas tust."],
      first: ["Nimm dir fünf Minuten und einen Zettel.", "Schreib: Was habe ich getan?", "Schreib darunter: Was kann ich tun?", "Wähle eine kleine Handlung für heute."],
      days: ["Heute: Frag: Was habe ich getan, und was kann ich tun?", "Diese Woche: Trenne Schuld von Scham.", "Einmal: Mach eine kleine Wiedergutmachung."]
    },
    {
      id: "neid", name: "Neid und Eifersucht", short: "Neid", ideal: 7,
      closed: "Neid wird kaum zugegeben. Er zeigt sich als Vergleich, Abwertung oder „Mir egal“.",
      cost: "Der eigene Wunsch hinter dem Neid bleibt unsichtbar.",
      umfeld: "Die anderen spürten oft Distanz oder einen Stich, ohne dass du ihn benannt hast.",
      question: "Wen beneidest du, und welchen Wunsch zeigt dir dieser Neid?",
      signals: ["Ein Stich, wenn jemand etwas hat oder bekommt.", "Du sagst schnell: mir egal.", "Du vergleichst dich und wirst still oder abwertend."],
      first: ["Wenn der Stich kommt, halte zwei Minuten inne.", "Sag innerlich: Da ist ein Wunsch von mir.", "Schreib den Wunsch in einem Satz auf.", "Lass ihn stehen, ohne ihn sofort umsetzen zu müssen."],
      days: ["Heute: Sag innerlich: „Da ist ein Wunsch von mir.“", "Diese Woche: Schreib den Wunsch auf.", "Einmal: Gönn jemandem etwas laut."]
    },
    {
      id: "verletzlichkeit", name: "Verletzlichkeit und Bedürftigkeit", short: "Verletzl.", ideal: 9,
      closed: "Bedürfnisse bleiben ungesagt. Nach außen heißt es: „Ich brauche niemanden.“",
      cost: "Du bleibst unabhängig nach außen und allein nach innen.",
      umfeld: "Die anderen wussten oft nicht, dass du Halt gebraucht hättest.",
      question: "Welches Bedürfnis zeigst du niemandem, weil es zu viel sein könnte?",
      signals: ["Du sagst, du kommst allein klar, und bist danach leer.", "Hilfe anzunehmen fühlt sich peinlich an.", "Du meldest dich nicht, obwohl du jemanden bräuchtest."],
      first: ["Nimm dir drei Minuten.", "Vervollständige den Satz: Ich brauche gerade …", "Sag ihn einmal laut, auch wenn niemand zuhört.", "Wenn es passt, schick ihn heute einer Person, der du traust."],
      days: ["Heute: Benenne ein Bedürfnis, das du sonst behältst.", "Diese Woche: Sag einmal: „Ich brauche gerade …“", "Einmal: Nimm Hilfe an, ohne sie sofort zurückzuzahlen."]
    },
    {
      id: "liebe", name: "Liebe und Verbundenheit", short: "Liebe", ideal: 9,
      closed: "Nähe bleibt auf Abstand. Oder du gibst dich darin auf und verlierst dich selbst.",
      cost: "Verbundenheit kommt nicht an, obwohl du sie eigentlich willst.",
      umfeld: "Die anderen erlebten dich oft körperlich da und innerlich weg.",
      question: "Wo hältst du Nähe auf Abstand, obwohl du sie willst?",
      signals: ["Du bist im Raum und innerlich schon weg.", "Nähe wird schnell zu viel, oder du gibst dich darin auf.", "Du meldest dich seltener, obwohl dir jemand fehlt."],
      first: ["Nimm dir fünf Minuten.", "Denk an eine Person, die dir wichtig ist.", "Schreib einen warmen Satz an sie.", "Schick ihn nur, wenn du ihn wirklich so meinst."],
      days: ["Heute: Merk dir eine Stelle, an der du Nähe willst und Abstand hältst.", "Diese Woche: Bleib in einem Gespräch einen Moment länger da.", "Einmal: Sag jemandem etwas Warmes, ohne Gegenleistung."]
    },
    {
      id: "selbstwert", name: "Gesunder Stolz und Selbstwert", short: "Selbstwert", ideal: 8,
      closed: "Der eigene Wert wird kleingeredet oder von außen geholt.",
      cost: "Ruhiger Selbstwert bleibt selten. Bestätigung von außen wird zur Krücke.",
      umfeld: "Die anderen sahen Leistung oder Härte, selten ruhigen Stolz.",
      question: "Was an dir darfst du gut finden, ohne es kleinzureden?",
      signals: ["Du redest ein Lob sofort klein.", "Du brauchst Bestätigung, sonst wird es unruhig.", "Nach einem Erfolg kommt schnell das Gefühl, nicht zu reichen."],
      first: ["Nimm dir zwei Minuten.", "Nenne eine Sache, die du gut gemacht hast.", "Lass das Aber weg.", "Sag einmal: Das kann ich."],
      days: ["Heute: Nenne eine Sache, die du gut gemacht hast, ohne Aber.", "Diese Woche: Ersetze Kleinreden durch „Das kann ich.“", "Einmal: Nimm ein Kompliment mit „Danke“ an."]
    },
    {
      id: "fuermich", name: "Raum für mich selbst", short: "Für mich", ideal: 9,
      closed: "Du funktionierst für Arbeit und andere. Die eigenen Grenzen merkst du oft zu spät.",
      cost: "Erschöpfung und Groll kommen, wenn längst zu viel weg ist.",
      umfeld: "Die anderen sahen dich liefern. Dich selbst sahen sie selten.",
      question: "Wo bleibt bei dir kein Raum für dich?",
      signals: ["Du merkst die Grenze erst, wenn du schon leer bist.", "Pausen fühlen sich nach Versagen an.", "Abends ist nichts mehr übrig, außer Gereiztheit."],
      first: ["Stell einen Timer auf zehn Minuten.", "Handy in einen anderen Raum.", "Tu nichts für andere in dieser Zeit.", "Danach einen Satz: Das war Zeit für mich."],
      days: ["Heute: Block dir 20 Minuten, die niemand anfassen darf.", "Diese Woche: Sag einmal „nicht jetzt“.", "Einmal: Tu etwas nur für dich, ohne Rechtfertigung."]
    }
  ];

  /* 22 Fragen, zwei je Raum. reverse: Zustimmung heißt mehr Raum. */
  var FRAGEN = [
    { raum: "trauer", reverse: false, text: "Seit es gekippt ist, funktioniere ich weiter." },
    { raum: "verletzlichkeit", reverse: false, text: "Ich sage kaum, wenn ich jemanden brauche." },
    { raum: "aerger", reverse: false, text: "Zuhause war ich oft gereizt, ohne zu sagen, was los ist." },
    { raum: "fuermich", reverse: false, text: "Die Arbeit kam lange vor allem anderen." },
    { raum: "liebe", reverse: false, text: "Ich war oft da und innerlich trotzdem weg." },
    { raum: "scham", reverse: false, text: "Wenn etwas schiefgeht, will ich im Boden versinken." },
    { raum: "angst", reverse: false, text: "Unsicherheit überspiele ich mit Kontrolle oder Härte." },
    { raum: "freude", reverse: false, text: "Ich bremse mich, wenn ich mich freuen könnte." },
    { raum: "selbstwert", reverse: false, text: "Was ich gut kann, rede ich klein." },
    { raum: "schuld", reverse: false, text: "Wenn etwas kippt, suche ich zuerst die Schuld bei anderen." },
    { raum: "neid", reverse: false, text: "Wenn andere etwas haben, tue ich so, als wäre es mir egal." },
    { raum: "trauer", reverse: true, text: "Ich lasse zu, dass Schmerz und Abschied wehtun." },
    { raum: "verletzlichkeit", reverse: true, text: "Ich kann sagen, dass ich Halt brauche." },
    { raum: "aerger", reverse: true, text: "Ich kann ruhig sagen, wenn eine Grenze überschritten ist." },
    { raum: "fuermich", reverse: true, text: "Ich halte mir Zeit, auch wenn andere etwas wollen." },
    { raum: "liebe", reverse: true, text: "Ich kann Nähe annehmen, ohne mich aufzugeben." },
    { raum: "scham", reverse: true, text: "Ich kann einen Fehler zugeben, ohne mich abzuwerten." },
    { raum: "angst", reverse: true, text: "Ich merke Angst und lasse sie da sein." },
    { raum: "freude", reverse: true, text: "Ich kann mich freuen, ohne es kleinzureden." },
    { raum: "selbstwert", reverse: true, text: "Ich darf anerkennen, was ich kann." },
    { raum: "schuld", reverse: true, text: "Ich kann meinen Teil sehen, ohne mich zu hassen." },
    { raum: "neid", reverse: true, text: "Ich merke Neid und frage, welcher Wunsch dahinter sitzt." }
  ];

  var SPIEGEL = [
    { nachFrage: 8, text: "Viele Männer merken erst hier, dass sie jahrelang funktioniert haben." },
    { nachFrage: 16, text: "Wenn es kippt, kommt oft zuerst die Trauer. Und die Frage, was eigentlich passiert ist." }
  ];

  var SCHLUESSEL = [
    { zuerst: "trauer", dann: "scham", text: "Trauer und Scham sind beide eher klein. Öffne zuerst die Trauer. Wer den Verlust fühlen darf, kommt danach eher an die Scham." },
    { zuerst: "aerger", dann: "fuermich", text: "Ärger und der Raum für dich selbst sind beide eher klein. Öffne zuerst den Ärger. Er zeigt die Grenze, mit der du dich schützen kannst." },
    { zuerst: "verletzlichkeit", dann: "liebe", text: "Verletzlichkeit und Verbundenheit sind beide eher klein. Öffne zuerst die Verletzlichkeit. Nähe entsteht, wo Bedürfnisse gesagt werden dürfen." },
    { zuerst: "neid", dann: "selbstwert", text: "Neid und Selbstwert sind beide eher klein. Öffne zuerst den Neid. Er zeigt oft einen eigenen Wunsch." }
  ];

  var LAGE_SATZ = {
    trennung: "Du sitzt gerade in dem Moment, in dem sie weg ist oder die Beziehung kippt.",
    job: "Du sitzt gerade in dem Moment, in dem der Job weg ist oder auf der Kippe steht.",
    leer: "Du funktionierst noch. Innen ist es leer, und so geht es nicht weiter.",
    familie: "Familie oder Freunde ziehen sich zurück, und du verstehst den Abstand nicht ganz.",
    unklar: "Es geht so nicht weiter. Genau an dieser Stelle lohnt sich der ehrliche Blick."
  };

  function raumVon(id) {
    var i;
    for (i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return ROOMS[i];
    return null;
  }

  function gueltig(n) {
    return n === 0 || n === 1 || n === 2 || n === 3 || n === 4;
  }

  function itemWert(frage, antwort) {
    var n = Number(antwort);
    if (!gueltig(n)) return null;
    return frage.reverse ? n : 4 - n;
  }

  function runden1(n) {
    return Math.round(n * 10) / 10;
  }

  function werte(antworten) {
    var sum = {};
    var anz = {};
    var i;
    if (!antworten || antworten.length !== FRAGEN.length) return null;
    ROOMS.forEach(function (r) { sum[r.id] = 0; anz[r.id] = 0; });
    for (i = 0; i < FRAGEN.length; i++) {
      var w = itemWert(FRAGEN[i], antworten[i]);
      if (w === null) return null;
      sum[FRAGEN[i].raum] += w;
      anz[FRAGEN[i].raum] += 1;
    }
    var raeume = {};
    ROOMS.forEach(function (r) {
      raeume[r.id] = runden1(((sum[r.id] / anz[r.id]) / 4) * 10);
    });
    return raeume;
  }

  function kleinste(raeume, n) {
    var liste = ROOMS.map(function (r) {
      return { id: r.id, wert: raeume[r.id], luecke: r.ideal - raeume[r.id] };
    });
    liste.sort(function (a, b) {
      if (a.wert !== b.wert) return a.wert - b.wert;
      if (a.luecke !== b.luecke) return b.luecke - a.luecke;
      return 0;
    });
    var k = n || 3;
    if (liste[2] && liste[2].wert - liste[0].wert > 2.5 && liste[1].wert - liste[0].wert <= 2.5) k = 2;
    if (liste[1] && liste[1].wert - liste[0].wert > 3) k = 2;
    return liste.slice(0, k);
  }

  function startHier(kleineIds) {
    var set = {};
    kleineIds.forEach(function (id) { set[id] = true; });
    var i;
    for (i = 0; i < SCHLUESSEL.length; i++) {
      if (set[SCHLUESSEL[i].zuerst] && set[SCHLUESSEL[i].dann]) return SCHLUESSEL[i];
    }
    if (set.scham && !set.schuld) {
      return {
        zuerst: "scham",
        dann: "schuld",
        text: "Scham ist eher klein. Schuld fragt „Was habe ich getan?“, Scham fragt „Wer bin ich?“. Oft hilft zuerst der Blick auf das, was konkret passiert ist."
      };
    }
    return null;
  }

  function musterTitel(klein) {
    var ids = klein.map(function (k) { return k.id; });
    var hat = function (id) { return ids.indexOf(id) !== -1; };
    if (hat("trauer") && hat("verletzlichkeit")) return "Du hast funktioniert, bis es kippte.";
    if (hat("trauer") && hat("scham")) return "Die Trauer hatte lange keinen Platz.";
    if (hat("aerger") && hat("fuermich")) return "Du hast gehalten, bis nichts mehr ging.";
    if (hat("liebe") && hat("verletzlichkeit")) return "Du warst da und innerlich oft weg.";
    if (hat("scham") && hat("selbstwert")) return "Nach außen stark, innen oft zu wenig.";
    if (hat("angst") && hat("aerger")) return "Du hast kontrolliert und geschluckt.";
    return "Einige Räume waren lange zu.";
  }

  function kompensationRaum(id, raeume) {
    if (id === "trauer" && raeume.aerger >= 6) return "Statt Trauer kam bei dir oft Ärger oder Gereiztheit. Das war das Gefühl, das eher Platz hatte.";
    if (id === "trauer") return "Trauer hast du wahrscheinlich mit Weitermachen und Funktionieren gehalten.";
    if (id === "scham") return "Scham hast du wahrscheinlich mit Härte nach außen oder mit Rückzug gehalten.";
    if (id === "verletzlichkeit") return "Bedürfnisse hast du wahrscheinlich für dich behalten. Nach außen hieß es oft: Ich komme allein klar.";
    if (id === "angst") return "Angst hast du wahrscheinlich mit Kontrolle, Härte oder Vermeidung gehalten.";
    if (id === "fuermich") return "Den Raum für dich hast du wahrscheinlich der Arbeit und dem Funktionieren gegeben.";
    if (id === "aerger") return "Ärger hast du wahrscheinlich geschluckt. Später kam er als Gereiztheit oder Groll.";
    if (id === "liebe") return "Nähe hast du wahrscheinlich auf Abstand gehalten oder dich darin verloren.";
    if (id === "selbstwert") return "Deinen Wert hast du wahrscheinlich über Leistung und Bestätigung von außen gehalten.";
    if (id === "freude") return "Freude hast du wahrscheinlich gebremst und bist im Funktionieren geblieben.";
    if (id === "schuld") return "Schuld hast du wahrscheinlich abgewehrt oder lange mit dir herumgetragen.";
    if (id === "neid") return "Neid hast du wahrscheinlich als „Mir egal“ oder als Vergleich gehalten.";
    return "Diesen Raum hast du wahrscheinlich klein gehalten und anders ausgeglichen.";
  }

  function kompensation(raeume) {
    var teile = [];
    if (raeume.fuermich <= 5) teile.push("Arbeit");
    if (raeume.aerger <= 5) teile.push("Gereiztheit");
    if (raeume.angst <= 5) teile.push("Kontrolle");
    if (raeume.verletzlichkeit <= 5 || raeume.liebe <= 5) teile.push("Rückzug");
    if (raeume.freude <= 5) teile.push("Funktionieren");
    if (raeume.trauer <= 5) teile.push("Weitermachen");
    if (raeume.scham <= 5) teile.push("Härte nach außen");
    if (!teile.length) return "Einzelne Räume sind kleiner, als sie sein könnten.";
    if (teile.length === 1) return "Lange hast du das über " + teile[0] + " gehalten.";
    return "Lange hast du das über " + teile.slice(0, -1).join(", ") + " und " + teile[teile.length - 1] + " gehalten.";
  }

  function auswerten(antworten, lage) {
    var raeume = werte(antworten);
    if (!raeume) return null;
    var klein = kleinste(raeume, 3);
    var ids = klein.map(function (k) { return k.id; });
    var schluessel = startHier(ids);
    if (schluessel && ids.indexOf(schluessel.zuerst) > 0) {
      klein.sort(function (a, b) {
        if (a.id === schluessel.zuerst) return -1;
        if (b.id === schluessel.zuerst) return 1;
        return a.wert - b.wert;
      });
    }
    return {
      raeume: raeume,
      klein: klein,
      schluessel: schluessel,
      titel: musterTitel(klein),
      lageSatz: LAGE_SATZ[lage] || LAGE_SATZ.unklar,
      kompensation: kompensation(raeume),
      umfeld: klein.map(function (k) { return raumVon(k.id).umfeld; }),
      kompensationRaum: klein.map(function (k) { return kompensationRaum(k.id, raeume); })
    };
  }

  var CX = 380;
  var CY = 350;
  var R_IN = 64;
  var R_MAX = 222;
  var LABEL_R = 262;
  var GAP = 0.035;

  function polar(r, a) {
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  }
  function radiusFor(v) {
    return R_IN + (R_MAX - R_IN) * (Math.max(0, Math.min(10, v)) / 10);
  }
  function wedge(r0, r1, a0, a1) {
    var p0 = polar(r1, a0);
    var p1 = polar(r1, a1);
    var p2 = polar(r0, a1);
    var p3 = polar(r0, a0);
    return "M " + p0[0] + " " + p0[1] +
      " A " + r1 + " " + r1 + " 0 0 1 " + p1[0] + " " + p1[1] +
      " L " + p2[0] + " " + p2[1] +
      " A " + r0 + " " + r0 + " 0 0 0 " + p3[0] + " " + p3[1] +
      " Z";
  }
  function sectorAngles(i) {
    var step = (Math.PI * 2) / ROOMS.length;
    var a0 = -Math.PI / 2 + i * step + GAP;
    var a1 = -Math.PI / 2 + (i + 1) * step - GAP;
    return [a0, a1, (a0 + a1) / 2];
  }
  function outlinePath(values) {
    var pts = [];
    ROOMS.forEach(function (room, i) {
      var ang = sectorAngles(i);
      var r = radiusFor(values[room.id] || 0);
      var p0 = polar(r, ang[0]);
      var p1 = polar(r, ang[1]);
      pts.push((i === 0 ? "M " : "L ") + p0[0] + " " + p0[1]);
      pts.push("A " + r + " " + r + " 0 0 1 " + p1[0] + " " + p1[1]);
    });
    return pts.join(" ") + " Z";
  }
  function svgEl(name, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function zeichneRad(host, raeume, nurModell) {
    if (!host) return;
    host.textContent = "";
    raeume = raeume || {};
    var svg = svgEl("svg", {
      viewBox: "-18 -8 796 724",
      role: "img",
      "aria-label": "Deine Emotionsräume im Vergleich zum Modellraum"
    });
    [2, 4, 6, 8, 10].forEach(function (v) {
      svg.appendChild(svgEl("circle", {
        cx: String(CX), cy: String(CY), r: String(radiusFor(v)),
        fill: "none", stroke: "#E6E2D9", "stroke-width": "1"
      }));
    });
    ROOMS.forEach(function (room, i) {
      var ang = sectorAngles(i);
      svg.appendChild(svgEl("path", {
        d: wedge(R_IN, R_MAX, ang[0], ang[1]),
        fill: "transparent", stroke: "#E6E2D9", "stroke-width": "1", "stroke-dasharray": "3 4"
      }));
      svg.appendChild(svgEl("path", {
        d: wedge(R_IN, radiusFor(room.ideal), ang[0], ang[1]),
        fill: "rgba(19,121,106,.16)", stroke: "#13796A", "stroke-width": "1.5"
      }));
      var mid = ang[2];
      var lp = polar(LABEL_R, mid);
      var cos = Math.cos(mid);
      var anchor = cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
      var dy = Math.sin(mid) < -0.85 ? -6 : Math.sin(mid) > 0.85 ? 14 : 5;
      var label = svgEl("text", {
        x: String(lp[0]), y: String(lp[1] + dy),
        "text-anchor": anchor, "font-size": "28", "font-weight": "600", fill: "#16130E"
      });
      label.textContent = room.short;
      svg.appendChild(label);
    });
    if (!nurModell) {
      svg.appendChild(svgEl("path", {
        d: outlinePath(raeume),
        fill: "rgba(185,162,122,.18)",
        stroke: "#7E6A42",
        "stroke-width": "4",
        "stroke-linejoin": "round"
      }));
    }
    svg.appendChild(svgEl("circle", {
      cx: String(CX), cy: String(CY), r: String(R_IN - 4),
      fill: "#F4F3EF", stroke: "#16130E", "stroke-width": "1.5"
    }));
    var ich = svgEl("text", {
      x: String(CX), y: String(CY + 10),
      "text-anchor": "middle", "font-size": "32", "font-weight": "600", fill: "#16130E"
    });
    ich.textContent = "Ich";
    svg.appendChild(ich);
    host.appendChild(svg);
  }

  function stufenIcon(stufe) {
    var wrap = document.createElement("span");
    wrap.className = "er-stufe";
    wrap.setAttribute("aria-hidden", "true");
    var i;
    for (i = 1; i <= 5; i++) {
      var d = document.createElement("span");
      if (i <= stufe) d.className = "is-on";
      wrap.appendChild(d);
    }
    return wrap;
  }

  function boot() {
    if (!document.body || document.body.getAttribute("data-page") !== "emotionsraeume") return;
    var start = document.getElementById("er-start");
    var flow = document.getElementById("er-flow");
    var result = document.getElementById("er-result");
    var host = document.getElementById("er-screen");
    var label = document.getElementById("er-label");
    var bar = document.getElementById("er-bar");
    var back = document.getElementById("er-back");
    var next = document.getElementById("er-next");
    var go = document.getElementById("er-go");
    var faq = document.getElementById("fragen");
    if (!start || !flow || !host || !go) return;

    var punkte = [];
    var lage = null;
    var index = 0;
    var timer = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var schritte = [];
    var i;
    schritte.push({ art: "intro", nr: 1 });
    schritte.push({ art: "intro", nr: 2 });
    schritte.push({ art: "intro", nr: 3 });
    schritte.push({ art: "lage" });
    for (i = 0; i < FRAGEN.length; i++) {
      schritte.push({ art: "frage", nr: i });
      SPIEGEL.forEach(function (s) {
        if (s.nachFrage === i + 1) schritte.push({ art: "spiegel", text: s.text });
      });
    }
    schritte.push({ art: "tor" });

    function fortschritt(frageNr) {
      var anteil = Math.max(0.12, (frageNr + 1) / FRAGEN.length);
      bar.style.width = (anteil * 100) + "%";
    }

    function zeichnen(iSchritt) {
      index = iSchritt;
      window.clearTimeout(timer);
      var schritt = schritte[index];
      start.hidden = true;
      result.hidden = true;
      flow.hidden = false;
      if (faq) faq.hidden = true;
      host.textContent = "";
      next.hidden = true;
      back.hidden = index === 0;

      if (schritt.art === "intro") {
        label.textContent = "Das Modell";
        bar.style.width = (schritt.nr * 8) + "%";
        var intro = document.createElement("div");
        intro.className = "er-intro";
        if (schritt.nr === 1) {
          var h1 = document.createElement("h2");
          h1.textContent = "Ich in der Mitte. Elf Räume drumherum.";
          intro.appendChild(h1);
          var rad = document.createElement("div");
          rad.className = "er-rad";
          intro.appendChild(rad);
          var p1 = document.createElement("p");
          p1.textContent = "Der grüne Ring ist der Modellraum: so viel Platz darf ein Gefühl haben.";
          intro.appendChild(p1);
          host.appendChild(intro);
          zeichneRad(rad, {}, true);
        } else if (schritt.nr === 2) {
          var h2 = document.createElement("h2");
          h2.textContent = "Bei vielen Männern sind diese Räume zu klein.";
          intro.appendChild(h2);
          var ul2 = document.createElement("ul");
          ["Trauer", "Scham", "Verletzlichkeit", "Angst", "Raum für mich selbst"].forEach(function (name) {
            var li = document.createElement("li");
            li.textContent = name;
            ul2.appendChild(li);
          });
          intro.appendChild(ul2);
          host.appendChild(intro);
        } else {
          var h3 = document.createElement("h2");
          h3.textContent = "Und dann wird ausgeglichen.";
          intro.appendChild(h3);
          var ul3 = document.createElement("ul");
          ["Ärger als das eine erlaubte Gefühl", "Leistung und Funktionieren", "Kontrolle", "Status", "Rückzug"].forEach(function (name) {
            var li = document.createElement("li");
            li.textContent = name;
            ul3.appendChild(li);
          });
          intro.appendChild(ul3);
          var frage = document.createElement("p");
          frage.className = "er-intro-frage";
          frage.textContent = "Und wo stehst du?";
          intro.appendChild(frage);
          host.appendChild(intro);
        }
        next.hidden = false;
        next.textContent = schritt.nr === 3 ? "Test starten" : "Weiter";
      } else if (schritt.art === "tor") {
        label.textContent = "Deine Auswertung";
        bar.style.width = "100%";
        var form = document.createElement("form");
        form.className = "er-tor";
        form.noValidate = true;
        var ht = document.createElement("h2");
        ht.textContent = "Wohin sollen wir dir deine Auswertung schicken?";
        form.appendChild(ht);
        form.appendChild(feldText("er-vorname", "Vorname, optional", "text", "given-name"));
        form.appendChild(feldText("er-email", "E-Mail", "email", "email"));
        form.appendChild(haken("er-consent", "Ich möchte meine Auswertung per E-Mail erhalten und habe die <a href=\"/datenschutz\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a> gelesen."));
        form.appendChild(haken("er-marketing", "Ich möchte gelegentlich Hinweise zu neuen Inhalten erhalten. Das ist freiwillig."));
        var err = document.createElement("p");
        err.className = "err";
        err.id = "er-tor-fehler";
        err.setAttribute("role", "alert");
        form.appendChild(err);
        var send = document.createElement("button");
        send.type = "submit";
        send.className = "btn btn--primary";
        send.textContent = "Auswertung zeigen";
        form.appendChild(send);
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          absenden(form, send, err);
        });
        host.appendChild(form);
        ht.tabIndex = -1;
        ht.focus({ preventScroll: true });
      } else if (schritt.art === "lage") {
        label.textContent = "Kurz vorab";
        bar.style.width = "8%";
        var feldL = document.createElement("fieldset");
        feldL.className = "choicecards er-frage";
        var legL = document.createElement("legend");
        legL.textContent = LAGE.frage;
        feldL.appendChild(legL);
        LAGE.antworten.forEach(function (a) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "er-karte-antwort";
          btn.textContent = a.text;
          if (lage === a.wert) btn.classList.add("is-on");
          btn.addEventListener("click", function () {
            lage = a.wert;
            weiter();
          });
          feldL.appendChild(btn);
        });
        host.appendChild(feldL);
        legL.tabIndex = -1;
        legL.focus({ preventScroll: true });
      } else if (schritt.art === "spiegel") {
        label.textContent = "Kurz dazwischen";
        var box = document.createElement("div");
        box.className = "er-spiegel";
        var p = document.createElement("p");
        p.textContent = schritt.text;
        box.appendChild(p);
        host.appendChild(box);
        next.hidden = false;
        next.textContent = "Weiter";
        p.tabIndex = -1;
        p.focus({ preventScroll: true });
      } else {
        var frage = FRAGEN[schritt.nr];
        label.textContent = "Frage " + (schritt.nr + 1) + " von " + FRAGEN.length;
        fortschritt(schritt.nr);
        var feld = document.createElement("fieldset");
        feld.className = "choicecards er-frage";
        var legend = document.createElement("legend");
        legend.textContent = frage.text;
        feld.appendChild(legend);
        SKALA.forEach(function (opt) {
          var lab = document.createElement("label");
          lab.className = "choicecard er-likert";
          var input = document.createElement("input");
          input.type = "radio";
          input.name = "er-antwort";
          input.value = String(opt.wert);
          if (punkte[schritt.nr] === opt.wert) input.checked = true;
          var mark = document.createElement("span");
          mark.className = "choicecard__mark";
          lab.appendChild(input);
          lab.appendChild(mark);
          lab.appendChild(stufenIcon(opt.stufe));
          var span = document.createElement("span");
          span.className = "choicecard__text";
          span.textContent = opt.text;
          lab.appendChild(span);
          feld.appendChild(lab);
        });
        feld.addEventListener("change", function (e) {
          var v = Number(e.target.value);
          if (!gueltig(v)) return;
          punkte[schritt.nr] = v;
          window.clearTimeout(timer);
          timer = window.setTimeout(weiter, reduce ? 0 : 180);
        });
        feld.addEventListener("click", function (e) {
          var lab = e.target.closest(".choicecard");
          if (!lab) return;
          var input = lab.querySelector("input");
          if (!input) return;
          var v = Number(input.value);
          if (punkte[schritt.nr] === v) {
            window.clearTimeout(timer);
            timer = window.setTimeout(weiter, reduce ? 0 : 180);
          }
        });
        host.appendChild(feld);
        next.hidden = !gueltig(punkte[schritt.nr]);
        next.textContent = "Weiter";
        legend.tabIndex = -1;
        legend.focus({ preventScroll: true });
      }
      document.title = label.textContent + " · Emotionsräume-Test";
      flow.scrollIntoView({ block: "start" });
    }

    function weiter() {
      window.clearTimeout(timer);
      if (index < schritte.length - 1) {
        zeichnen(index + 1);
        return;
      }
    }

    function zeigen(mailOk) {
      var r = auswerten(punkte, lage);
      if (!r) return;
      flow.hidden = true;
      result.hidden = false;
      var mailHinweis = document.getElementById("er-mailhinweis");
      if (mailHinweis) {
        mailHinweis.hidden = false;
        mailHinweis.textContent = mailOk
          ? "Die Auswertung ist auch an deine E-Mail unterwegs."
          : "Dein Ergebnis steht hier. Die E-Mail konnte gerade nicht verschickt werden.";
      }
      zeichneRad(document.getElementById("er-rad"), r.raeume);
      document.getElementById("er-titel").textContent = r.titel;
      document.getElementById("er-lead").textContent = r.lageSatz;
      document.getElementById("er-muster").textContent = r.kompensation;
      var umfeld = document.getElementById("er-umfeld");
      umfeld.textContent = "";
      r.umfeld.forEach(function (satz) {
        var li = document.createElement("li");
        li.textContent = satz;
        umfeld.appendChild(li);
      });

      var schluesselBox = document.getElementById("er-schluessel");
      if (r.schluessel) {
        schluesselBox.hidden = false;
        schluesselBox.textContent = r.schluessel.text;
      } else {
        schluesselBox.hidden = true;
        schluesselBox.textContent = "";
      }

      var liste = document.getElementById("er-klein");
      liste.textContent = "";
      r.klein.forEach(function (k, idx) {
        var raum = raumVon(k.id);
        var art = document.createElement("article");
        art.className = "er-karte";
        var h = document.createElement("h2");
        h.textContent = (idx + 1) + ". " + raum.name;
        var wert = document.createElement("p");
        wert.className = "er-wert";
        wert.textContent = "Dein Raum: " + String(k.wert).replace(".", ",") + " von 10 · Modellraum: " + raum.ideal + " von 10";
        art.appendChild(h);
        art.appendChild(wert);
        var hK = document.createElement("h3");
        hK.textContent = "Wie du das wahrscheinlich kompensierst";
        var pK = document.createElement("p");
        pK.textContent = r.kompensationRaum[idx];
        art.appendChild(hK);
        art.appendChild(pK);
        var hS = document.createElement("h3");
        hS.textContent = "Wie du diesen Raum überhaupt bemerkst";
        art.appendChild(hS);
        var ulS = document.createElement("ul");
        ulS.className = "er-tage";
        raum.signals.forEach(function (satz) {
          var li = document.createElement("li");
          li.textContent = satz;
          ulS.appendChild(li);
        });
        art.appendChild(ulS);
        var hF = document.createElement("h3");
        hF.textContent = "Deine erste Übung, um den Raum zu vergrößern";
        art.appendChild(hF);
        var olF = document.createElement("ol");
        olF.className = "er-tage";
        raum.first.forEach(function (satz) {
          var li = document.createElement("li");
          li.textContent = satz;
          olF.appendChild(li);
        });
        art.appendChild(olF);
        var hU = document.createElement("h3");
        hU.textContent = "Nächste 7 Tage";
        art.appendChild(hU);
        var ol = document.createElement("ol");
        ol.className = "er-tage";
        raum.days.forEach(function (satz) {
          var li = document.createElement("li");
          li.textContent = satz;
          ol.appendChild(li);
        });
        art.appendChild(ol);
        liste.appendChild(art);
      });

      var aria = ROOMS.map(function (room) {
        return room.name + " " + String(r.raeume[room.id]).replace(".", ",");
      }).join(", ");
      document.getElementById("er-aria").textContent = r.titel + " " + aria;
      result.scrollIntoView({ block: "start" });
      var titel = document.getElementById("er-titel");
      if (titel) { titel.tabIndex = -1; titel.focus({ preventScroll: true }); }
      document.title = "Dein Ergebnis · Emotionsräume-Test";
    }

    function feldText(id, labelText, type, autocomplete) {
      var wrap = document.createElement("div");
      wrap.className = "field";
      var lab = document.createElement("label");
      lab.setAttribute("for", id);
      lab.textContent = labelText;
      var input = document.createElement("input");
      input.className = "input";
      input.id = id;
      input.type = type;
      input.autocomplete = autocomplete;
      if (type === "email") input.required = true;
      wrap.appendChild(lab);
      wrap.appendChild(input);
      return wrap;
    }

    function haken(id, html) {
      var wrap = document.createElement("div");
      wrap.className = "consent";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.id = id;
      var lab = document.createElement("label");
      lab.setAttribute("for", id);
      lab.innerHTML = html;
      wrap.appendChild(input);
      wrap.appendChild(lab);
      return wrap;
    }

    function radPng(raeume, fertig) {
      var box = document.createElement("div");
      zeichneRad(box, raeume);
      var svg = box.querySelector("svg");
      if (!svg) { fertig(""); return; }
      var xml = new XMLSerializer().serializeToString(svg);
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement("canvas");
        canvas.width = 832;
        canvas.height = 724;
        var ctx = canvas.getContext("2d");
        if (!ctx) { fertig(""); return; }
        ctx.fillStyle = "#F4F3EF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try { fertig(canvas.toDataURL("image/png")); } catch (e) { fertig(""); }
      };
      img.onerror = function () { fertig(""); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
    }

    function absenden(form, send, err) {
      var name = (form.querySelector("#er-vorname").value || "").trim();
      var email = (form.querySelector("#er-email").value || "").trim().toLowerCase();
      var consent = form.querySelector("#er-consent").checked;
      var marketing = form.querySelector("#er-marketing").checked;
      err.classList.remove("is-visible");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        err.textContent = "Bitte eine gültige E-Mail eingeben.";
        err.classList.add("is-visible");
        return;
      }
      if (!consent) {
        err.textContent = "Bitte stimme zu, damit wir dir die Auswertung schicken dürfen.";
        err.classList.add("is-visible");
        return;
      }
      var r = auswerten(punkte, lage);
      if (!r) return;
      send.disabled = true;
      send.textContent = "…";
      radPng(r.raeume, function (png) {
        var body = {
          name: name,
          email: email,
          consent: true,
          marketing: marketing,
          lage: lage,
          titel: r.titel,
          lageSatz: r.lageSatz,
          kompensation: r.kompensation,
          schluessel: r.schluessel ? r.schluessel.text : "",
          chartPng: png,
          rooms: ROOMS.map(function (room) {
            return { name: room.name, score: String(r.raeume[room.id]).replace(".", ","), ideal: String(room.ideal) };
          }),
          klein: r.klein.map(function (k, idx) {
            var raum = raumVon(k.id);
            return {
              name: raum.name,
              score: String(k.wert).replace(".", ","),
              ideal: String(raum.ideal),
              compensation: r.kompensationRaum[idx],
              signals: raum.signals,
              first: raum.first,
              days: raum.days
            };
          })
        };
        var fertig = function (mailOk) {
          zeigen(mailOk);
        };
        fetch("https://jztwnumtwihomgxwlwor.supabase.co/functions/v1/send-emotionsraeume-result", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: "sb_publishable_yWcwDruITLbaok1rBl4Fiw_Ddjn9xZe",
            Authorization: "Bearer sb_publishable_yWcwDruITLbaok1rBl4Fiw_Ddjn9xZe"
          },
          body: JSON.stringify(body)
        }).then(function (res) { return res.json().catch(function () { return {}; }); })
          .then(function (data) { fertig(!!(data && data.mailed)); })
          .catch(function () { fertig(false); });
      });
    }

    var copy = window.EMOTIONSRAEUME_COPY || {};
    var hStart = document.getElementById("er-headline");
    var sStart = document.getElementById("er-subline");
    var eStart = document.getElementById("er-eyebrow");
    if (hStart && copy.headline) hStart.textContent = copy.headline;
    if (sStart && copy.subline) sStart.textContent = copy.subline;
    if (eStart && copy.eyebrow) eStart.textContent = copy.eyebrow;

    go.addEventListener("click", function () {
      punkte = [];
      lage = null;
      zeichnen(0);
    });
    back.addEventListener("click", function () {
      window.clearTimeout(timer);
      if (index > 0) zeichnen(index - 1);
    });
    next.addEventListener("click", weiter);
    var neu = document.getElementById("er-neu");
    if (neu) neu.addEventListener("click", function (e) {
      e.preventDefault();
      punkte = [];
      lage = null;
      result.hidden = true;
      start.hidden = false;
      if (faq) faq.hidden = false;
      document.title = "Emotionsräume-Test: Was ist eigentlich passiert?";
      start.scrollIntoView({ block: "start" });
    });
  }

  return {
    SKALA: SKALA,
    LAGE: LAGE,
    ROOMS: ROOMS,
    FRAGEN: FRAGEN,
    SPIEGEL: SPIEGEL,
    SCHLUESSEL: SCHLUESSEL,
    gueltig: gueltig,
    itemWert: itemWert,
    werte: werte,
    kleinste: kleinste,
    startHier: startHier,
    musterTitel: musterTitel,
    kompensation: kompensation,
    kompensationRaum: kompensationRaum,
    auswerten: auswerten,
    boot: boot
  };
});
