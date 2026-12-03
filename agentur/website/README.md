# Rundum Media – Website

Statische Website (HTML/CSS/JS), keine Installation nötig.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite Deutsch: Leistungen, 360°-Demo, Branchen, Preise, Ablauf, FAQ, Kontakt |
| `en/index.html` | Startseite Englisch (gleicher Aufbau) |
| `impressum.html` | Impressum (rot markierte Stellen ausfüllen) |
| `datenschutz.html` | Datenschutzerklärung nach Schweizer DSG (rot markierte Stellen ausfüllen) |
| `style.css` | Design (Farben oben: `:root` = Nacht, `[data-theme=light]` = Tag) |
| `main.js` | Einstellungen (Formular, WhatsApp, Terminbuchung), Menü, Kontaktformular, Vorher-Nachher-Regler |
| `theme.js` | Tag-/Nacht-Modus (Standard: Tag. Knopf in der Navigation, Wahl wird im Browser gespeichert) |
| `demo360.js` | 360°-Rundgang (zwei Räume, Hotspots). Lädt three.js erst, wenn man zum Rundgang scrollt |
| `img/` | Alle Bilder im WebP-Format (aktuell KI-generierte Symbolbilder von Higgsfield), `og.jpg`/`og-en.jpg` = Vorschaubild beim Teilen |
| `fonts/` | Schrift Archivo, lokal eingebunden (keine Verbindung zu Google, Lizenz: `fonts/OFL-LICENSE.txt`) |
| `vendor/three.min.js` | 3D-Bibliothek three.js r128 (MIT-Lizenz, siehe `vendor/three-LICENSE.txt`) |
| `robots.txt`, `sitemap.xml` | Für Google |
| `favicon.svg` | Browser-Icon |

## Vor dem Veröffentlichen anpassen

