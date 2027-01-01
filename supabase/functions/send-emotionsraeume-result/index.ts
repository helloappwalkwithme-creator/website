// Speichert den Lead vom Emotionsräume-Test und schickt die Auswertung per E-Mail.
//
// Geheimnis (Supabase Edge Function Secret, nie im Code):
//   RESEND_API_KEY   Pflicht. Derselbe Schlüssel wie bei notify-form.
//   RESEND_FROM      Optional. Sonst "Shift My Horizon <hello@shiftmyhorizon.com>".
//
// verify_jwt ist aus, weil die Seite den öffentlichen Publishable Key schickt.

const cors: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}

function clip(value: unknown, max = 400): string {
  if (value == null) return "";
  const text = String(value).replace(/\s+/g, " ").trim();
  return text.length > max ? text.slice(0, max) : text;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type RoomLine = { name: string; score: string; ideal: string };
type SmallRoom = {
  name: string;
  score: string;
  ideal: string;
  compensation: string;
  signals: string[];
  first: string[];
  days: string[];
};

function mailHtml(input: {
  name: string;
  titel: string;
  lageSatz: string;
  kompensation: string;
  rooms: RoomLine[];
  klein: SmallRoom[];
  schluessel: string;
  fleck: string;
  johari: string;
  chart: boolean;
}): string {
  const hello = input.name ? `Hallo ${escapeHtml(input.name)},` : "Hallo,";
  const bars = input.rooms.map((room) => {
    const pct = Math.max(4, Math.min(100, Number(String(room.score).replace(",", ".")) * 10));
    return `<tr>
      <td style="padding:6px 8px 6px 0;font:14px/1.4 sans-serif;color:#16130E;white-space:nowrap">${escapeHtml(room.name)}</td>
      <td style="padding:6px 0;width:100%">
        <div style="background:#E6E2D9;border-radius:99px;height:10px;overflow:hidden">
          <div style="width:${pct}%;height:10px;background:#7E6A42"></div>
        </div>
      </td>
      <td style="padding:6px 0 6px 8px;font:14px/1.4 sans-serif;color:#6E685F;white-space:nowrap">${escapeHtml(room.score)} / 10</td>
    </tr>`;
  }).join("");

  const cards = input.klein.map((room, i) => {
    const signals = room.signals.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    const first = room.first.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    const days = room.days.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    return `<div style="border:1px solid #E6E2D9;border-radius:14px;padding:16px;margin:0 0 14px">
      <h2 style="font:22px/1.25 Georgia,serif;margin:0 0 8px;color:#16130E">${i + 1}. ${escapeHtml(room.name)}</h2>
      <p style="margin:0 0 10px;color:#6E685F;font:14px/1.5 sans-serif">Dein Raum: ${escapeHtml(room.score)} von 10 · Modellraum: ${escapeHtml(room.ideal)} von 10</p>
      <p style="margin:0 0 8px;font:15px/1.55 sans-serif"><strong>Wie du das wahrscheinlich kompensierst:</strong> ${escapeHtml(room.compensation)}</p>
      <p style="margin:12px 0 6px;font:15px/1.4 sans-serif"><strong>Wie du diesen Raum überhaupt bemerkst</strong></p>
      <ul style="margin:0 0 10px;padding-left:18px;font:15px/1.55 sans-serif">${signals}</ul>
      <p style="margin:12px 0 6px;font:15px/1.4 sans-serif"><strong>Deine erste Übung, um den Raum zu vergrößern</strong></p>
      <ol style="margin:0 0 10px;padding-left:18px;font:15px/1.55 sans-serif">${first}</ol>
      <p style="margin:12px 0 6px;font:15px/1.4 sans-serif"><strong>Nächste 7 Tage</strong></p>
      <ol style="margin:0;padding-left:18px;font:15px/1.55 sans-serif">${days}</ol>
    </div>`;
  }).join("");

  const chart = input.chart
    ? `<p style="margin:0 0 16px"><img src="cid:emotionsraeume" alt="Deine Emotionsräume" width="520" style="max-width:100%;height:auto;border:0"></p>`
    : "";

  return `<!DOCTYPE html><html lang="de"><body style="margin:0;background:#F4F3EF;color:#16130E">
    <div style="max-width:600px;margin:0 auto;padding:28px 18px;font:16px/1.55 sans-serif">
      <p style="margin:0 0 8px;color:#13796A;font:13px/1.4 sans-serif;letter-spacing:.08em;text-transform:uppercase">Typ-Test</p>
      <p style="margin:0 0 16px">${hello}</p>
      <h1 style="font:28px/1.2 Georgia,serif;margin:0 0 12px">${escapeHtml(input.titel)}</h1>
      <p style="margin:0 0 16px">${escapeHtml(input.lageSatz)}</p>
      ${chart}
      <p style="margin:0 0 8px"><strong>Dein Stand</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:0 0 18px">${bars}</table>
      <p style="margin:0 0 16px">${escapeHtml(input.kompensation)}</p>
      ${input.schluessel ? `<p style="background:#E9F3F0;border-radius:12px;padding:14px;margin:0 0 16px">${escapeHtml(input.schluessel)}</p>` : ""}
      ${input.fleck ? `<div style="border:1px solid #E6E2D9;border-radius:14px;padding:16px;margin:0 0 16px"><h2 style="font:22px/1.25 Georgia,serif;margin:0 0 8px">Dein blinder Fleck</h2><p style="margin:0 0 8px">${escapeHtml(input.fleck)}</p><p style="margin:0;color:#6E685F;font-size:14px">${escapeHtml(input.johari)}</p></div>` : ""}
      ${cards}
      <p style="margin:22px 0 12px"><a href="https://www.shiftmyhorizon.com/session" style="display:inline-block;background:#13796A;color:#fff;text-decoration:none;padding:14px 18px;border-radius:12px;font-weight:600">Kostenloses 30-Minuten-Gespräch anfragen</a></p>
      <p style="margin:0 0 8px;color:#6E685F;font-size:14px">30 Minuten per Video-Call. Kostenlos. Danach musst du dich für nichts entscheiden.</p>
      <p style="margin:18px 0 0;color:#6E685F;font-size:13px">Reflexionsmodell, keine Therapie und keine Diagnose. Wenn Gefühle dich stark belasten, kann es guttun, dir Unterstützung bei einer Fachperson zu holen.</p>
    </div>
  </body></html>`;
}

function mailText(input: { name: string; titel: string; basis: string; fleck: string; johari: string; klein: SmallRoom[] }): string {
  const lines = [
    input.name ? `Hallo ${input.name},` : "Hallo,",
    "",
    input.titel,
    input.basis || "",
    "",
    "Dein blinder Fleck",
    input.fleck || "",
    input.johari || "",
    "",
    ...input.klein.map((room, i) => `${i + 1}. ${room.name}: ${room.score} von 10. ${room.compensation}`),
    "",
    "Kostenloses 30-Minuten-Gespräch: https://www.shiftmyhorizon.com/session",
    "",
    "Reflexionsmodell, keine Therapie und keine Diagnose.",
  ];
  return lines.join("\n");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "method" });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "json" });
  }

  const email = clip(body.email, 200).toLowerCase();
  const name = clip(body.name, 80);
  const consent = body.consent === true;
  const marketing = body.marketing === true;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(400, { error: "email" });
  if (!consent) return json(400, { error: "consent" });

  const titel = clip(body.titel, 180);
  const lage = clip(body.lage, 40);
  const lageSatz = clip(body.lageSatz, 240);
  const kompensation = clip(body.kompensation, 300);
  const schluessel = clip(body.schluessel, 400);
  const fleck = clip(body.fleck, 700);
  const johari = clip(body.johari, 240);
  const roomsRaw = Array.isArray(body.rooms) ? body.rooms.slice(0, 11) : [];
  const kleinRaw = Array.isArray(body.klein) ? body.klein.slice(0, 3) : [];
  if (!titel || roomsRaw.length !== 11 || kleinRaw.length < 2) return json(400, { error: "result" });

  const rooms: RoomLine[] = roomsRaw.map((item) => {
    const row = item && typeof item === "object" ? item as Record<string, unknown> : {};
    return { name: clip(row.name, 60), score: clip(row.score, 8), ideal: clip(row.ideal, 8) };
  });
  const klein: SmallRoom[] = kleinRaw.map((item) => {
    const row = item && typeof item === "object" ? item as Record<string, unknown> : {};
    const days = Array.isArray(row.days) ? row.days.slice(0, 3).map((d) => clip(d, 180)) : [];
    const signals = Array.isArray(row.signals) ? row.signals.slice(0, 4).map((d) => clip(d, 180)) : [];
    const first = Array.isArray(row.first) ? row.first.slice(0, 6).map((d) => clip(d, 180)) : [];
    return {
      name: clip(row.name, 60),
      score: clip(row.score, 8),
      ideal: clip(row.ideal, 8),
      compensation: clip(row.compensation, 280),
      signals,
      first,
      days,
    };
  });

  const scores: Record<string, string> = {};
  rooms.forEach((room) => { scores[room.name] = room.score; });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  let stored = false;
  let leadId = "";
  if (supabaseUrl && serviceKey) {
    const insert = await fetch(`${supabaseUrl}/rest/v1/emotionsraeume_leads`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        first_name: name || null,
        email,
        lage: lage || null,
        pattern: titel,
        smallest_rooms: klein.map((room) => room.name),
        room_scores: scores,
        blind_spot: fleck || null,
        consent_result: true,
        consent_marketing: marketing,
        consent_text_version: "2027-01-fleck",
        mail_status: "pending",
      }),
    });
    if (insert.ok) {
      stored = true;
      const rows = await insert.json();
      leadId = Array.isArray(rows) && rows[0] && rows[0].id ? String(rows[0].id) : "";
    } else {
      console.error("lead insert", insert.status, await insert.text());
    }
  }

  const key = Deno.env.get("RESEND_API_KEY");
  let mailed = false;
  if (key) {
    const chartRaw = typeof body.chartPng === "string" ? body.chartPng : "";
    const chart = chartRaw.startsWith("data:image/png;base64,") ? chartRaw.slice("data:image/png;base64,".length) : "";
    const from = Deno.env.get("RESEND_FROM") || "Shift My Horizon <hello@shiftmyhorizon.com>";
    const payload: Record<string, unknown> = {
      from,
      to: [email],
      subject: "Deine Auswertung: Welcher Mann bist du, wenn es eng wird?",
      html: mailHtml({ name, titel, lageSatz, kompensation, rooms, klein, schluessel, fleck, johari, chart: chart.length > 40 && chart.length < 500000 }),
      text: mailText({ name, titel, basis: schluessel, fleck, johari, klein }),
    };
    if (chart.length > 40 && chart.length < 500000) {
      payload.attachments = [{ filename: "emotionsraeume.png", content: chart, content_id: "emotionsraeume" }];
    }
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify(payload),
    });
    mailed = sent.ok;
    if (!sent.ok) console.error("Resend", sent.status, await sent.text());
  }

  if (stored && leadId && supabaseUrl && serviceKey) {
    await fetch(`${supabaseUrl}/rest/v1/emotionsraeume_leads?id=eq.${leadId}`, {
      method: "PATCH",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mail_status: mailed ? "sent" : "failed" }),
    });
  }

  return json(200, { ok: true, stored, mailed });
});
