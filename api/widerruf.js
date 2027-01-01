/* Widerruf nach § 356a BGB. Sendet die Eingangsbestätigung an die Kundin
   oder den Kunden und eine Kopie an hello@shiftmyhorizon.com.

   Vercel Environment Variables:
     RESEND_API_KEY        Pflicht in Production. Derselbe Resend-Schlüssel,
                           der schon für die Supabase-Mails genutzt wird.
     RESEND_FROM           Optional. Standard: Shift My Horizon <hello@shiftmyhorizon.com>
     WIDERRUF_MAIL_MOCK    Nur lokal. "1" verschickt keine Mail und gibt die
                           Nachrichten in der Antwort zurück. */

const OWNER = "hello@shiftmyhorizon.com";
const MAX = {
  name: 120,
  email: 200,
  product: 200,
  purchaseDate: 40,
  reference: 120
};

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function clip(value, max) {
  if (value == null) return "";
  return String(value).replace(/\s+/g, " ").trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= MAX.email;
}

function berlinStamp(date) {
  return new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(date);
}

function readBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === "string") {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch (err) {
      return Promise.reject(err);
    }
  }
  return new Promise(function (resolve, reject) {
    var chunks = [];
    var size = 0;
    req.on("data", function (chunk) {
      size += chunk.length;
      if (size > 20000) {
        reject(new Error("too_large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", function () {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function parseWithdrawal(body) {
  var honeypot = clip(body.website || body.company || "", 200);
  var name = clip(body.name, MAX.name);
  var email = clip(body.email, MAX.email).toLowerCase();
  var product = clip(body.product, MAX.product);
  var purchaseDate = clip(body.purchaseDate, MAX.purchaseDate);
  var reference = clip(body.reference, MAX.reference);
  var confirmed = body.confirmed === true || body.confirmed === "true";

  if (honeypot) return { spam: true };
  if (!confirmed) return { error: "confirm" };
  if (name.length < 2) return { error: "name" };
  if (!validEmail(email)) return { error: "email" };
  if (product.length < 2) return { error: "product" };
  if (purchaseDate && !/^[0-9A-Za-zÄÖÜäöüß .\/-]{2,40}$/.test(purchaseDate)) {
    return { error: "purchaseDate" };
  }
  return {
    data: {
      name: name,
      email: email,
      product: product,
      purchaseDate: purchaseDate,
      reference: reference
    }
  };
}

function withdrawalText(data, receivedAt) {
  var lines = [
    "Eingangsbestätigung deines Widerrufs",
    "",
    "Dein Widerruf ist bei mir eingegangen.",
    "",
    "Inhalt der Widerrufserklärung:",
    "Name: " + data.name,
    "E-Mail: " + data.email,
    "Gekauftes Produkt: " + data.product,
    "Kaufdatum: " + (data.purchaseDate || "nicht angegeben"),
    "Bestell- oder Zahlungsreferenz: " + (data.reference || "nicht angegeben"),
    "",
    "Eingang: " + receivedAt + " (Europe/Berlin)",
    "",
    "Janosch Brase",
    "Matthias-Erzberger-Straße 10",
    "78467 Konstanz",
    "hello@shiftmyhorizon.com"
  ];
  return lines.join("\n");
}

function withdrawalHtml(text) {
  return '<pre style="font:16px/1.5 sans-serif;white-space:pre-wrap">' + escapeHtml(text) + "</pre>";
}

async function sendResend(payload) {
  var key = process.env.RESEND_API_KEY;
  var from = process.env.RESEND_FROM || "Shift My Horizon <hello@shiftmyhorizon.com>";
  var res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + key
    },
    body: JSON.stringify({
      from: from,
      to: payload.to,
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      html: payload.html
    })
  });
  if (!res.ok) {
    var detail = await res.text();
    var err = new Error("email_failed");
    err.status = res.status;
    err.detail = detail;
    throw err;
  }
  return res.json();
}

async function deliver(data, receivedAt) {
  var text = withdrawalText(data, receivedAt);
  var html = withdrawalHtml(text);
  var customer = {
    to: [data.email],
    replyTo: OWNER,
    subject: "Eingangsbestätigung deines Widerrufs",
    text: text,
    html: html
  };
  var copyText = [
    "Kopie eines Widerrufs über die Website",
    "",
    text
  ].join("\n");
  var copy = {
    to: [OWNER],
    replyTo: data.email,
    subject: "Widerruf eingegangen: " + data.name,
    text: copyText,
    html: withdrawalHtml(copyText)
  };

  if (process.env.WIDERRUF_MAIL_MOCK === "1") {
    return { mocked: true, customer: customer, copy: copy };
  }
  if (!process.env.RESEND_API_KEY) {
    var missing = new Error("missing_secret");
    missing.code = "missing_secret";
    throw missing;
  }

  await sendResend(customer);
  try {
    await sendResend(copy);
  } catch (err) {
    console.error("Widerruf-Kopie", err.status || "", err.detail || err.message);
  }
  return { mocked: false };
}

async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    json(res, 405, { error: "method" });
    return;
  }

  var body;
  try {
    body = await readBody(req);
  } catch (err) {
    json(res, 400, { error: "json" });
    return;
  }

  var parsed = parseWithdrawal(body || {});
  if (parsed.spam) {
    json(res, 200, { ok: true });
    return;
  }
  if (parsed.error) {
    json(res, 400, { error: parsed.error });
    return;
  }

  var receivedAt = berlinStamp(new Date());
  try {
    var result = await deliver(parsed.data, receivedAt);
    var payload = { ok: true, receivedAt: receivedAt };
    if (result.mocked) payload.mock = { customer: result.customer, copy: result.copy };
    json(res, 200, payload);
  } catch (err) {
    if (err.code === "missing_secret") {
      json(res, 500, { error: "missing_secret", secret: "RESEND_API_KEY" });
      return;
    }
    console.error("Widerruf-Mail", err.status || "", err.detail || err.message);
    json(res, 502, { error: "email_failed" });
  }
}

module.exports = handler;
module.exports.parseWithdrawal = parseWithdrawal;
module.exports.withdrawalText = withdrawalText;
module.exports.berlinStamp = berlinStamp;
