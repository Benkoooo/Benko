{
  // Preisrechner: Einführungspreise aus dem Abschnitt «Preise». Bei Preisänderungen hier UND in der Preistabelle anpassen.
  // m: true = monatlicher Preis
  const box = document.getElementById('calc');
  const en = document.documentElement.lang.startsWith('en');

  const T = en ? {
    title: 'Price calculator',
    sub: 'Put together your package and see the introductory price right away.',
    none: 'None',
    once: 'One-off from',
    month: 'Monthly from',
    perMonth: ' / month',
    empty: 'Choose at least one service.',
    note: 'Introductory prices, not binding. You get the exact quote after the free first call.',
    cta: 'Request this selection',
    from: 'from',
    msgHead: 'My selection from the price calculator:',
    msgTotal: (o, m) => 'Total: one-off from CHF ' + o + (m ? ', monthly from CHF ' + m : '')
  } : {
    title: 'Preisrechner',
    sub: 'Stellen Sie Ihr Paket zusammen und sehen Sie sofort den Einführungspreis.',
    none: 'Keine',
    once: 'Einmalig ab',
    month: 'Monatlich ab',
    perMonth: ' / Mt.',
    empty: 'Wählen Sie mindestens eine Leistung.',
    note: 'Einführungspreise, unverbindlich. Die genaue Offerte erhalten Sie nach dem kostenlosen Erstgespräch.',
    cta: 'Diese Auswahl anfragen',
    from: 'ab',
    msgHead: 'Meine Auswahl aus dem Preisrechner:',
    msgTotal: (o, m) => 'Total: einmalig ab CHF ' + o + (m ? ', monatlich ab CHF ' + m : '')
  };

  const GROUPS = en ? [
    { t: 'Website', radio: true, items: [['One-pager', 1190], ['Business website', 2890]] },
    { t: 'Google & SEO', items: [['Google Business Profile', 290], ['SEO starter package', 790]] },
    { t: 'Ongoing care', items: [['Hosting & maintenance', 49, true], ['SEO care', 350, true]] },
    { t: 'Social media', radio: true, items: [['Video package S', 690, true], ['Video package M', 1190, true], ['Full management', 1590, true]] },
    { t: 'Real estate', items: [['Drone photos', 290], ['360° tour', 290], ['Property package', 790]] },
    { t: 'Hotels, construction & AI', items: [['Hotel image film', 2290], ['360° tour hotel', 790], ['Drone video location', 590], ['AI visualisation', 590], ['Reference video', 990]] }
  ] : [
    { t: 'Website', radio: true, items: [['One-Pager', 1190], ['Business-Website', 2890]] },
    { t: 'Google & SEO', items: [['Google-Unternehmensprofil', 290], ['SEO-Startpaket', 790]] },
    { t: 'Laufende Betreuung', items: [['Hosting & Wartung', 49, true], ['SEO-Betreuung', 350, true]] },
    { t: 'Social Media', radio: true, items: [['Video-Paket S', 690, true], ['Video-Paket M', 1190, true], ['Komplettbetreuung', 1590, true]] },
    { t: 'Immobilien', items: [['Drohnenfotos', 290], ['360°-Rundgang', 290], ['Objekt-Komplettpaket', 790]] },
    { t: 'Hotels, Bau & KI', items: [['Hotel-Imagefilm', 2290], ['360°-Rundgang Hotel', 790], ['Drohnenvideo Lage', 590], ['KI-Visualisierung', 590], ['Referenzvideo', 990]] }
  ];

  const chf = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  if (box) {
    const opts = el('div', 'calc-opts');
    const inputs = [];
    GROUPS.forEach((g, gi) => {
      const fs = el('fieldset', 'calc-g');
      fs.appendChild(el('legend', null, g.t));
      const list = g.radio ? [[T.none, 0]].concat(g.items) : g.items;
      list.forEach(([name, price, monthly], i) => {
        const lab = el('label', 'opt');
        const inp = document.createElement('input');
        inp.type = g.radio ? 'radio' : 'checkbox';
        inp.name = 'calc-' + gi;
        if (g.radio && i === 0) inp.checked = true;
        inp._d = price ? { name, price, monthly: !!monthly } : null;
        const span = el('span', null, name);
        if (price) span.appendChild(el('small', null, chf(price) + (monthly ? T.perMonth : '')));
        lab.append(inp, span);
        fs.appendChild(lab);
        inputs.push(inp);
      });
      opts.appendChild(fs);
    });

    const head = el('div', 'calc-head');
    head.append(el('h3', null, T.title), el('p', 'calc-sub', T.sub));
    opts.prepend(head);
    const res = el('div', 'calc-res');
    const out = el('div', 'calc-out');
    out.setAttribute('role', 'status');
    out.setAttribute('aria-live', 'polite');
    res.appendChild(out);
    const btn = el('button', 'btn btn-red', T.cta);
    btn.type = 'button';
    res.appendChild(btn);
    res.appendChild(el('p', 'calc-note', T.note));

    const picked = () => inputs.filter(i => i.checked && i._d).map(i => i._d);
    const update = () => {
      const p = picked();
      const once = p.filter(x => !x.monthly).reduce((a, x) => a + x.price, 0);
      const month = p.filter(x => x.monthly).reduce((a, x) => a + x.price, 0);
      out.textContent = '';
      if (!p.length) { out.appendChild(el('p', 'calc-empty', T.empty)); btn.disabled = true; return; }
      btn.disabled = false;
      const row = (label, val) => { const d = el('div', 'calc-row'); d.append(el('span', null, label), el('b', null, 'CHF ' + val)); out.appendChild(d); };
      if (once) row(T.once, chf(once));
      if (month) row(T.month, chf(month) + T.perMonth);
    };
    inputs.forEach(i => i.addEventListener('change', update));

    btn.addEventListener('click', () => {
      const p = picked();
      const once = p.filter(x => !x.monthly).reduce((a, x) => a + x.price, 0);
      const month = p.filter(x => x.monthly).reduce((a, x) => a + x.price, 0);
      const lines = [T.msgHead].concat(p.map(x => '- ' + x.name + ' (' + T.from + ' CHF ' + chf(x.price) + (x.monthly ? T.perMonth : '') + ')'), T.msgTotal(chf(once), month ? chf(month) : ''));
      const block = lines.join('\n');
      const msg = document.getElementById('f-msg');
      const svc = document.getElementById('f-svc');
      if (svc) svc.value = 'Preisrechner';
      if (msg) {
        const rest = msg.value.startsWith(T.msgHead) ? msg.value.split('\n\n').slice(1).join('\n\n') : msg.value;
        msg.value = block + '\n\n' + rest;
      }
      const k = document.getElementById('kontakt');
      if (k) k.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      const name = document.getElementById('f-name');
      if (name) setTimeout(() => name.focus({ preventScroll: true }), 400);
    });

    box.append(opts, res);
    box.hidden = false;
    update();
  }
}
