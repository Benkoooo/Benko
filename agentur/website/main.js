{
  // === Einstellungen ===
  // Kontakt-Adresse der Agentur
  const EMAIL = 'hallo@rundum-media.ch';
  // Formular-Dienst (z. B. Formspree oder Web3Forms). Leer lassen = Anfrage wird per E-Mail-Programm geöffnet.
  const FORM_ENDPOINT = '';
  // WhatsApp-Nummer im internationalen Format ohne + und Leerzeichen, z. B. '41791234567'. Leer = kein WhatsApp-Knopf.
  const WHATSAPP = '41799006700';
  // Link zur Terminbuchung (z. B. Calendly oder Cal.com). Leer = kein Buchungsknopf.
  const BOOKING_URL = '';

  const EN = document.documentElement.lang.startsWith('en');
  const L = EN ? {
    waText: 'Hello Rundum Media, I have a question about ',
    missing: 'Please fill in your name, email and message and confirm the privacy policy.',
    badMail: 'Please check your email address.',
    ok: 'Thank you, we have received your request. We will get back to you within 24 hours on working days.',
    fail: 'Sending did not work, unfortunately. Please write to us directly at ',
    subject: 'Enquiry: ',
    fields: ['Name', 'Company', 'Email', 'Phone', 'Interested in'],
    mailOpen: 'Your email program opens with the finished message. If not, <a href="{href}">click here</a> or write directly to '
  } : {
    waText: 'Grüezi Rundum Media, ich habe eine Frage zu ',
    missing: 'Bitte füllen Sie Name, E-Mail und Nachricht aus und bestätigen Sie die Datenschutzerklärung.',
    badMail: 'Bitte prüfen Sie Ihre E-Mail-Adresse.',
    ok: 'Danke, Ihre Anfrage ist bei uns angekommen. Wir melden uns innert 24 Stunden an Werktagen.',
    fail: 'Das Senden hat leider nicht geklappt. Schreiben Sie uns bitte direkt an ',
    subject: 'Anfrage: ',
    fields: ['Name', 'Firma', 'E-Mail', 'Telefon', 'Interesse an'],
    mailOpen: 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Falls nicht, <a href="{href}">klicken Sie hier</a> oder schreiben Sie direkt an '
  };

  if (WHATSAPP) {
    const href = 'https://wa.me/' + WHATSAPP.replace(/\D/g, '') + '?text=' + encodeURIComponent(L.waText);
    document.querySelectorAll('.js-wa').forEach(a => { a.href = href; a.hidden = false; });
    document.querySelectorAll('.js-wa-row').forEach(r => { r.hidden = false; });
  }
  if (BOOKING_URL) {
    document.querySelectorAll('.js-book').forEach(a => { a.href = BOOKING_URL; a.hidden = false; });
  }

  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  const form = document.getElementById('form');
  const msg = document.getElementById('msg');
  const year = document.getElementById('year');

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


  const show = (html) => { msg.innerHTML = html; msg.classList.add('show'); };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (!d.name || !d.email || !d.nachricht || !document.getElementById('f-ok').checked) {
        show(L.missing);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
        show(L.badMail);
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
          show(L.ok);
        } catch (err) {
          show(L.fail + '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.');
        } finally {
          btn.disabled = false;
        }
        return;
      }

      // Ohne Formular-Dienst: E-Mail-Programm mit vorausgefüllter Nachricht öffnen
      const body = [
        L.fields[0] + ': ' + d.name,
        L.fields[1] + ': ' + (d.firma || '-'),
        L.fields[2] + ': ' + d.email,
        L.fields[3] + ': ' + (d.telefon || '-'),
        L.fields[4] + ': ' + d.leistung,
        '',
        d.nachricht
      ].join('\n');
      const href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(L.subject + d.leistung) + '&body=' + encodeURIComponent(body);
      show(L.mailOpen.replace('{href}', esc(href)) + EMAIL + '.');
      window.location.href = href;
    });
  }
}
