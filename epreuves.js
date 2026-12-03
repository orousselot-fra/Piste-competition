/* Catalogue des épreuves (France, athlètes valides) + épreuves combinées.
   Les identifiants existants (50m, hauteur, 2000mm…) sont conservés pour rester compatibles avec les données et les barèmes. */
(() => {
  const E = {}, add = (id, n, t, g) => { E[id] = [n, t, g]; }, c2 = d => String(d).replace('.', ',');
  const SPRINT = 'Sprint', HAIES = 'Haies', REL = 'Relais', FOND = 'Demi-fond & fond', STEEP = 'Steeple', CROSS = 'Cross',
    ROUTE = 'Route', TRAIL = 'Trail & montagne', MARCHE = 'Marche', SAUTS = 'Sauts', LANC = 'Lancers';

  [30, 40, 50, 60, 70, 75, 80, 90, 100, 120, 150, 200, 250, 300, 350, 400].forEach(d => add(d + 'm', d + ' m', 't', SPRINT));
  [40, 50, 60, 80, 100, 110, 200, 250, 300, 320, 400].forEach(d => add(d + 'mh', d + ' m haies', 't', HAIES));

  [50, 60, 80, 100, 200, 400].forEach(d => { add('4x' + d, '4x' + d + ' m', 't', REL); add('4x' + d + 'mx', '4x' + d + ' m mixte', 't', REL); });
  add('4x300', '4x300 m', 't', REL);
  add('2x2x400mx', '2x2x400 m mixte', 't', REL);
  add('4xspr', 'Relais suédois (1000 m)', 't', REL);
  add('smr', 'Sprint Medley Relay', 't', REL);
  add('4xhurmx', 'Relais haies mixte', 't', REL);
  add('4x800', '4x800 m', 't', REL); add('4x1500', '4x1500 m', 't', REL);
  add('dmr', 'Distance Medley Relay', 't', REL); add('medley', 'Relais Medley', 't', REL);

  [500, 600, 800, 1000, 1200, 1500, 2000, 3000, 5000, 10000, 20000].forEach(d => add(d + 'm', d + ' m', 't', FOND));
  add('mile', '1 Mile', 't', FOND); add('1h', '1 Heure (distance)', 'f', FOND);
  [1500, 2000, 3000].forEach(d => add(d + 's', d + ' m steeple', 't', STEEP));

  [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 14, 16, 18]
    .forEach(d => add('xc' + String(d).replace('.', '_'), 'Cross ' + c2(d) + ' km', 't', CROSS));
  add('xc', 'Cross (autre distance)', 't', CROSS);

  [1, 1.5, 2, 3, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30, 50, 100].forEach(d => add('r' + String(d).replace('.', '_'), c2(d) + ' km route', 't', ROUTE));
  add('r10mi', '10 Miles route', 't', ROUTE); add('rsm', 'Semi-marathon', 't', ROUTE); add('rmar', 'Marathon', 't', ROUTE);
  add('r24h', '24 Heures (distance)', 'f', ROUTE);

  add('tr5', '5 km trail', 't', TRAIL); add('tr10', '10 km trail', 't', TRAIL); add('tr21', '21 km trail', 't', TRAIL); add('trail', 'Trail (autre distance)', 't', TRAIL);
  add('fell5', '5 km course en montagne', 't', TRAIL); add('fell10', '10 km course en montagne', 't', TRAIL); add('fell', 'Course en montagne (autre)', 't', TRAIL);

  [600, 800, 1000, 1500, 2000, 3000, 5000, 10000, 20000].forEach(d => add(d + 'mm', d + ' m marche', 't', MARCHE));
  [2, 3, 5, 10, 20, 35, 50].forEach(d => add('mr' + d, d + ' km marche (route)', 't', MARCHE));

  add('hauteur', 'Hauteur', 'f', SAUTS); add('perche', 'Perche', 'f', SAUTS); add('longueur', 'Longueur', 'f', SAUTS); add('triple', 'Triple saut', 'f', SAUTS);
  add('longueurz', 'Longueur (zone)', 'f', SAUTS); add('triplez', 'Triple saut (zone)', 'f', SAUTS);
  add('hauteurs', 'Hauteur sans élan', 'f', SAUTS); add('longueurs', 'Longueur sans élan', 'f', SAUTS); add('triples', 'Triple saut sans élan', 'f', SAUTS);

  add('poids', 'Poids', 'f', LANC); add('disque', 'Disque', 'f', LANC); add('marteau', 'Marteau', 'f', LANC); add('javelot', 'Javelot', 'f', LANC);
  add('marteaul', 'Marteau lourd', 'f', LANC); add('balle', 'Lancer de balle', 'f', LANC);

  Object.assign(window.EV = window.EV || {}, E);
  window.EG = [SPRINT, HAIES, REL, FOND, STEEP, CROSS, ROUTE, TRAIL, MARCHE, SAUTS, LANC];

  /* Épreuves combinées : ordre officiel des épreuves (s = sexe : F fille/femme, G garçon/homme) */
  window.COMB = {
    pen_f: { n: 'Pentathlon F (salle)', s: 'F', evs: ['60mh', 'hauteur', 'poids', 'longueur', '800m'] },
    pen_h: { n: 'Pentathlon H (salle)', s: 'G', evs: ['60mh', 'longueur', 'poids', 'hauteur', '1000m'] },
    pen_hp: { n: 'Pentathlon H (piste)', s: 'G', evs: ['longueur', 'javelot', '200m', 'disque', '1500m'] },
    hep_f: { n: 'Heptathlon F (piste)', s: 'F', evs: ['100mh', 'hauteur', 'poids', '200m', 'longueur', 'javelot', '800m'] },
    hep_h: { n: 'Heptathlon H (salle)', s: 'G', evs: ['60m', 'longueur', 'poids', 'hauteur', '60mh', 'perche', '1000m'] },
    dec_h: { n: 'Décathlon H (piste)', s: 'G', evs: ['100m', 'longueur', 'poids', 'hauteur', '400m', '110mh', 'disque', 'perche', 'javelot', '1500m'] },
    dec_f: { n: 'Décathlon F (piste)', s: 'F', evs: ['100m', 'disque', 'perche', 'javelot', '400m', '100mh', 'longueur', 'poids', 'hauteur', '1500m'] }
  };

  /* Cotation World Athletics : course P=a(b-T)^c (T en s) ; saut P=a(M-b)^c (M en cm) ; lancer P=a(D-b)^c (D en m) */
  const FM = { '60m': [58.015, 11.5, 1.81], '100m': [25.4347, 18, 1.81], '200m': [5.8425, 38, 1.81], '400m': [1.53775, 82, 1.81], '1000m': [0.08713, 305.5, 1.85], '1500m': [0.03768, 480, 1.85],
    '60mh': [20.5173, 15.5, 1.92], '110mh': [5.74352, 28.5, 1.92], hauteur: [0.8465, 75, 1.42, 'cm'], perche: [0.2797, 100, 1.35, 'cm'], longueur: [0.14354, 220, 1.4, 'cm'],
    poids: [51.39, 1.5, 1.05], disque: [12.91, 4, 1.1], javelot: [10.14, 7, 1.08] };
  const FW = { '100m': [17.857, 21, 1.81], '200m': [4.99087, 42.5, 1.81], '400m': [1.34285, 91.7, 1.81], '800m': [0.11193, 254, 1.88], '1500m': [0.02883, 535, 1.88],
    '60mh': [20.0479, 17, 1.835], '100mh': [9.23076, 26.7, 1.835], hauteur: [1.84523, 75, 1.348, 'cm'], perche: [0.44125, 100, 1.35, 'cm'], longueur: [0.188807, 210, 1.41, 'cm'],
    poids: [56.0211, 1.5, 1.05], disque: [12.3311, 3, 1.1], javelot: [15.9803, 3.8, 1.04] };
  window.cpts = (key, e, v) => {
    const C = window.COMB[key]; if (!C || v == null) return null;
    const f = (C.s == 'F' ? FW : FM)[e.id]; if (!f) return null;
    const [a, b, c, u] = f;
    if (e.t == 't') { const x = v / 100; return x >= b ? 0 : Math.floor(a * Math.pow(b - x, c)); }
    const m = u == 'cm' ? v : v / 100; return m <= b ? 0 : Math.floor(a * Math.pow(m - b, c));
  };
})();
