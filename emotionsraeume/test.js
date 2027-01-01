/* Typ-Test. Rechnung im Browser. Lead und Mail erst nach dem E-Mail-Tor. */
(function (factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document !== "undefined" && api.boot) api.boot();
})(function () {
  "use strict";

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


  var TYPEN = [
    {
      id: "macher",
      name: "Der Macher",
      lead: "Wenn es eng wird, gehst du in die Leistung. Stillstand hältst du schlecht aus.",
      basis: "Dieser Typ basiert auf Überkompensation in der Schematherapie nach Jeffrey Young und auf der verdeckten Depression bei Männern nach Terry Real. Druck wird über Leistung und Funktionieren gehalten.",
      kompensation: "Du hältst den Druck über Arbeit, Tempo und Funktionieren.",
      umfeld: "Die anderen sehen dich liefern. Dich selbst sehen sie selten.",
      raeume: ["trauer", "fuermich", "freude"]
    },
    {
      id: "kaempfer",
      name: "Der Kämpfer",
      lead: "Wenn es eng wird, gehst du in Kontrolle und Gegenwehr. Nachgeben fühlt sich nach Verlust an.",
      basis: "Dieser Typ basiert auf Überkompensation nach Jeffrey Young und auf Wut als Abwehr nach Terry Real. Ärger und Kontrolle halten Angst und Trauer klein.",
      kompensation: "Du hältst den Druck über Ärger, Härte und Kontrolle.",
      umfeld: "Die anderen spüren die Schärfe. Die Unsicherheit darunter sehen sie kaum.",
      raeume: ["trauer", "angst", "verletzlichkeit"]
    },
    {
      id: "rueckzieher",
      name: "Der Rückzieher",
      lead: "Wenn es eng wird, gehst du raus. Abstand fühlt sich sicherer an als Nähe.",
      basis: "Dieser Typ basiert auf Vermeidung in der Schematherapie nach Jeffrey Young und auf dem vermeidenden Bindungsmuster. Nähe und Bedarf bleiben auf Abstand.",
      kompensation: "Du hältst den Druck über Rückzug. Nach außen wirkst du ruhig, innen bist du weg.",
      umfeld: "Die anderen erleben dich als abwesend, auch wenn du im Raum bist.",
      raeume: ["verletzlichkeit", "liebe", "trauer"]
    },
    {
      id: "anpasser",
      name: "Der Anpasser",
      lead: "Wenn es eng wird, gibst du nach. Hauptsache, du wirst gebraucht und der Frieden hält.",
      basis: "Dieser Typ basiert auf Unterwerfung nach Jeffrey Young und auf dem Nice-Guy-Muster nach Robert Glover. Du gibst nach, damit du gemocht wirst, und schluckst den Ärger.",
      kompensation: "Du hältst den Druck, indem du dich anpasst und den Ärger schluckst.",
      umfeld: "Die anderen sehen den netten Mann. Den Groll dahinter sehen sie oft erst spät.",
      raeume: ["aerger", "fuermich", "selbstwert"]
    }
  ];

  var FRAGEN = [
    { raum: "fuermich", text: "Der Druck steigt. Was machst du als Erstes?", optionen: [
      { typ: "macher", offen: 2, text: "Ich ziehe die Arbeit an und mache weiter." },
      { typ: "kaempfer", offen: 3, text: "Ich übernehme das Steuer und sage, wie es läuft." },
      { typ: "rueckzieher", offen: 2, text: "Ich ziehe mich zurück und will meine Ruhe." },
      { typ: "anpasser", offen: 2, text: "Ich schaue, was die anderen brauchen, und springe ein." }
    ]},
    { raum: "aerger", text: "Deine Partnerin macht dir Vorwürfe. Was passiert bei dir?", optionen: [
      { typ: "macher", offen: 4, text: "Ich erkläre sachlich, was ich schon alles getan habe." },
      { typ: "kaempfer", offen: 8, text: "Ich gehe dagegen und mache klar, wo sie falsch liegt." },
      { typ: "rueckzieher", offen: 3, text: "Ich werde still und gehe aus dem Raum." },
      { typ: "anpasser", offen: 2, text: "Ich gebe nach, damit wieder Ruhe ist." }
    ]},
    { raum: "trauer", text: "Etwas ist weg. Job, Beziehung oder Halt. Was tust du?", optionen: [
      { typ: "macher", offen: 2, text: "Ich funktioniere weiter. Trauern bringt nichts." },
      { typ: "kaempfer", offen: 3, text: "Ich werde hart und suche, wer schuld ist." },
      { typ: "rueckzieher", offen: 2, text: "Ich mache dicht und rede mit niemandem darüber." },
      { typ: "anpasser", offen: 4, text: "Ich kümmere mich um die anderen und stelle mich hinten an." }
    ]},
    { raum: "verletzlichkeit", text: "Du brauchst gerade Halt. Was machst du?", optionen: [
      { typ: "macher", offen: 3, text: "Ich beiße die Zähne zusammen und ziehe durch." },
      { typ: "kaempfer", offen: 3, text: "Ich zeige keine Schwäche. Das nutzt sonst jemand aus." },
      { typ: "rueckzieher", offen: 1, text: "Ich sage nichts und komme allein klar." },
      { typ: "anpasser", offen: 3, text: "Ich frage nicht. Ich will niemandem zur Last fallen." }
    ]},
    { raum: "angst", text: "Du merkst, dass etwas kippen könnte. Was machst du?", optionen: [
      { typ: "macher", offen: 4, text: "Ich arbeite mehr, damit nichts liegen bleibt." },
      { typ: "kaempfer", offen: 2, text: "Ich kontrolliere alles, was ich greifen kann." },
      { typ: "rueckzieher", offen: 3, text: "Ich gehe dem Thema aus dem Weg." },
      { typ: "anpasser", offen: 4, text: "Ich mache es allen recht, damit nichts eskaliert." }
    ]},
    { raum: "scham", text: "Ein Fehler ist passiert, und andere sehen ihn. Was machst du?", optionen: [
      { typ: "macher", offen: 3, text: "Ich arbeite ihn weg, bevor jemand lange darüber redet." },
      { typ: "kaempfer", offen: 3, text: "Ich gehe in die Gegenwehr." },
      { typ: "rueckzieher", offen: 2, text: "Ich ziehe mich zurück und will nicht darüber sprechen." },
      { typ: "anpasser", offen: 3, text: "Ich entschuldige mich schnell und mache es wieder gut." }
    ]},
    { raum: "liebe", text: "Jemand will wissen, wie es dir geht. Was passiert?", optionen: [
      { typ: "macher", offen: 4, text: "Ich sage, es geht schon, und wechsle zum nächsten Punkt." },
      { typ: "kaempfer", offen: 4, text: "Ich werde knapp. Das geht niemanden etwas an." },
      { typ: "rueckzieher", offen: 1, text: "Ich mache zu und halte Abstand." },
      { typ: "anpasser", offen: 5, text: "Ich frage zurück, wie es dem anderen geht." }
    ]},
    { raum: "aerger", text: "Du bist wütend, sagst es aber nicht. Was kommt danach?", optionen: [
      { typ: "macher", offen: 4, text: "Ich schlucke es und arbeite weiter." },
      { typ: "kaempfer", offen: 7, text: "Später kommt es scharf raus." },
      { typ: "rueckzieher", offen: 3, text: "Ich werde kühl und bin kaum noch ansprechbar." },
      { typ: "anpasser", offen: 2, text: "Ich bleibe nett, und der Groll bleibt sitzen." }
    ]},
    { raum: "selbstwert", text: "Du hast etwas geschafft. Was machst du damit?", optionen: [
      { typ: "macher", offen: 4, text: "Ich hake es ab und nehme mir das Nächste vor." },
      { typ: "kaempfer", offen: 5, text: "Ich sorge dafür, dass es auch gesehen wird." },
      { typ: "rueckzieher", offen: 4, text: "Ich mache kein Aufheben darum." },
      { typ: "anpasser", offen: 3, text: "Ich rede es klein, damit niemand sich schlecht fühlt." }
    ]},
    { raum: "neid", text: "Ein anderer bekommt die Anerkennung. Was machst du?", optionen: [
      { typ: "macher", offen: 4, text: "Ich lege nach und arbeite härter." },
      { typ: "kaempfer", offen: 3, text: "Ich mache klar, dass die Bewertung falsch ist." },
      { typ: "rueckzieher", offen: 3, text: "Ich tue so, als wäre es mir egal." },
      { typ: "anpasser", offen: 4, text: "Ich gratuliere und behalte den Stich für mich." }
    ]},
    { raum: "freude", text: "Ein guter Moment ist da. Was machst du?", optionen: [
      { typ: "macher", offen: 3, text: "Ich bin schon beim nächsten Punkt." },
      { typ: "kaempfer", offen: 4, text: "Ich bleibe wachsam. Zu früh freuen ist gefährlich." },
      { typ: "rueckzieher", offen: 3, text: "Ich halte mich raus und bleibe für mich." },
      { typ: "anpasser", offen: 4, text: "Ich sorge dafür, dass es den anderen gut geht." }
    ]},
    { raum: "schuld", text: "Etwas ist schiefgelaufen, und du hattest Anteil. Was machst du?", optionen: [
      { typ: "macher", offen: 4, text: "Ich arbeite es weg und rede wenig darüber." },
      { typ: "kaempfer", offen: 3, text: "Ich zeige zuerst, was die anderen falsch gemacht haben." },
      { typ: "rueckzieher", offen: 2, text: "Ich gehe dem Gespräch aus dem Weg." },
      { typ: "anpasser", offen: 3, text: "Ich nehme alles auf mich, damit der Frieden hält." }
    ]},
    { raum: "fuermich", text: "Jemand braucht dich, und du bist schon leer. Was machst du?", optionen: [
      { typ: "macher", offen: 2, text: "Ich mache es trotzdem. Pause kommt später." },
      { typ: "kaempfer", offen: 4, text: "Ich werde unwirsch, mache es aber trotzdem." },
      { typ: "rueckzieher", offen: 3, text: "Ich gehe auf Abstand, ohne etwas zu sagen." },
      { typ: "anpasser", offen: 1, text: "Ich sage Ja. Nein fühlt sich egoistisch an." }
    ]},
    { raum: "trauer", text: "Abends ist es still. Was passiert bei dir?", optionen: [
      { typ: "macher", offen: 2, text: "Ich gehe nochmal an die Arbeit oder an eine Liste." },
      { typ: "kaempfer", offen: 3, text: "Ich bin gereizt und weiß nicht genau, warum." },
      { typ: "rueckzieher", offen: 2, text: "Ich ziehe mich zurück und will niemanden sehen." },
      { typ: "anpasser", offen: 4, text: "Ich kümmere mich um den Abend der anderen." }
    ]},
    { raum: "liebe", text: "Deine Leute ziehen sich zurück. Was machst du?", optionen: [
      { typ: "macher", offen: 4, text: "Ich halte den Laden am Laufen und rede wenig darüber." },
      { typ: "kaempfer", offen: 3, text: "Ich werde hart und sage, dass ich das nicht brauche." },
      { typ: "rueckzieher", offen: 1, text: "Ich ziehe mich auch zurück." },
      { typ: "anpasser", offen: 4, text: "Ich gebe noch mehr, damit sie bleiben." }
    ]},
    { raum: "verletzlichkeit", text: "Du sollst sagen, was du brauchst. Was machst du?", optionen: [
      { typ: "macher", offen: 3, text: "Ich sage, ich brauche nur, dass die Arbeit läuft." },
      { typ: "kaempfer", offen: 3, text: "Ich sage, ich brauche nichts von niemandem." },
      { typ: "rueckzieher", offen: 1, text: "Ich weiche aus und wechsle das Thema." },
      { typ: "anpasser", offen: 2, text: "Ich sage, was die anderen hören wollen." }
    ]}
  ];

  var SPIEGEL = [
    { nachFrage: 8, text: "Viele Männer merken erst hier, wie sie unter Druck wirklich ticken." }
  ];

  function raumVon(id) {
    var i;
    for (i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return ROOMS[i];
    return null;
  }
  function typVon(id) {
    var i;
    for (i = 0; i < TYPEN.length; i++) if (TYPEN[i].id === id) return TYPEN[i];
    return null;
  }
  function gueltig(n) {
    return n === 0 || n === 1 || n === 2 || n === 3;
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
      var idx = Number(antworten[i]);
      if (!gueltig(idx) || !FRAGEN[i].optionen[idx]) return null;
      sum[FRAGEN[i].raum] += FRAGEN[i].optionen[idx].offen;
      anz[FRAGEN[i].raum] += 1;
    }
    var raeume = {};
    ROOMS.forEach(function (r) {
      raeume[r.id] = anz[r.id] ? runden1(sum[r.id] / anz[r.id]) : 5;
    });
    return raeume;
  }
  function typStand(antworten) {
    var punkte = { macher: 0, kaempfer: 0, rueckzieher: 0, anpasser: 0 };
    var i;
    if (!antworten || antworten.length !== FRAGEN.length) return null;
    for (i = 0; i < FRAGEN.length; i++) {
      var idx = Number(antworten[i]);
      if (!gueltig(idx) || !FRAGEN[i].optionen[idx]) return null;
      punkte[FRAGEN[i].optionen[idx].typ] += 1;
    }
    var liste = TYPEN.map(function (t) { return { id: t.id, punkte: punkte[t.id] }; });
    liste.sort(function (a, b) { return b.punkte - a.punkte; });
    return liste;
  }
  function kompensationRaum(id, raeume) {
    if (id === "trauer" && raeume.aerger >= 6) return "Statt Trauer kam bei dir oft Ärger oder Gereiztheit.";
    if (id === "trauer") return "Trauer hast du wahrscheinlich mit Weitermachen gehalten.";
    if (id === "scham") return "Scham hast du wahrscheinlich mit Härte oder Rückzug gehalten.";
    if (id === "verletzlichkeit") return "Bedarf hast du wahrscheinlich für dich behalten.";
    if (id === "angst") return "Angst hast du wahrscheinlich mit Kontrolle oder Vermeidung gehalten.";
    if (id === "fuermich") return "Zeit für dich hast du wahrscheinlich der Arbeit und den anderen gegeben.";
    if (id === "aerger") return "Ärger hast du wahrscheinlich geschluckt. Später kam er als Gereiztheit.";
    if (id === "liebe") return "Nähe hast du wahrscheinlich auf Abstand gehalten.";
    if (id === "selbstwert") return "Deinen Wert hast du wahrscheinlich über Leistung und Zustimmung gehalten.";
    if (id === "freude") return "Freude hast du wahrscheinlich gebremst und bist im Funktionieren geblieben.";
    if (id === "schuld") return "Schuld hast du wahrscheinlich abgewehrt oder ganz auf dich genommen.";
    if (id === "neid") return "Neid hast du wahrscheinlich als Gleichgültigkeit gehalten.";
    return "Diesen Bereich hast du wahrscheinlich klein gehalten.";
  }
  var SCHAETZUNG = [
    { id: "selbstwert", raum: "selbstwert", frage: "Wie fest stehst du zu dir?" },
    { id: "kontrolle", raum: null, frage: "Wie gut hast du im Griff, was in dir hochkommt?" },
    { id: "scham", raum: "scham", frage: "Wie gut kommst du mit Fehlern klar, ohne dich zu verstecken?" },
    { id: "trauer", raum: "trauer", frage: "Wie gut kannst du zulassen, dass etwas fehlt?" },
    { id: "angst", raum: "angst", frage: "Wie gut kannst du Angst bei dir lassen?" },
    { id: "naehe", raum: "liebe", frage: "Wie nah lässt du jemanden ran?" },
    { id: "aerger", raum: "aerger", frage: "Wie klar sagst du, wenn dir etwas nicht passt?" },
    { id: "fuermich", raum: "fuermich", frage: "Wie viel Zeit bleibt für dich?" }
  ];
  var STUFEN = [
    { wert: 0, text: "Kaum" },
    { wert: 1, text: "Wenig" },
    { wert: 2, text: "Mittel" },
    { wert: 3, text: "Viel" },
    { wert: 4, text: "Stark" }
  ];
  var JOHARI = "Grundlage ist das Johari-Fenster. Der blinde Fleck ist das, was du an dir nicht siehst und was im Verhalten trotzdem sichtbar wird.";

  function stufeOk(n) {
    return n === 0 || n === 1 || n === 2 || n === 3 || n === 4;
  }
  function stufeWert(n) {
    return n * 2.5;
  }
  function schaetzungVoll(schaetzung) {
    var i;
    if (!schaetzung) return false;
    for (i = 0; i < SCHAETZUNG.length; i++) {
      if (!stufeOk(schaetzung[SCHAETZUNG[i].id])) return false;
    }
    return true;
  }
  function fleckSatz(id) {
    if (id === "selbstwert") return "Du schätzt deinen Selbstwert hoch ein. Deine Antworten zeigen eher einen Stolz, der als Fassade hält. Du hältst dich über Leistung und darüber, wie du dastehst.";
    if (id === "aerger") return "Du schätzt dich als klar und direkt ein. Deine Antworten zeigen eher Ärger als Abwehr.";
    if (id === "scham") return "Du schätzt, dass du mit Fehlern gut klarkommst. Deine Antworten zeigen eher, dass Scham kaum Zugang hat.";
    if (id === "kontrolle") return "Du schätzt, dass du gut im Griff hast, was in dir hochkommt. Deine Antworten zeigen eher, dass einiges klein bleibt und anders gehalten wird.";
    if (id === "trauer") return "Du schätzt, dass du Trauer zulassen kannst. Deine Antworten zeigen eher, dass Trauer bei dir wenig Platz hat.";
    if (id === "angst") return "Du schätzt, dass du Angst bei dir lassen kannst. Deine Antworten zeigen eher Kontrolle oder Ausweichen.";
    if (id === "naehe") return "Du schätzt, dass du Nähe zulässt. Deine Antworten zeigen eher Abstand.";
    if (id === "fuermich") return "Du schätzt, dass Zeit für dich bleibt. Deine Antworten zeigen eher, dass diese Zeit weggeht.";
    return "";
  }
  function blinderFleck(schaetzung, raeume, typ) {
    var kandidaten = [];
    var kleine = 0;
    if (!schaetzungVoll(schaetzung) || !raeume || !typ) return null;
    SCHAETZUNG.forEach(function (item) {
      var selbst = stufeWert(schaetzung[item.id]);
      var ist;
      if (!item.raum) return;
      ist = raeume[item.raum];
      if (ist <= 4.5) kleine += 1;
      if (selbst >= 7.5 && ist <= 4.5 && selbst - ist >= 3) {
        kandidaten.push({ id: item.id, gap: selbst - ist, text: fleckSatz(item.id) });
      }
    });
    if (stufeWert(schaetzung.selbstwert) >= 7.5 && (typ.id === "macher" || typ.id === "kaempfer") && raeume.selbstwert <= 5) {
      kandidaten.push({ id: "selbstwert", gap: 9, text: fleckSatz("selbstwert") });
    }
    if (stufeWert(schaetzung.aerger) >= 7.5 && typ.id === "kaempfer") {
      kandidaten.push({ id: "aerger", gap: 8.5, text: fleckSatz("aerger") });
    }
    if (stufeWert(schaetzung.scham) >= 7.5 && raeume.scham <= 4) {
      kandidaten.push({ id: "scham", gap: 8, text: fleckSatz("scham") });
    }
    if (stufeWert(schaetzung.kontrolle) >= 7.5 && kleine >= 2) {
      kandidaten.push({ id: "kontrolle", gap: 7.5, text: fleckSatz("kontrolle") });
    }
    kandidaten.sort(function (a, b) { return b.gap - a.gap; });
    var gesehen = {};
    var saetze = [];
    kandidaten.forEach(function (k) {
      if (gesehen[k.id] || saetze.length >= 2) return;
      gesehen[k.id] = true;
      saetze.push(k.text);
    });
    if (!saetze.length) {
      saetze.push("Deine Einschätzung und deine Antworten liegen nah beieinander. Einen großen blinden Fleck zeigen die Antworten hier nicht.");
    }
    return {
      saetze: saetze,
      johari: JOHARI,
      zusammenfassung: saetze.join(" ")
    };
  }

  function auswerten(antworten, schaetzung) {
    var raeume = werte(antworten);
    var stand = typStand(antworten);
    if (!raeume || !stand) return null;
    var typ = typVon(stand[0].id);
    var neben = null;
    if (stand[1] && stand[0].punkte - stand[1].punkte <= 2) neben = typVon(stand[1].id);
    var klein = typ.raeume.map(function (id) {
      return { id: id, wert: raeume[id] };
    });
    return {
      raeume: raeume,
      klein: klein,
      typ: typ,
      neben: neben,
      stand: stand,
      titel: typ.name,
      lageSatz: typ.lead,
      basis: typ.basis,
      kompensation: typ.kompensation,
      umfeld: [typ.umfeld],
      kompensationRaum: klein.map(function (k) { return kompensationRaum(k.id, raeume); }),
      nebenSatz: neben ? "Dicht dahinter liegt bei dir: " + neben.name + "." : "",
      fleck: blinderFleck(schaetzung, raeume, typ)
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
    var schaetzung = {};
    var index = 0;
    var timer = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var schritte = [];
    var i;
    schritte.push({ art: "intro", nr: 1 });
    schritte.push({ art: "intro", nr: 2 });
    schritte.push({ art: "intro", nr: 3 });
    schritte.push({ art: "schaetzung", nr: 1 });
    schritte.push({ art: "schaetzung", nr: 2 });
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
        label.textContent = "Kurz vorab";
        bar.style.width = (schritt.nr * 8) + "%";
        var intro = document.createElement("div");
        intro.className = "er-intro";
        if (schritt.nr === 1) {
          var h1 = document.createElement("h2");
          h1.textContent = "Ich in der Mitte. Elf Bereiche drumherum.";
          intro.appendChild(h1);
          var rad = document.createElement("div");
          rad.className = "er-rad";
          intro.appendChild(rad);
          var p1 = document.createElement("p");
          p1.textContent = "Der grüne Ring zeigt, wo ein Mann stehen kann, ohne sich selbst zu verlieren.";
          intro.appendChild(p1);
          host.appendChild(intro);
          zeichneRad(rad, {}, true);
        } else if (schritt.nr === 2) {
          var h2 = document.createElement("h2");
          h2.textContent = "Bei vielen Männern ist hier zu wenig Platz.";
          intro.appendChild(h2);
          var ul2 = document.createElement("ul");
          ["Trauer", "Scham", "Verletzlichkeit", "Angst", "Raum für sich selbst"].forEach(function (name) {
            var li = document.createElement("li");
            li.textContent = name;
            ul2.appendChild(li);
          });
          intro.appendChild(ul2);
          host.appendChild(intro);
        } else {
          var h3 = document.createElement("h2");
          h3.textContent = "Unter Druck wird ausgeglichen.";
          intro.appendChild(h3);
          var ul3 = document.createElement("ul");
          ["Leistung", "Kontrolle", "Rückzug", "Anpassen"].forEach(function (name) {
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
      } else if (schritt.art === "schaetzung") {
        label.textContent = "Deine Einschätzung";
        bar.style.width = (schritt.nr === 1 ? "18%" : "24%");
        var boxS = document.createElement("div");
        boxS.className = "er-schaetz";
        var hS = document.createElement("h2");
        hS.textContent = schritt.nr === 1 ? "Wie schätzt du dich ein?" : "Und wie sieht es hier aus?";
        boxS.appendChild(hS);
        var pS = document.createElement("p");
        pS.textContent = "Tipp, wie stark das bei dir ist. Danach kommen die Situationen.";
        boxS.appendChild(pS);
        var von = schritt.nr === 1 ? 0 : 4;
        var bis = von + 4;
        var k;
        for (k = von; k < bis; k++) {
          (function (item) {
            var zeile = document.createElement("div");
            zeile.className = "er-item";
            var frage = document.createElement("p");
            frage.textContent = item.frage;
            zeile.appendChild(frage);
            var chips = document.createElement("div");
            chips.className = "er-chips";
            chips.setAttribute("role", "group");
            chips.setAttribute("aria-label", item.frage);
            STUFEN.forEach(function (stufe) {
              var btn = document.createElement("button");
              btn.type = "button";
              btn.textContent = stufe.text;
              if (schaetzung[item.id] === stufe.wert) btn.classList.add("is-on");
              btn.addEventListener("click", function () {
                schaetzung[item.id] = stufe.wert;
                var alle = chips.querySelectorAll("button");
                var b;
                for (b = 0; b < alle.length; b++) alle[b].classList.remove("is-on");
                btn.classList.add("is-on");
                var bereit = true;
                var n;
                for (n = von; n < bis; n++) {
                  if (!stufeOk(schaetzung[SCHAETZUNG[n].id])) bereit = false;
                }
                next.hidden = !bereit;
              });
              chips.appendChild(btn);
            });
            zeile.appendChild(chips);
            boxS.appendChild(zeile);
          })(SCHAETZUNG[k]);
        }
        host.appendChild(boxS);
        var fertig = true;
        for (k = von; k < bis; k++) {
          if (!stufeOk(schaetzung[SCHAETZUNG[k].id])) fertig = false;
        }
        next.hidden = !fertig;
        next.textContent = "Weiter";
        hS.tabIndex = -1;
        hS.focus({ preventScroll: true });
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
        frage.optionen.forEach(function (opt, oi) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "er-karte-antwort";
          btn.textContent = opt.text;
          if (punkte[schritt.nr] === oi) btn.classList.add("is-on");
          btn.addEventListener("click", function () {
            punkte[schritt.nr] = oi;
            window.clearTimeout(timer);
            timer = window.setTimeout(weiter, reduce ? 0 : 180);
          });
          feld.appendChild(btn);
        });
        host.appendChild(feld);
        next.hidden = !gueltig(punkte[schritt.nr]);
        next.textContent = "Weiter";
        legend.tabIndex = -1;
        legend.focus({ preventScroll: true });
      }
      document.title = label.textContent + " · Typ-Test";
      flow.scrollIntoView({ block: "start" });
    }

    function weiter() {
      window.clearTimeout(timer);
      if (index < schritte.length - 1) zeichnen(index + 1);
    }

    function zeigen(mailOk) {
      var r = auswerten(punkte, schaetzung);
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
      var basis = document.getElementById("er-basis");
      if (basis) basis.textContent = r.basis;
      var neben = document.getElementById("er-neben");
      if (neben) {
        neben.hidden = !r.nebenSatz;
        neben.textContent = r.nebenSatz;
      }
      document.getElementById("er-muster").textContent = r.kompensation;
      var umfeld = document.getElementById("er-umfeld");
      umfeld.textContent = "";
      r.umfeld.forEach(function (satz) {
        var li = document.createElement("li");
        li.textContent = satz;
        umfeld.appendChild(li);
      });
      var schluesselBox = document.getElementById("er-schluessel");
      schluesselBox.hidden = true;
      schluesselBox.textContent = "";
      var fleckBox = document.getElementById("er-fleck");
      if (fleckBox) {
        fleckBox.textContent = "";
        if (r.fleck) {
          var hF = document.createElement("h2");
          hF.textContent = "Dein blinder Fleck";
          fleckBox.appendChild(hF);
          r.fleck.saetze.forEach(function (satz) {
            var pF = document.createElement("p");
            pF.textContent = satz;
            fleckBox.appendChild(pF);
          });
          var pJ = document.createElement("p");
          pJ.className = "er-hinweis";
          pJ.textContent = r.fleck.johari;
          fleckBox.appendChild(pJ);
          fleckBox.hidden = false;
        } else {
          fleckBox.hidden = true;
        }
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
        wert.textContent = "Dein Stand: " + String(k.wert).replace(".", ",") + " von 10";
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

      document.getElementById("er-aria").textContent = r.titel + ". " + r.lageSatz;
      result.scrollIntoView({ block: "start" });
      var titel = document.getElementById("er-titel");
      if (titel) { titel.tabIndex = -1; titel.focus({ preventScroll: true }); }
      document.title = r.titel + " · Typ-Test";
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
      var r = auswerten(punkte, schaetzung);
      if (!r || !r.fleck) return;
      send.disabled = true;
      send.textContent = "…";
      radPng(r.raeume, function (png) {
        var body = {
          name: name,
          email: email,
          consent: true,
          marketing: marketing,
          lage: r.typ.id,
          titel: r.titel,
          lageSatz: r.lageSatz + (r.nebenSatz ? " " + r.nebenSatz : ""),
          kompensation: r.kompensation,
          schluessel: r.basis,
          fleck: r.fleck.zusammenfassung,
          johari: r.fleck.johari,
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
        fetch("https://jztwnumtwihomgxwlwor.supabase.co/functions/v1/send-emotionsraeume-result", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: "sb_publishable_yWcwDruITLbaok1rBl4Fiw_Ddjn9xZe",
            Authorization: "Bearer sb_publishable_yWcwDruITLbaok1rBl4Fiw_Ddjn9xZe"
          },
          body: JSON.stringify(body)
        }).then(function (res) { return res.json().catch(function () { return {}; }); })
          .then(function (data) { zeigen(!!(data && data.mailed)); })
          .catch(function () { zeigen(false); });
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
      schaetzung = {};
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
      schaetzung = {};
      result.hidden = true;
      start.hidden = false;
      if (faq) faq.hidden = false;
      document.title = "Welcher Mann bist du, wenn es eng wird?";
      start.scrollIntoView({ block: "start" });
    });
  }

  return {
    ROOMS: ROOMS,
    TYPEN: TYPEN,
    FRAGEN: FRAGEN,
    SPIEGEL: SPIEGEL,
    SCHAETZUNG: SCHAETZUNG,
    blinderFleck: blinderFleck,
    gueltig: gueltig,
    werte: werte,
    typStand: typStand,
    kompensationRaum: kompensationRaum,
    auswerten: auswerten,
    boot: boot
  };
});
