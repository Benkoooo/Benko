{
  // Interaktiver 3D-Rundgang: eine gezeichnete Beispielwohnung (three.js r128)
  const box = document.getElementById('pano');
  const fb = document.getElementById('pano-fallback');
  const hint = document.getElementById('pano-hint');
  const info = document.getElementById('pano-info');
  const autoBtn = document.getElementById('pano-auto');
  const fullBtn = document.getElementById('pano-full');

  const start = () => {
    const T = window.THREE;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch (e) {
      fb.textContent = 'Ihr Browser kann den 3D-Rundgang leider nicht anzeigen.';
      return;
    }
    fb.remove();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    box.prepend(renderer.domElement);

    const scene = new T.Scene();
    scene.background = new T.Color('#cfdbe3');
    const cam = new T.PerspectiveCamera(74, 1, 0.05, 80);
    cam.position.set(0.2, 1.55, 0.9);

    // --- Texturen aus Canvas ---
    const tex = (w, h, draw, rep) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      draw(c.getContext('2d'), w, h);
      const t = new T.CanvasTexture(c);
      t.encoding = T.sRGBEncoding;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
      return t;
    };
    let seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

    const parquet = tex(1024, 1024, (g, w, h) => {
      const pw = 128;
      for (let x = 0; x < w; x += pw) {
        let y = -Math.floor(rnd() * 400);
        while (y < h) {
          const len = 380 + rnd() * 300;
          const l = 52 + rnd() * 10;
          g.fillStyle = `hsl(${30 + rnd() * 6},${42 + rnd() * 10}%,${l}%)`;
          g.fillRect(x, y, pw, len);
          g.strokeStyle = 'rgba(80,50,25,.18)'; g.lineWidth = 1;
          for (let i = 0; i < 9; i++) {
            g.beginPath(); const gx = x + 8 + rnd() * (pw - 16);
            g.moveTo(gx, y); g.bezierCurveTo(gx + 6, y + len * .3, gx - 6, y + len * .6, gx + 3, y + len); g.stroke();
          }
          g.fillStyle = 'rgba(60,35,15,.35)'; g.fillRect(x, y, pw, 2); g.fillRect(x, y, 2, len);
          y += len;
        }
      }
    }, [3, 3]);

    const view = tex(2048, 1024, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h * .62);
      sky.addColorStop(0, '#7fb2d6'); sky.addColorStop(1, '#e6eef1');
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      const ridge = (base, amp, col, step, snow) => {
        g.fillStyle = col; g.beginPath(); g.moveTo(0, h);
        let pts = [];
        for (let x = 0; x <= w; x += step) { const y = base - rnd() * amp; pts.push([x, y]); g.lineTo(x, y); }
        g.lineTo(w, h); g.closePath(); g.fill();
        if (snow) {
          g.fillStyle = 'rgba(255,255,255,.75)';
          pts.forEach(([x, y]) => { if (y < base - amp * .55) { g.beginPath(); g.moveTo(x - 18, y + 22); g.lineTo(x, y); g.lineTo(x + 18, y + 22); g.closePath(); g.fill(); } });
        }
      };
      ridge(540, 170, '#9fb2c2', 90, true);
      ridge(600, 90, '#7d93a3', 120, false);
      g.fillStyle = '#5e8aa3'; g.fillRect(0, 610, w, 200);
      g.fillStyle = 'rgba(255,255,255,.25)';
      for (let i = 0; i < 60; i++) g.fillRect(rnd() * w, 620 + rnd() * 170, 40 + rnd() * 120, 2);
      g.fillStyle = '#4c6b4a'; g.fillRect(0, 800, w, h - 800);
      for (let i = 0; i < 90; i++) { g.fillStyle = `hsl(${100 + rnd() * 30},28%,${26 + rnd() * 10}%)`; g.beginPath(); g.arc(rnd() * w, 800 + rnd() * 40, 20 + rnd() * 30, 0, 7); g.fill(); }
      for (let i = 0; i < 26; i++) { const x = rnd() * w; g.fillStyle = ['#e9e4da', '#d8d0c3', '#c9b9a5'][i % 3]; g.fillRect(x, 820 + rnd() * 60, 50 + rnd() * 60, 60 + rnd() * 60); g.fillStyle = '#8a4b3a'; g.fillRect(x - 4, 816, 70, 10); }
    });

    const rug = tex(512, 512, (g, w, h) => {
      g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(120,110,95,${rnd() * .08})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
      g.strokeStyle = '#a99f8f'; g.lineWidth = 10; g.strokeRect(28, 28, w - 56, h - 56);
      g.lineWidth = 3; g.strokeRect(50, 50, w - 100, h - 100);
    });

    const art = tex(512, 340, (g, w, h) => {
      g.fillStyle = '#f2efe9'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#0f1114'; g.fillRect(40, 190, 300, 110);
      g.fillStyle = '#8fc3d6'; g.fillRect(300, 60, 170, 170);
      g.fillStyle = '#e4262f'; g.beginPath(); g.arc(160, 120, 70, 0, 7); g.fill();
    });

    // --- Materialien & Helfer ---
    const M = (color, rough = .85, metal = 0, extra = {}) => new T.MeshStandardMaterial(Object.assign({ color, roughness: rough, metalness: metal }, extra));
    const add = (geo, mat, x, y, z, opt = {}) => {
      const m = new T.Mesh(geo, mat);
      m.position.set(x, y, z);
      if (opt.ry) m.rotation.y = opt.ry;
      if (opt.rx) m.rotation.x = opt.rx;
      if (opt.rz) m.rotation.z = opt.rz;
      m.castShadow = opt.cast !== false;
      m.receiveShadow = true;
      scene.add(m);
      return m;
    };
    const B = (w, h, d, mat, x, y, z, opt) => add(new T.BoxGeometry(w, h, d), mat, x, y, z, opt);
    const C = (rt, rb, h, mat, x, y, z, opt) => add(new T.CylinderGeometry(rt, rb, h, 32), mat, x, y, z, opt);

    const wall = M('#f1eee8', .95), ceil = M('#f7f6f3', .95), dark = M('#2b3036', .5, .2), white = M('#f4f2ee', .4);
    const oak = M('#b88a5c', .7), walnut = M('#6b4a33', .6), stone = M('#e8e5df', .25), fabric = M('#8796a2', .95);
    const metal = M('#2a2d31', .35, .8), brass = M('#b8954f', .35, .9);

    const RW = 3.6, RD = 3.2, RH = 2.8; // halbe Breite, halbe Tiefe, Höhe

    // Boden & Decke
    add(new T.PlaneGeometry(RW * 2, RD * 2), M('#ffffff', .65, 0, { map: parquet }), 0, 0, 0, { rx: -Math.PI / 2, cast: false });
    add(new T.PlaneGeometry(RW * 2, RD * 2), ceil, 0, RH, 0, { rx: Math.PI / 2, cast: false });

    // Wände (Rückwand mit raumhohem Fenster zwischen x = -2.7 und 1.5)
    B(.12, RH, RD * 2, wall, -RW, RH / 2, 0);
    B(.12, RH, RD * 2, wall, RW, RH / 2, 0);
    B(RW * 2, RH, .12, wall, 0, RH / 2, RD);
    B(RW - 2.7, RH, .12, wall, -RW + (RW - 2.7) / 2, RH / 2, -RD);
    B(RW - 1.5, RH, .12, wall, 1.5 + (RW - 1.5) / 2, RH / 2, -RD);
    B(4.2, .22, .12, wall, -.6, RH - .11, -RD);
    // Fensterrahmen
    [[-2.7], [-1.3], [.1], [1.5]].forEach(([x]) => B(.06, RH - .22, .1, metal, x, (RH - .22) / 2, -RD));
    B(4.26, .06, .1, metal, -.6, .03, -RD);
    B(4.26, .06, .1, metal, -.6, RH - .25, -RD);
    add(new T.PlaneGeometry(4.2, RH - .25), new T.MeshStandardMaterial({ color: '#cfe6ee', transparent: true, opacity: .08, roughness: .05 }), -.6, (RH - .25) / 2, -RD + .01, { cast: false });
    // Balkon & Aussicht
    B(4.6, .12, 1.6, M('#bdb8b0', .9), -.6, -.06, -RD - .8, { cast: false });
    B(4.6, .04, .04, metal, -.6, 1.02, -RD - 1.58);
    add(new T.PlaneGeometry(4.6, .95), new T.MeshStandardMaterial({ color: '#bfdbe5', transparent: true, opacity: .25, roughness: .1 }), -.6, .52, -RD - 1.58, { cast: false });
    const outside = new T.Mesh(new T.PlaneGeometry(30, 15), new T.MeshBasicMaterial({ map: view, toneMapped: false }));
    outside.position.set(-.6, 3.2, -14); scene.add(outside);
    // Sockelleisten
    B(.03, .08, RD * 2, white, -RW + .07, .04, 0, { cast: false });
    B(.03, .08, RD * 2, white, RW - .07, .04, 0, { cast: false });
    B(RW * 2, .08, .03, white, 0, .04, RD - .07, { cast: false });

    // Küche rechts
    const kx = RW - .36;
    B(.66, .86, 3.4, dark, kx, .43, -.6);
    B(.7, .04, 3.44, stone, kx - .02, .88, -.6);
    B(.38, .72, 3.4, white, RW - .25, 1.95, -.6);
    B(.66, 2.3, .64, dark, kx, 1.15, 1.45);
    B(.02, .5, .5, metal, kx - .34, 1.2, 1.45, { cast: false });
    C(.12, .12, .02, metal, kx - .1, .91, -1.2);
    B(.06, .3, .03, metal, kx + .1, 1.05, -1.2);
    // Kochinsel mit Hockern und Pendelleuchten
    B(.9, .88, 2.0, walnut, 1.55, .44, -.4);
    B(1.0, .05, 2.1, stone, 1.55, .905, -.4);
    [-1.05, -.4, .25].forEach(z => { C(.19, .17, .05, oak, .82, .72, z); C(.025, .025, .7, metal, .82, .36, z); C(.16, .16, .02, metal, .82, .01, z, { cast: false }); });
    [-.9, .1].forEach(z => {
      C(.004, .004, .8, metal, 1.55, RH - .4, z, { cast: false });
      add(new T.SphereGeometry(.12, 24, 16), M('#fff3d6', .3, 0, { emissive: '#ffcf8a', emissiveIntensity: 1.4 }), 1.55, RH - .85, z, { cast: false });
      const pl = new T.PointLight('#ffd7a1', .35, 4); pl.position.set(1.55, RH - 1, z); scene.add(pl);
    });
    C(.08, .1, .2, M('#e8e2d6', .6), 1.5, 1.03, -.9);
    add(new T.SphereGeometry(.11, 16, 12), M('#6f8f4e', .9), 1.5, 1.2, -.9);

    // Wohnbereich links
    add(new T.PlaneGeometry(2.6, 2.1), M('#ffffff', 1, 0, { map: rug }), -1.75, .006, .3, { rx: -Math.PI / 2, cast: false });
    const sx = -RW + .56;
    B(.95, .4, 2.5, fabric, sx, .24, .3);
    B(.25, .5, 2.5, fabric, -RW + .2, .65, .3);
    B(.95, .62, .22, fabric, sx, .31, -1.06);
    B(.95, .62, .22, fabric, sx, .31, 1.66);
    [-.45, .3, 1.05].forEach(z => B(.72, .13, .72, M('#95a3ae', .95), sx + .08, .5, z));
    B(.14, .4, .42, M('#d1a54a', .95), -RW + .42, .76, -.6, { ry: .25, rz: -.2 });
    B(.14, .4, .42, M('#8fc3d6', .95), -RW + .42, .76, 1.2, { ry: -.25, rz: -.2 });
    for (const [x, z] of [[sx - .4, -1.0], [sx + .4, -1.0], [sx - .4, 1.6], [sx + .4, 1.6]]) C(.025, .025, .04, metal, x, .02, z, { cast: false });
    // Couchtisch
    C(.48, .48, .04, oak, -1.6, .42, .3);
    C(.03, .03, .4, metal, -1.6, .2, .3);
    C(.25, .25, .02, metal, -1.6, .01, .3, { cast: false });
    B(.28, .05, .2, M('#e4262f', .7), -1.5, .465, .2);
    B(.26, .04, .19, M('#f2efe9', .7), -1.5, .51, .21, { ry: .2 });
    C(.06, .05, .14, M('#3d4a55', .4), -1.75, .51, .45);
    // Sessel gegenüber
    B(.8, .38, .8, M('#c9b9a5', .95), -.35, .26, .9, { ry: -.5 });
    B(.8, .5, .18, M('#c9b9a5', .95), -.16, .58, 1.21, { ry: -.5 });
    // Stehlampe
    C(.16, .16, .03, metal, -RW + .45, .015, -1.75, { cast: false });
    C(.015, .015, 1.6, metal, -RW + .45, .8, -1.75);
    add(new T.ConeGeometry(.24, .3, 32, 1, true), M('#efe7d8', .8, 0, { side: T.DoubleSide, emissive: '#ffdca8', emissiveIntensity: .5 }), -RW + .45, 1.62, -1.75, { cast: false });
    const lamp = new T.PointLight('#ffd9a3', .45, 3.5); lamp.position.set(-RW + .45, 1.5, -1.75); scene.add(lamp);
    // Pflanze
    C(.22, .17, .45, M('#e8e2d6', .7), -RW + .45, .225, -2.6);
    const leaf = M('#4f7a45', .85);
    for (let i = 0; i < 16; i++) {
      add(new T.IcosahedronGeometry(.13 + rnd() * .08, 0), leaf, -RW + .45 + (rnd() - .5) * .45, .65 + rnd() * .9, -2.6 + (rnd() - .5) * .45);
    }
    // Bild über dem Sofa
    B(.04, .84, 1.36, M('#1c1f23', .5), -RW + .08, 1.62, .3);
    add(new T.PlaneGeometry(1.3, .78), M('#ffffff', .9, 0, { map: art }), -RW + .105, 1.62, .3, { ry: Math.PI / 2, cast: false });

    // Vorderwand: Sideboard, Tür, Regal
    B(1.9, .52, .42, walnut, .7, .28, RD - .27);
    for (const x of [-.15, .4, .95, 1.5]) B(.01, .4, .01, metal, x, .3, RD - .48, { cast: false });
    C(.08, .06, .32, M('#8fc3d6', .3), .2, .7, RD - .27);
    for (let i = 0; i < 6; i++) B(.04, .22 + rnd() * .06, .16, M(['#e4262f', '#2b3036', '#c9b9a5', '#8796a2'][i % 4], .8), 1.1 + i * .05, .65, RD - .27);
    B(1.0, 2.15, .06, M('#e9e6e0', .6), -2.3, 1.075, RD - .07);
    B(.12, .02, .04, brass, -1.95, 1.05, RD - .12, { cast: false });
    B(1.2, .03, .26, oak, .7, 1.5, RD - .19);
    B(1.2, .03, .26, oak, .7, 1.9, RD - .19);
    for (let i = 0; i < 8; i++) B(.04, .2, .15, M(['#d1a54a', '#f2efe9', '#2b3036', '#8fc3d6'][i % 4], .8), .25 + i * .07, 1.62, RD - .19);
    // Deckenspots
    for (const [x, z] of [[-1.8, -1.6], [-1.8, 1.4], [0, -1.6], [0, 1.4], [-.6, 0]]) {
      add(new T.CircleGeometry(.06, 24), M('#ffffff', .2, 0, { emissive: '#fff6e6', emissiveIntensity: 1 }), x, RH - .005, z, { rx: Math.PI / 2, cast: false });
    }

    // Licht
    scene.add(new T.HemisphereLight('#eef4f8', '#b39b7c', .75));
    const sun = new T.DirectionalLight('#fff1dc', 1.35);
    sun.position.set(-2.5, 5.5, -9); sun.target.position.set(.4, 0, 1.2);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
    sun.shadow.bias = -.0004; sun.shadow.radius = 4;
    scene.add(sun, sun.target);
    const fill = new T.PointLight('#fff8ee', .3, 9); fill.position.set(0, 2.5, 1.5); scene.add(fill);

    // --- Hotspots ---
    const spots = [
      { p: [-.7, 1.35, -RD + .05], t: 'Balkon mit Seesicht', d: 'Raumhohe Fenster und ein 7 m² grosser Balkon mit Blick über den See bis in die Alpen.' },
      { p: [RW - .5, 1.25, -.6], t: 'Offene Küche', d: 'Kochinsel mit Natursteinabdeckung, Platz für drei Hocker und eingebaute Geräte.' },
      { p: [-2.7, 1.0, .3], t: 'Wohnbereich', d: 'Rund 32 m² mit Platz für eine grosse Sofaecke und Leseplatz.' },
      { p: [-.4, .05, 2.0], t: 'Eichenparkett', d: 'Geöltes Eichenparkett in allen Wohnräumen, Bodenheizung.' }
    ];
    const els = spots.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'hs';
      b.innerHTML = '<i></i><span></span>';
      b.querySelector('span').textContent = s.t;
      b.setAttribute('aria-label', s.t);
      b.addEventListener('click', e => {
        e.stopPropagation();
        info.innerHTML = '<b></b><span></span>';
        info.querySelector('b').textContent = s.t;
        info.querySelector('span').textContent = s.d;
        info.classList.add('show');
        stopAuto();
      });
      box.appendChild(b);
      s.v = new T.Vector3(...s.p);
      return b;
    });

    // --- Steuerung ---
    let yaw = -.25, pitch = -.06, fov = 74, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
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
        if (pinch) fov = Math.min(85, Math.max(42, fov - (d - pinch) * .08));
        pinch = d; return;
      }
      const k = .0045 * fov / 74;
      yaw -= (e.clientX - p.x) * k;
      pitch = Math.max(-1.1, Math.min(1.1, pitch + (e.clientY - p.y) * k));
      p.x = e.clientX; p.y = e.clientY;
    });
    const up = e => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) box.classList.remove('drag'); };
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    box.addEventListener('wheel', e => { e.preventDefault(); fov = Math.min(85, Math.max(42, fov + e.deltaY * .03)); hideHint(); }, { passive: false });
    box.addEventListener('keydown', e => {
      const m = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key];
      if (!m) return;
      e.preventDefault(); stopAuto(); hideHint();
      yaw += m[0]; pitch = Math.max(-1.1, Math.min(1.1, pitch + m[1]));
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
      if (!visible) return;
      if (auto) yaw += .0016;
      cam.fov = fov; cam.updateProjectionMatrix();
      dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
      cam.lookAt(tmp.copy(cam.position).add(dir));
      renderer.render(scene, cam);
      const w = box.clientWidth, h = box.clientHeight;
      spots.forEach((s, i) => {
        tmp.copy(s.v).project(cam);
        const on = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
        els[i].style.display = on ? '' : 'none';
        if (on) els[i].style.left = ((tmp.x + 1) / 2 * w) + 'px', els[i].style.top = ((1 - tmp.y) / 2 * h) + 'px';
      });
    };
    loop();
  };

  if (box) {
    if (window.THREE) start();
    else fb.textContent = 'Der 3D-Rundgang konnte nicht geladen werden. Bitte laden Sie die Seite neu.';
  }
}
