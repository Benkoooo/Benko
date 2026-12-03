{
  // === Einstellungen ===
  // Kontakt-Adresse der Agentur
  const EMAIL = 'hallo@rundum-media.ch';
  // Formular-Dienst (z. B. Formspree oder Web3Forms). Leer lassen = Anfrage wird per E-Mail-Programm geöffnet.
  const FORM_ENDPOINT = '';

  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  const form = document.getElementById('form');
  const msg = document.getElementById('msg');
  const year = document.getElementById('year');
  const scene = document.getElementById('scene');

  if (year) year.textContent = String(new Date().getFullYear());

  // Vorher-Nachher-Regler
  const ba = document.getElementById('ba');
  const baRange = document.getElementById('ba-range');
  if (ba && baRange) {
    const setPos = () => ba.style.setProperty('--pos', baRange.value + '%');
    baRange.addEventListener('input', setPos);
    setPos();
  }

  // Mobiles Menü
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

  // Drohne anhalten, wenn reduzierte Bewegung gewünscht ist
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (scene && still && scene.pauseAnimations) {
    scene.pauseAnimations();
    scene.setCurrentTime(5);
  }

  const show = (html) => { msg.innerHTML = html; msg.classList.add('show'); };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (!d.name || !d.email || !d.nachricht || !document.getElementById('f-ok').checked) {
        show('Bitte füllen Sie Name, E-Mail und Nachricht aus und bestätigen Sie die Datenschutzerklärung.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
        show('Bitte prüfen Sie Ihre E-Mail-Adresse.');
        return;
      }

      if (FORM_ENDPOINT) {
        const btn = form.querySelector('button');
        btn.disabled = true;
        try {
          const r = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(d)
          });
          if (!r.ok) throw new Error(String(r.status));
          form.reset();
          show('Danke, Ihre Anfrage ist bei uns angekommen. Wir melden uns innert 24 Stunden an Werktagen.');
        } catch (err) {
          show('Das Senden hat leider nicht geklappt. Schreiben Sie uns bitte direkt an <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.');
        } finally {
          btn.disabled = false;
        }
        return;
      }

      // Ohne Formular-Dienst: E-Mail-Programm mit vorausgefüllter Nachricht öffnen
      const body = [
        'Name: ' + d.name,
        'Firma: ' + (d.firma || '-'),
        'E-Mail: ' + d.email,
        'Telefon: ' + (d.telefon || '-'),
        'Interesse an: ' + d.leistung,
        '',
        d.nachricht
      ].join('\n');
      const href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Anfrage: ' + d.leistung) + '&body=' + encodeURIComponent(body);
      show('Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Falls nicht, <a href="' + esc(href) + '">klicken Sie hier</a> oder schreiben Sie direkt an ' + EMAIL + '.');
      window.location.href = href;
    });
  }
}
