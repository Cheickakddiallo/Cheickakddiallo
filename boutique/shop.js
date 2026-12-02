// Boutique de démonstration "Sanu Beauté" — écrans mobiles (390 x 844 CSS px)
(function () {
  const AMBER = `<linearGradient id="amb" x1="0" x2="1"><stop offset="0" stop-color="#5e2c0b"/><stop offset=".35" stop-color="#b8681f"/><stop offset=".55" stop-color="#d98d3c"/><stop offset="1" stop-color="#5a2a0a"/></linearGradient>`;
  const GOLD = `<linearGradient id="gld" x1="0" x2="1"><stop offset="0" stop-color="#7d5f22"/><stop offset=".45" stop-color="#ecd590"/><stop offset=".6" stop-color="#c9a24f"/><stop offset="1" stop-color="#7a5b20"/></linearGradient>`;
  const SHADOW = `<radialGradient id="shd"><stop offset="0" stop-color="#3b2410" stop-opacity=".38"/><stop offset="1" stop-color="#3b2410" stop-opacity="0"/></radialGradient>`;

  function label(x, y, w, h, line) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#f6eddc"/>
      <text x="${x + w / 2}" y="${y + h * 0.48}" text-anchor="middle" font-family="Playfair Display" font-weight="600" font-size="${h * 0.32}" fill="#3a2410" letter-spacing="1.5">SANU</text>
      <line x1="${x + w * 0.3}" x2="${x + w * 0.7}" y1="${y + h * 0.6}" y2="${y + h * 0.6}" stroke="#b8893b" stroke-width=".8"/>
      <text x="${x + w / 2}" y="${y + h * 0.8}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="${h * 0.13}" fill="#7a5a33" letter-spacing="1.2">${line}</text>`;
  }

  const jar = (dx = 0, dy = 0, s = 1) => `<g transform="translate(${dx} ${dy}) scale(${s})">
      <ellipse cx="100" cy="171" rx="66" ry="10" fill="url(#shd)"/>
      <rect x="42" y="80" width="116" height="90" rx="18" fill="url(#amb)"/>
      <rect x="52" y="90" width="9" height="68" rx="4.5" fill="#fff" opacity=".28"/>
      <rect x="141" y="92" width="5" height="60" rx="2.5" fill="#fff" opacity=".12"/>
      ${label(64, 102, 72, 48, 'KARITÉ PUR')}
      <rect x="38" y="56" width="124" height="30" rx="8" fill="url(#gld)"/>
      <rect x="38" y="80" width="124" height="5" fill="#000" opacity=".12"/>
      <rect x="44" y="61" width="112" height="3" rx="1.5" fill="#fff" opacity=".35"/></g>`;

  const bottle = (dx = 0, dy = 0, s = 1) => `<g transform="translate(${dx} ${dy}) scale(${s})">
      <ellipse cx="100" cy="173" rx="46" ry="8" fill="url(#shd)"/>
      <path d="M66 98 Q66 80 86 76 L114 76 Q134 80 134 98 L134 160 Q134 172 122 172 L78 172 Q66 172 66 160 Z" fill="url(#amb)"/>
      <rect x="73" y="92" width="7" height="68" rx="3.5" fill="#fff" opacity=".28"/>
      ${label(76, 108, 48, 44, 'BAOBAB')}
      <rect x="84" y="62" width="32" height="16" rx="3" fill="url(#gld)"/>
      <rect x="89" y="22" width="22" height="42" rx="11" fill="#1d1b1a"/>
      <rect x="93" y="27" width="4" height="30" rx="2" fill="#fff" opacity=".18"/></g>`;

  const soap = (dx = 0, dy = 0, s = 1) => {
    let speck = '';
    const pts = [[62,150],[80,142],[118,156],[136,147],[92,158],[70,118],[104,112],[128,120],[88,124],[76,92],[112,88],[98,80],[124,96]];
    pts.forEach(([x, y], i) => speck += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * .6}" fill="#8a6a4a" opacity=".55"/>`);
    return `<g transform="translate(${dx} ${dy}) scale(${s})">
      <path d="M20 176 Q60 150 120 160 Q170 166 184 178 Q120 192 60 188 Z" fill="#2f6b34"/>
      <path d="M40 176 Q100 160 170 176" stroke="#4c8f4f" stroke-width="2" fill="none"/>
      <ellipse cx="100" cy="174" rx="60" ry="8" fill="url(#shd)"/>
      <rect x="48" y="138" width="104" height="34" rx="9" fill="#3a2a1e"/>
      <rect x="56" y="104" width="92" height="36" rx="9" fill="#46321f" transform="rotate(-3 100 122)"/>
      <rect x="66" y="72" width="74" height="34" rx="9" fill="#3d2b1b" transform="rotate(2 100 90)"/>
      <rect x="52" y="140" width="96" height="4" rx="2" fill="#fff" opacity=".08"/>
      ${speck}</g>`;
  };

  const box = (dx = 0, dy = 0, s = 1) => `<g transform="translate(${dx} ${dy}) scale(${s})">
      <ellipse cx="100" cy="176" rx="80" ry="9" fill="url(#shd)"/>
      <g transform="translate(58 40) scale(.42)">${jarRaw()}</g>
      <g transform="translate(92 22) scale(.45)">${bottleRaw()}</g>
      <rect x="22" y="104" width="156" height="70" rx="6" fill="#c9a678"/>
      <rect x="22" y="104" width="156" height="12" rx="3" fill="#b8925f"/>
      <rect x="132" y="104" width="14" height="70" fill="url(#gld)"/>
      <rect x="34" y="128" width="46" height="30" rx="3" fill="#f6eddc"/>
      <text x="57" y="146" text-anchor="middle" font-family="Playfair Display" font-weight="600" font-size="11" fill="#3a2410" letter-spacing="1">SANU</text></g>`;
  function jarRaw() { return jar().replace(/^<g[^>]*>|<\/g>$/g, ''); }
  function bottleRaw() { return bottle().replace(/^<g[^>]*>|<\/g>$/g, ''); }

  const SHOTS = { jar, bottle, soap, box };
  function packshot(kind, bg = '#efe4d2') {
    return `<svg viewBox="0 0 200 200" width="100%" height="100%" style="display:block;background:${bg}">
      <rect width="200" height="200" fill="url(#glow)"/>${SHOTS[kind]()}</svg>`;
  }
  // Dégradés partagés, injectés une seule fois dans la page (jamais en display:none)
  const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>${AMBER}${GOLD}${SHADOW}
    <radialGradient id="glow" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs></svg>`;
  document.addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('afterbegin', DEFS));

  const PRODUCTS = [
    { id: 'box', name: 'Coffret Sanu Éclat', price: '12 500', old: '15 000', tag: 'Best-seller' },
    { id: 'jar', name: 'Beurre de karité 250 g', price: '5 000' },
    { id: 'bottle', name: 'Huile de baobab 50 ml', price: '6 500' },
    { id: 'soap', name: 'Savon noir artisanal x3', price: '3 000' },
  ];

  const ico = {
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
    bag: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`,
    truck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>`,
    lock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    check: `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  };

  const status = (dark) => `<div class="sb ${dark ? 'dark' : ''}"><span>9:41</span><span class="sbr"><i class="sig"></i><i class="wifi"></i><i class="bat"></i></span></div>`;

  function home() {
    return `${status()}<div class="scroll">
      <div class="hd"><span class="ic">${ico.menu}</span><span class="logo">SANU<small>BEAUTÉ NATURELLE</small></span><span class="ic cart">${ico.bag}</span></div>
      <div class="searchbar">${ico.search}<span>Karité, huiles, savons…</span></div>
      <div class="hero"><div class="ht"><em>Collection fêtes</em><b>Offrez le meilleur<br>du karité malien</b><span class="pill">Découvrir</span></div><div class="hi">${packshot('box', 'transparent')}</div></div>
      <div class="chips"><span class="on">Tout</span><span>Corps</span><span>Cheveux</span><span>Coffrets</span></div>
      <div class="sec">Nos best-sellers <a>Voir tout</a></div>
      <div class="grid">${PRODUCTS.map(p => `<div class="card" data-p="${p.id}"><div class="ci">${packshot(p.id)}${p.tag ? `<span class="tag">${p.tag}</span>` : ''}</div><div class="cn">${p.name}</div><div class="cp">${p.price} FCFA</div></div>`).join('')}</div>
      <div class="trust"><div>${ico.truck}<span>Livraison 24 h<br>à Bamako</span></div><div>${ico.lock}<span>Paiement<br>Orange Money · Moov</span></div></div>
    </div>`;
  }

  function product(added) {
    const p = PRODUCTS[0];
    return `${status()}<div class="scroll">
      <div class="pimg">${packshot('box')}<span class="ic back">${ico.back}</span><span class="ic cart2">${ico.bag}${added ? '<b class="badge">1</b>' : ''}</span></div>
      <div class="pbody"><div class="ptag">Best-seller · Coffret cadeau</div>
      <h1>${p.name}</h1><div class="stars">★★★★★ <span>4,9 · 128 avis</span></div>
      <div class="pprice">${p.price} FCFA <s>${p.old} FCFA</s></div>
      <p>Beurre de karité pur, huile de baobab et savon noir artisanal. Fabriqué à Bamako, emballé à la main.</p>
      <div class="inc"><span>Karité 250 g</span><span>Baobab 50 ml</span><span>Savon noir</span></div>
      <div class="deliv">${ico.truck}<span><b>Livré demain</b> partout à Bamako</span></div></div></div>
      <div class="sticky"><button class="btn ${added ? 'ok' : ''}">${added ? '✓ Ajouté au panier' : 'Ajouter au panier · 12 500 FCFA'}</button></div>`;
  }

  function checkout(sel) {
    const opt = (k, name, sub, color, letter) => `<div class="opt ${sel === k ? 'sel' : ''}"><span class="lg" style="background:${color}">${letter}</span><span class="on2"><b>${name}</b><small>${sub}</small></span><span class="rad"></span></div>`;
    return `${status()}<div class="scroll">
      <div class="hd2"><span class="ic">${ico.back}</span><b>Finaliser la commande</b><span></span></div>
      <div class="line"><div class="mi">${packshot('box')}</div><div><b>Coffret Sanu Éclat</b><small>Quantité : 1</small></div><b>12 500</b></div>
      <div class="box2"><div class="row"><span>Livraison · Bamako, ACI 2000</span><b>1 000</b></div><div class="row tot"><span>Total</span><b>13 500 FCFA</b></div></div>
      <div class="lbl">Moyen de paiement</div>
      ${opt('om', 'Orange Money', 'Paiement immédiat et sécurisé', '#ff7900', 'OM')}
      ${opt('moov', 'Moov Money', 'Paiement immédiat et sécurisé', '#0066b3', 'M')}
      ${opt('cash', 'Payer à la livraison', 'Selon disponibilité', '#8a8f98', '₣')}
      <div class="secure">${ico.lock}<span>Paiement sécurisé · vos données sont protégées</span></div></div>
      <div class="sticky"><button class="btn ${sel ? '' : 'dis'}">Continuer</button></div>`;
  }

  function pay(typed, pressed) {
    const full = '77 45 18 42';
    const v = full.slice(0, typed);
    return `${status()}<div class="scroll">
      <div class="hd2"><span class="ic">${ico.back}</span><b>Paiement</b><span></span></div>
      <div class="omhead"><span class="lg big" style="background:#ff7900">OM</span><div><small>Vous payez avec</small><b>Orange Money</b></div></div>
      <div class="amount"><small>Montant à payer</small><b>13 500 FCFA</b><span>Commande #SB-0142 · Sanu Beauté</span></div>
      <div class="lbl">Numéro Orange Money</div>
      <div class="input ${typed ? 'focus' : ''}"><span class="pref">+223</span><span class="val">${v}${typed < full.length ? '<i class="caret"></i>' : ''}</span></div>
      <div class="hint">Vous recevrez une demande de confirmation sur votre téléphone.</div></div>
      <div class="sticky"><button class="btn ${pressed ? 'press' : ''} ${typed >= full.length ? '' : 'dis'}">Payer 13 500 FCFA</button></div>`;
  }

  function processing(rot) {
    return `${status()}<div class="center"><div class="spin" style="transform:rotate(${rot}deg)"></div><b>Confirmation en cours…</b><small>Validez le paiement sur votre téléphone</small></div>`;
  }

  function success(p) {
    const s = Math.min(1, p * 1.6);
    return `${status()}<div class="center ok">
      <div class="okc" style="transform:scale(${0.4 + 0.6 * easeOutBack(s)})">${ico.check}</div>
      <b class="okt">Paiement reçu</b><div class="oka">13 500 FCFA</div><small>Orange Money · Commande #SB-0142</small>
      <div class="okbox"><div>${ico.truck}<span>Livraison prévue <b>demain</b><br>Bamako, ACI 2000</span></div></div>
      <button class="btn ghost">Suivre ma commande</button></div>`;
  }

  function merchant(highlight) {
    const rows = [
      ['Aminata K.', 'Coffret Sanu Éclat', '13 500', 'Orange Money'],
      ['Moussa T.', 'Huile de baobab x2', '13 000', 'Moov Money'],
      ['Fatoumata D.', 'Beurre de karité', '6 000', 'Orange Money'],
      ['Ibrahim S.', 'Coffret Sanu Éclat', '13 500', 'Orange Money'],
      ['Awa C.', 'Savon noir x3', '4 000', 'Moov Money'],
    ];
    return `${status(true)}<div class="mer">
      <div class="mh"><span class="ml">S</span><div><small>Espace vendeur</small><b>Sanu Beauté</b></div></div>
      <div class="kpi"><small>Encaissé aujourd'hui</small><b>${highlight ? '86 500' : '73 000'} FCFA</b><span>${highlight ? '7' : '6'} commandes payées · 0 annulée</span></div>
      <div class="mlbl">Dernières commandes</div>
      ${rows.map((r, i) => `<div class="mrow ${i === 0 && highlight ? 'new' : ''}" style="${i === 0 && !highlight ? 'display:none' : ''}"><div><b>${r[0]}</b><small>${r[1]} · ${r[3]}</small></div><div class="mr"><b>${r[2]}</b><span class="paid">Payé</span></div></div>`).join('')}
    </div>`;
  }

  function avant(nComments) {
    const cm = ['Prix ?', 'Prix svp 🙏', "C'est combien ?", 'Inbox', 'Prix ??', 'Dispo à Kalaban ?', 'Prix svp'];
    return `${status()}<div class="feed">
      <div class="fh"><span class="av"></span><div><b>Sanu Cosmétiques</b><small>Hier à 22:14 · 🌍</small></div><span class="dots">•••</span></div>
      <div class="ft">Dispo ✅✅ beurre de karité + huile 🔥🔥 prix en inbox 📩 livraison partout Bamako 🚚</div>
      <div class="fimg"><div class="clutter"><i></i><i></i><i></i></div><div class="prod">${packshot('jar', 'transparent')}</div><div class="prod p2">${packshot('bottle', 'transparent')}</div></div>
      <div class="freact"><span>👍❤️ 12</span><span>${7 + nComments} commentaires</span></div>
      <div class="fcom">${cm.slice(0, Math.max(0, nComments)).map((c, i) => `<div class="c"><span class="av s${i % 3}"></span><span class="cb">${c}</span></div>`).join('')}</div>
    </div>`;
  }

  function easeOutBack(x) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

  window.Shop = { packshot, home, product, checkout, pay, processing, success, merchant, avant, easeOutBack };
})();
