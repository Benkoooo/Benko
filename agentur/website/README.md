# Rundum Media – Website

Statische Website (HTML/CSS/JS), keine Installation nötig.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Leistungen, Branchen, Preise, Ablauf, FAQ, Kontakt |
| `impressum.html` | Impressum (rot markierte Stellen ausfüllen) |
| `datenschutz.html` | Datenschutzerklärung nach Schweizer DSG (rot markierte Stellen ausfüllen) |
| `style.css` | Design (Farben oben in `:root`) |
| `main.js` | Menü, Kontaktformular, Animation |
| `favicon.svg` | Browser-Icon |

## Vor dem Veröffentlichen anpassen

1. **E-Mail-Adresse:** `hallo@rundum-media.ch` in `index.html`, `main.js`, `impressum.html` und `datenschutz.html` ersetzen, falls du eine andere nutzt.
2. **Impressum & Datenschutz:** alle rot markierten Stellen (`class="todo"`) ausfüllen.
3. **Preise** in `index.html` im Abschnitt `id="preise"` prüfen.
4. **Kontaktformular:** Gratis-Konto bei [Formspree](https://formspree.io) oder [Web3Forms](https://web3forms.com) erstellen und die Adresse in `main.js` bei `FORM_ENDPOINT` eintragen. Ohne Eintrag öffnet das Formular das E-Mail-Programm des Besuchers.
5. **Referenzen:** Sobald du echte Projekte hast, einen Abschnitt mit Bildern/Videos ergänzen (nur echte Arbeiten und echte Kundenstimmen verwenden).

## Online stellen (Schweizer Hosting empfohlen)

- **Infomaniak** oder **Hostpoint**: Domain `rundum-media.ch` + Webhosting buchen, alle Dateien per FTP/Dateimanager hochladen.
- **Gratis-Alternative:** Netlify oder Cloudflare Pages – Ordner hochladen, eigene Domain verbinden.

## Lokal ansehen

`index.html` im Browser öffnen (Doppelklick).
