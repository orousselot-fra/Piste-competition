import { getStore } from '@netlify/blobs';
import crypto from 'node:crypto';

const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';
const rnd = n => Array.from(crypto.randomBytes(n), b => ALPHA[b % ALPHA.length]).join('');
const same = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && crypto.timingSafeEqual(a, b); };

export default async (req) => {
  if (req.method !== 'POST') return J({ error: 'POST uniquement' }, 405);
  const store = getStore({ name: 'clubs', consistency: 'strong' });
  const b = await req.json().catch(() => ({}));
  const act = new URL(req.url).pathname.split('/').pop();

  if (act === 'create') {
    const name = String(b.name || '').trim().slice(0, 80);
    if (!name) return J({ error: 'nom requis' }, 400);
    for (let i = 0; i < 5; i++) {
      const id = rnd(6), club = { name, edit: rnd(10), view: rnd(10), seq: 0, recs: {} };
      const r = await store.setJSON('club:' + id, club, { onlyIfNew: true });
      if (r.modified) return J({ id, edit: club.edit, view: club.view });
    }
    return J({ error: 'réessayez' }, 409);
  }

  if (act === 'sync') {
    const id = String(b.club || ''), code = String(b.code || ''), since = +b.since || 0;
    const changes = Array.isArray(b.changes) ? b.changes.slice(0, 3000) : [];
    if (!/^[a-z0-9]{6}$/.test(id)) return J({ error: 'club' }, 404);
    const key = 'club:' + id;
    for (let i = 0; i < 8; i++) {
      const g = await store.getWithMetadata(key, { type: 'json' });
      if (!g) return J({ error: 'club introuvable' }, 404);
      const c = g.data;
      const role = same(code, c.edit) ? 'edit' : same(code, c.view) ? 'view' : null;
      if (!role) return J({ error: 'code invalide' }, 403);
      let dirty = false;
      if (role === 'edit') for (const ch of changes) {
        if (!ch || typeof ch.k !== 'string' || ch.k.length > 200 || !(+ch.t > 0)) continue;
        const cur = c.recs[ch.k];
        if (!cur || ch.t > cur.t) { c.seq++; c.recs[ch.k] = { t: +ch.t, v: ch.d ? null : ch.v, d: ch.d ? 1 : 0, s: c.seq }; dirty = true; }
      }
      if (dirty) {
        const r = await store.setJSON(key, c, { onlyIfMatch: g.etag });
        if (!r.modified) continue; // un autre appareil a écrit entre-temps : on relit et on fusionne
      }
      const recs = {};
      for (const k in c.recs) if (c.recs[k].s > since) recs[k] = c.recs[k];
      return J({ role, name: c.name, seq: c.seq, now: Date.now(), recs, codes: role === 'edit' ? { edit: c.edit, view: c.view } : null });
    }
    return J({ error: 'serveur occupé, réessayez' }, 409);
  }
  return J({ error: 'inconnu' }, 404);
};

export const config = { path: '/api/*' };
