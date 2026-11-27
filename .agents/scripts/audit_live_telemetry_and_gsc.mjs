#!/usr/bin/env node
/**
 * Auditor Determinista en Vivo (Supabase v1/v2 + Google Search Console) — Estándar v4.1.0
 * Uso: node .agents/scripts/audit_live_telemetry_and_gsc.mjs
 */
import fs from 'fs';
import crypto from 'crypto';

const envText = fs.readFileSync('.env.local', 'utf8');
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
}

const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const headers = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };

const lastLogRes = await fetch(
  `${SUPABASE_URL}/rest/v1/analytics_events?select=id,source,created_at&event_type=eq.autonomous_evolution_log&order=created_at.desc&limit=5`,
  { headers }
);
const lastLogs = await lastLogRes.json();
const lastLoop1Log = lastLogs.find((l) => !String(l.source).includes('meta')) || lastLogs[0];
const sinceIso = process.argv[2] || lastLoop1Log?.created_at || '2026-11-20T00:00:00Z';

const eventsRes = await fetch(
  `${SUPABASE_URL}/rest/v1/analytics_events?select=id,event_type,source,path,user_agent,created_at&created_at=gt.${encodeURIComponent(
    sinceIso
  )}&order=created_at.asc&limit=1500`,
  { headers }
);
const events = await eventsRes.json();

const byType = {};
const frictionEvents = [];
const conversions = [];
const sessions = {};
let humanCount = 0;

for (const ev of events) {
  if (ev.event_type === 'autonomous_evolution_log') continue;
  const ua = ev.user_agent || '';
  const idx = ua.indexOf('__UX_META__:');
  let meta = {};
  if (idx !== -1) {
    try {
      meta = JSON.parse(ua.slice(idx + 12));
    } catch {}
  }
  const isBot =
    meta?.acquisition?.is_bot ||
    meta?.attribution?.is_bot ||
    /bot|crawler|spider|headless|lighthouse|prerender/i.test(ua.slice(0, idx !== -1 ? idx : ua.length));
  if (isBot) continue;

  humanCount++;
  byType[ev.event_type] = (byType[ev.event_type] || 0) + 1;

  const sid = meta.session_id || 'unknown';
  if (!sessions[sid]) {
    sessions[sid] = {
      sid,
      geo: meta.geo
        ? `${meta.geo.city || '?'}, ${meta.geo.region || '?'} (CP ${meta.geo.zip || meta.geo.postal || '?'})`
        : '?',
      viewport: meta.device
        ? meta.device.viewport || `${meta.device.viewport_w || '?'}x${meta.device.viewport_h || '?'}`
        : '?',
      channel: meta.acquisition?.traffic_channel || meta.attribution?.channel || '?',
      referrer: meta.acquisition?.referrer_domain || meta.attribution?.utm_source || '-',
      returning: `${Boolean(meta.is_returning)} (#${meta.visit_number || meta.visit_count || 1})`,
      events: 0,
      maxActiveS: 0,
      trail: [],
    };
  }
  const s = sessions[sid];
  s.events++;
  const actS = Math.round((meta?.timers?.active_time_ms || 0) / 1000);
  if (actS > s.maxActiveS) s.maxActiveS = actS;

  if (['dead_click', 'rage_click', 'text_copy', 'exit_intent', 'js_error'].includes(ev.event_type)) {
    frictionEvents.push({
      sid,
      time: ev.created_at,
      type: ev.event_type,
      source: ev.source,
      path: ev.path,
      sec: meta.section,
      text: meta.element_text || meta.copied_text,
      extra: meta.extra,
    });
  }

  if (
    [
      'whatsapp_click',
      'cotizar_click',
      'precotizador_step',
      'precotizador_backtrack',
      'tiktok_interaction',
      'experience_interaction',
      'extra_service_interest',
    ].includes(ev.event_type)
  ) {
    s.trail.push(`${ev.event_type}:${ev.source}`);
    if (ev.event_type === 'whatsapp_click') {
      conversions.push({
        sid,
        geo: s.geo,
        viewport: s.viewport,
        channel: s.channel,
        time: ev.created_at,
        source: ev.source,
        kind: meta.event_kind,
        guests: meta.guests_range,
        pkg: meta.package_name,
        day: meta.preferred_day,
        extra: meta.extra,
      });
    }
  }
}

const leadsRes = await fetch(
  `${SUPABASE_URL}/rest/v1/leads?select=id,created_at&created_at=gt.${encodeURIComponent(sinceIso)}`,
  { headers }
);
const leads = await leadsRes.json();

let gscTop = [];
let gscSummary = { clicks: 0, impressions: 0 };
try {
  const gscCreds = JSON.parse(fs.readFileSync('.gsc-credentials.json', 'utf8'));
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const h = b64({ alg: 'RS256', typ: 'JWT' });
  const c = b64({
    iss: gscCreds.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: gscCreds.token_uri,
    iat: now,
    exp: now + 3600,
  });
  const sign = crypto.createSign('RSA-SHA256');
  sign.update(`${h}.${c}`);
  const jwt = `${h}.${c}.${sign.sign(gscCreds.private_key, 'base64url')}`;
  const tokRes = await fetch(gscCreds.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`,
  });
  const { access_token } = await tokRes.json();
  const end = new Date().toISOString().slice(0, 10);
  const start = new Date(Date.now() - 90 * 86400 * 1000).toISOString().slice(0, 10);
  const qRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
      'sc-domain:sanpedro.aionia.com.mx'
    )}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['query'], rowLimit: 20 }),
    }
  );
  const qData = await qRes.json();
  for (const r of qData.rows || []) {
    gscSummary.clicks += r.clicks;
    gscSummary.impressions += r.impressions;
    gscTop.push({
      query: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr_pct: Number((r.ctr * 100).toFixed(2)),
      position: Number(r.position.toFixed(2)),
    });
  }
} catch (err) {
  gscSummary.error = err.message;
}

console.log(
  JSON.stringify(
    {
      last_cut_source: lastLoop1Log?.source,
      window_since: sinceIso,
      window_until: new Date().toISOString(),
      raw_events_count: events.length,
      human_events_count: humanCount,
      human_sessions_count: Object.keys(sessions).length,
      new_leads_count: Array.isArray(leads) ? leads.length : 0,
      events_by_type: byType,
      whatsapp_conversions: conversions,
      friction_events: frictionEvents,
      sessions: Object.values(sessions),
      gsc_summary: gscSummary,
      gsc_top_20: gscTop,
    },
    null,
    2
  )
);