1. **Impressum & Datenschutz:** alle rot markierten Stellen (`class="todo"`) ausfüllen.
2. **Kontaktformular:** Gratis-Konto bei [Formspree](https://formspree.io) oder [Web3Forms](https://web3forms.com) erstellen und die Adresse in `main.js` bei `FORM_ENDPOINT` eintragen. Ohne Eintrag öffnet das Formular das E-Mail-Programm des Besuchers.
3. **WhatsApp:** in `main.js` bei `WHATSAPP` deine Nummer eintragen, international ohne + und Leerzeichen (z. B. `'41791234567'`). Dann erscheinen der grüne WhatsApp-Knopf unten rechts und ein WhatsApp-Eintrag im Kontaktbereich. Leer = unsichtbar.
4. **Termin buchen:** Gratis-Konto bei [Calendly](https://calendly.com) oder [Cal.com](https://cal.com) erstellen (30-Minuten-Termin „Erstgespräch“) und den Link in `main.js` bei `BOOKING_URL` eintragen. Dann erscheint im Kontaktbereich der Knopf „Erstgespräch direkt buchen“.
5. **Domain:** Die Seite geht von `https://rundum-media.ch` aus (Google-Angaben, Vorschaubild, `sitemap.xml`, `robots.txt`). Bei einer anderen Domain in diesen Dateien `rundum-media.ch` ersetzen: `index.html`, `en/index.html`, `sitemap.xml`, `robots.txt`.
6. **E-Mail-Adresse:** `hallo@rundum-media.ch` in `index.html`, `en/index.html`, `main.js`, `impressum.html` und `datenschutz.html` ersetzen, falls du eine andere nutzt.
7. **Referenzen:** Sobald du echte Projekte hast, einen Abschnitt mit Bildern/Videos ergänzen (nur echte Arbeiten und echte Kundenstimmen verwenden).

## Preise ändern

Preise stehen an **zwei Stellen** und müssen gleich bleiben:
1. `index.html`, Abschnitt `id="preise"` (Deutsch)
2. `en/index.html`, Abschnitt `id="preise"` (Englisch)

## Texte ändern

Deutsch steht in `index.html`, Englisch in `en/index.html`. Wenn du einen Text änderst, passe ihn in beiden Dateien an. Texte im 360°-Rundgang und in den Formular-Meldungen stehen zweisprachig in `demo360.js` und `main.js`.

## Eigene Fotos einsetzen

Alle Bilder liegen im Ordner `img/` als **WebP** (kleiner und schneller als JPG). Aktuell sind es KI-generierte Symbolbilder (auf der Seite so gekennzeichnet). Eigene Fotos wandelst du auf [squoosh.app](https://squoosh.app) in WebP um (Qualität ca. 80) und speicherst sie mit dem gleichen Dateinamen:

| Datei | Wo | Format |
|---|---|---|
| `img/hero.webp` | Grosses Bild oben im Nachtmodus (Gebäude rechts, links Platz für Text) | Breitformat 21:9, z. B. 2240×960 |
| `img/hero-tag.webp` | Gleiches Bild im Tagmodus | gleicher Ausschnitt wie hero.webp |
| `img/reel-1.webp`, `reel-2.webp`, `reel-3.webp` | Handy-Reel (Wohnung, Zürich von oben, Handwerk) | Hochformat 9:16, z. B. 540×960 |
| `img/vorher.webp`, `img/nachher.webp` | Vorher-Nachher-Regler (Drohnenfoto / KI-Visualisierung) | Querformat 4:3, gleicher Ausschnitt, z. B. 960×720 |
| `img/brot.webp` | Website-Beispiel „Bäckerei Muster“, grosses Bild | 4:3 |
| `img/zopf.webp`, `nusstorte.webp`, `laden.webp` | Website-Beispiel, drei kleine Bilder | 4:3, z. B. 480×360 |
| `img/branche-immobilien.webp`, `branche-hotel.webp`, `branche-kmu.webp`, `branche-bau.webp` | Abschnitt „Für wen wir arbeiten“ | 4:3, z. B. 800×600 |
| `img/pano-wohnen.webp`, `img/pano-schlafen.webp` | 360°-Rundgang | 360°-Panorama 2:1 (equirektangulär), z. B. 4096×2048, direkt aus der 360°-Kamera |
| `img/og.jpg`, `img/og-en.jpg` | Vorschaubild, wenn jemand den Link teilt (WhatsApp, LinkedIn …) | 1200×630, **JPG** |

**Eigener 360°-Rundgang:** Exportiere das Panorama aus der App deiner 360°-Kamera (2:1), wandle es in WebP um und ersetze die Datei. Die Punkte im Rundgang stellst du in `demo360.js` oben bei `ROOMS` ein: `u` ist die Position von links nach rechts im Bild (0 bis 1), `v` von oben nach unten (0 bis 1). Beispiel: ein Fenster in der Bildmitte hat `u: .5, v: .5`.

Tipp: Bilder unter 300 KB halten. KI-generierte Bilder als Symbolbild kennzeichnen, solange es keine echten Kundenprojekte sind.

## Online (eigener Infomaniak-VPS)

Die Seite läuft auf dem eigenen VPS (nginx, neben fleetos):

- Dateien: `/var/www/rundum-media`
- nginx: `/etc/nginx/sites-available/rundum-media` (HTTPS per Let's Encrypt/certbot, erneuert sich automatisch)
- DNS bei Infomaniak: A/AAAA für `rundum-media.ch` und `www` zeigen auf den VPS

**Änderungen hochladen** (Windows PowerShell, im Ordner mit dem neuen Paket):

```powershell
scp -i C:\keys\server-key rundum-media-website.tar.gz ubuntu@179.237.69.156:~
```

Dann auf dem Server:

```bash
sudo tar xzf ~/rundum-media-website.tar.gz -C /var/www/rundum-media && rm ~/rundum-media-website.tar.gz
```

Noch offen: Domain in der [Google Search Console](https://search.google.com/search-console) bestätigen und `https://rundum-media.ch/sitemap.xml` einreichen.

## Lokal ansehen

Der 360°-Rundgang lädt Bilder per WebGL und funktioniert deshalb **nicht per Doppelklick** (`file://`), sondern nur über einen Webserver. Lokal z. B. im Ordner `website` ausführen:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen. Online (Hosting) funktioniert alles automatisch.
