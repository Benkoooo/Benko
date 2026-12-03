{
  // Interaktiver 360°-Rundgang: zwei Panoramabilder (equirektangulär 2:1) auf einer Kugel (three.js r128)
  // Pfade relativ zu dieser Datei, damit es auch auf /en/ funktioniert
  const BASE = document.currentScript ? document.currentScript.src : location.href;
  const url = p => new URL(p, BASE).href;
  const box = document.getElementById('pano');
  const fb = document.getElementById('pano-fallback');
  const hint = document.getElementById('pano-hint');
  const info = document.getElementById('pano-info');
  const autoBtn = document.getElementById('pano-auto');
  const fullBtn = document.getElementById('pano-full');
  const roomBtns = [...document.querySelectorAll('[data-room]')];
  const EN = document.documentElement.lang.startsWith('en');
  const tr = (de, en) => (EN ? en : de);
  const MSG = {
    noGl: tr('Ihr Browser kann den 360°-Rundgang leider nicht anzeigen.', 'Your browser cannot display the 360° tour, unfortunately.'),
    file: tr('Der Rundgang braucht einen Webserver und funktioniert nicht direkt aus dem Ordner (siehe README).', 'The tour needs a web server and does not work when opened straight from the folder (see README).'),
    fail: tr('Das Panorama konnte nicht geladen werden. Bitte laden Sie die Seite neu.', 'The panorama could not be loaded. Please reload the page.'),
    noLib: tr('Der 360°-Rundgang konnte nicht geladen werden. Bitte laden Sie die Seite neu.', 'The 360° tour could not be loaded. Please reload the page.')
  };

  // Räume. Hotspots als Bildposition: u = links→rechts (0–1), v = oben→unten (0–1).
  // Eigene Panoramen: Datei ersetzen und u/v der Punkte anpassen.
  const ROOMS = {
    wohnen: {
      name: tr('Wohnzimmer', 'Living room'), src: 'img/pano-wohnen.webp', start: [.607, .5],
      spots: [
        { u: .607, v: .47, t: tr('Seeblick', 'Lake view'), d: tr('Raumhohe Fenster mit Blick über den Zürichsee bis in die Alpen.', 'Floor-to-ceiling windows overlooking Lake Zurich all the way to the Alps.') },
        { u: .286, v: .56, t: tr('Offene Küche', 'Open kitchen'), d: tr('Kochinsel mit Natursteinabdeckung, Platz für drei Hocker und eingebaute Geräte.', 'Kitchen island with a natural stone top, room for three stools and built-in appliances.') },
        { u: .87, v: .6, t: tr('Essbereich', 'Dining area'), d: tr('Esstisch für sechs Personen direkt an der Fensterfront.', 'Table for six right by the window front.') },
        { u: .2, v: .8, t: tr('Eichenparkett', 'Oak parquet'), d: tr('Fischgrat-Parkett in Eiche, in allen Wohnräumen.', 'Herringbone oak parquet in all living spaces.') },
        { u: .068, v: .49, t: tr('Zum Schlafzimmer', 'To the bedroom'), go: 'schlafen' }
      ]
    },
    schlafen: {
      name: tr('Schlafzimmer', 'Bedroom'), src: 'img/pano-schlafen.webp', start: [.5, .52],
      spots: [
        { u: .236, v: .46, t: tr('Aussicht', 'View'), d: tr('Grosses Fenster mit Blick auf See und Altstadt.', 'Large window overlooking the lake and the old town.') },
        { u: .52, v: .62, t: tr('Ruhige Schlafzone', 'Quiet sleeping area'), d: tr('Hell, ruhig und mit Platz für ein grosses Doppelbett.', 'Bright, quiet and with room for a large double bed.') },
        { u: .75, v: .5, t: tr('Einbauschrank', 'Built-in wardrobe'), d: tr('Raumhoher Einbauschrank über die ganze Wand.', 'Floor-to-ceiling wardrobe across the whole wall.') },
        { u: .953, v: .5, t: tr('Zum Wohnzimmer', 'To the living room'), go: 'wohnen' }
      ]
    }
  };

  const toYaw = u => u * Math.PI * 2 + Math.PI / 2;
  const toPitch = v => Math.PI / 2 - v * Math.PI;
  const PITCH = .78;
  const clampP = p => Math.max(-PITCH, Math.min(PITCH, p));

  const start = () => {
    const T = window.THREE;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch (e) {
      fb.textContent = MSG.noGl;
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.domElement.style.transition = 'opacity .35s';
    box.prepend(renderer.domElement);

    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(75, 1, 1, 1100);
    const geo = new T.SphereGeometry(500, 64, 40);
    geo.scale(-1, 1, 1);
    const mat = new T.MeshBasicMaterial();
    scene.add(new T.Mesh(geo, mat));

    // --- Texturen laden ---
    const loader = new T.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const load = key => {
      const r = ROOMS[key];
      if (!r.tex) r.tex = new Promise((res, rej) => loader.load(url(r.src), t => {
        t.encoding = T.sRGBEncoding;
        t.anisotropy = maxAniso;
        res(t);
      }, undefined, rej));
      return r.tex;
    };

    // --- Steuerung ---
    let yaw = 0, pitch = 0, fov = 75, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let room = null, els = [], busy = false;
    const setAuto = v => { auto = v; autoBtn.setAttribute('aria-pressed', String(v)); };
    const stopAuto = () => setAuto(false);
    setAuto(auto);
    autoBtn.addEventListener('click', () => setAuto(!auto));
    fullBtn.addEventListener('click', () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
      } catch (e) { /* Vollbild nicht erlaubt */ }
    });

    const showInfo = s => {
      info.innerHTML = '<b></b><span></span>';
      info.querySelector('b').textContent = s.t;
      info.querySelector('span').textContent = s.d;
      info.classList.add('show');
    };

    const buildSpots = key => {
      els.forEach(e => e.remove());
      els = ROOMS[key].spots.map(s => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = s.go ? 'hs go' : 'hs';
        b.innerHTML = '<i></i><span></span>';
        b.querySelector('span').textContent = s.t;
        b.setAttribute('aria-label', s.t);
        b.addEventListener('click', e => {
          e.stopPropagation();
          stopAuto();
          if (s.go) go(s.go); else showInfo(s);
        });
        const y = toYaw(s.u), p = toPitch(s.v);
        b._v = new T.Vector3(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)).multiplyScalar(400);
        box.appendChild(b);
        return b;
      });
    };

    const go = async (key, first) => {
      if (busy || key === room) return;
      busy = true;
      info.classList.remove('show');
      const cv = renderer.domElement;
      try {
        if (!first) { cv.style.opacity = '0'; els.forEach(e => (e.style.display = 'none')); }
        const [tex] = await Promise.all([load(key), new Promise(r => setTimeout(r, first ? 0 : 350))]);
        mat.map = tex; mat.needsUpdate = true;
        room = key;
        yaw = toYaw(ROOMS[key].start[0]); pitch = toPitch(ROOMS[key].start[1]); fov = 75;
        buildSpots(key);
        roomBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.room === key)));
        if (fb.isConnected) fb.remove();
        cv.style.opacity = '1';
        // Nächsten Raum im Hintergrund vorladen
        Object.keys(ROOMS).forEach(k => load(k).catch(() => {}));
      } catch (e) {
        cv.remove();
        fb.textContent = location.protocol === 'file:' ? MSG.file : MSG.fail;
        if (!fb.isConnected) box.appendChild(fb);
      }
      busy = false;
    };
    roomBtns.forEach(b => b.addEventListener('click', () => { stopAuto(); go(b.dataset.room); }));

    const pts = new Map();
    let pinch = 0;
    const hideHint = () => hint.classList.add('off');
    box.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      box.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      box.classList.add('drag'); stopAuto(); hideHint(); info.classList.remove('show');
    });
    box.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        p.x = e.clientX; p.y = e.clientY;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) fov = Math.min(85, Math.max(40, fov - (d - pinch) * .08));
        pinch = d; return;
      }
      const k = .0042 * fov / 75;
      yaw -= (e.clientX - p.x) * k;
      pitch = clampP(pitch + (e.clientY - p.y) * k);
      p.x = e.clientX; p.y = e.clientY;
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) box.classList.remove('drag'); };
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    box.addEventListener('wheel', e => { e.preventDefault(); fov = Math.min(85, Math.max(40, fov + e.deltaY * .03)); hideHint(); }, { passive: false });
    box.addEventListener('keydown', e => {
      const m = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key];
      if (!m) return;
      e.preventDefault(); stopAuto(); hideHint();
      yaw += m[0]; pitch = clampP(pitch + m[1]);
    });

    // --- Rendern ---
    const resize = () => {
      const w = box.clientWidth, h = box.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
    };
    const ro = new ResizeObserver(resize); ro.observe(box); resize();

    let visible = true;
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(box);

    const dir = new T.Vector3(), tmp = new T.Vector3();
    const loop = () => {
      requestAnimationFrame(loop);
      if (!visible || !room) return;
      if (auto) yaw += .0012;
      cam.fov = fov; cam.updateProjectionMatrix();
      dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
      cam.lookAt(dir);
      renderer.render(scene, cam);
      if (busy) return;
      const w = box.clientWidth, h = box.clientHeight;
      els.forEach(el => {
        tmp.copy(el._v).project(cam);
        const on = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
        el.style.display = on ? '' : 'none';
        if (on) el.style.left = ((tmp.x + 1) / 2 * w) + 'px', el.style.top = ((1 - tmp.y) / 2 * h) + 'px';
      });
    };
    loop();
    go('wohnen', true);
  };

  // three.js (600 KB) erst laden, wenn der Rundgang in die Nähe des Bildschirms kommt
  const boot = () => {
    if (window.THREE) return start();
    const s = document.createElement('script');
    s.src = url('vendor/three.min.js');
    s.onload = start;
    s.onerror = () => { fb.textContent = MSG.noLib; };
    document.head.appendChild(s);
  };
  if (box) {
    if ('IntersectionObserver' in window) {
      const o = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { o.disconnect(); boot(); }
      }, { rootMargin: '600px 0px' });
      o.observe(box);
    } else boot();
  }
}
