# Rundum Media – Website

Statische Website (HTML/CSS/JS), keine Installation nötig.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Leistungen, Branchen, Preise, Ablauf, FAQ, Kontakt |
| `impressum.html` | Impressum (rot markierte Stellen ausfüllen) |
| `datenschutz.html` | Datenschutzerklärung nach Schweizer DSG (rot markierte Stellen ausfüllen) |
| `style.css` | Design (Farben oben in `:root`) |
| `main.js` | Menü, Kontaktformular, Vorher-Nachher-Regler |
| `demo360.js` | Interaktive 3D-Beispielwohnung (360°-Demo) |
| `vendor/three.min.js` | 3D-Bibliothek three.js r128 (MIT-Lizenz, siehe `vendor/three-LICENSE.txt`), lokal eingebunden |
| `favicon.svg` | Browser-Icon |

## Vor dem Veröffentlichen anpassen

1. **E-Mail-Adresse:** `hallo@rundum-media.ch` in `index.html`, `main.js`, `impressum.html` und `datenschutz.html` ersetzen, falls du eine andere nutzt.
2. **Impressum & Datenschutz:** alle rot markierten Stellen (`class="todo"`) ausfüllen.
3. **Preise** in `index.html` im Abschnitt `id="preise"` prüfen.
4. **Kontaktformular:** Gratis-Konto bei [Formspree](https://formspree.io) oder [Web3Forms](https://web3forms.com) erstellen und die Adresse in `main.js` bei `FORM_ENDPOINT` eintragen. Ohne Eintrag öffnet das Formular das E-Mail-Programm des Besuchers.
5. **Referenzen:** Sobald du echte Projekte hast, einen Abschnitt mit Bildern/Videos ergänzen (nur echte Arbeiten und echte Kundenstimmen verwenden).

## Eigene Fotos einsetzen

Lege einen Ordner `img/` neben `index.html` an und speichere deine Fotos mit diesen Namen. Sie ersetzen die Illustrationen automatisch, sobald die Datei existiert:

| Datei | Wo | Format |
|---|---|---|
| `img/reel-1.jpg` | Handy-Reel, 1. Bild (Wohnung) | Hochformat 9:16, z. B. 1080×1920 |
| `img/reel-2.jpg` | Handy-Reel, 2. Bild (Zürich von oben) | Hochformat 9:16 |
| `img/reel-3.jpg` | Handy-Reel, 3. Bild (Betrieb/Handwerk) | Hochformat 9:16 |
| `img/vorher.jpg` | Vorher-Nachher-Regler, links (Drohnenfoto) | Querformat 4:3, z. B. 1600×1200 |
| `img/nachher.jpg` | Vorher-Nachher-Regler, rechts (KI-Visualisierung) | gleicher Ausschnitt wie vorher.jpg |

Tipp: Bilder vorher auf unter 300 KB komprimieren (z. B. mit squoosh.app). KI-generierte Bilder als Symbolbild kennzeichnen, solange es keine echten Kundenprojekte sind.

## Online stellen (Schweizer Hosting empfohlen)

- **Infomaniak** oder **Hostpoint**: Domain `rundum-media.ch` + Webhosting buchen, alle Dateien per FTP/Dateimanager hochladen.
- **Gratis-Alternative:** Netlify oder Cloudflare Pages – Ordner hochladen, eigene Domain verbinden.

## Lokal ansehen

`index.html` im Browser öffnen (Doppelklick).
