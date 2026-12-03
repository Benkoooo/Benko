{
  // Tag-/Nacht-Modus: Standard ist Tag, die Wahl des Besuchers wird im Browser gespeichert
  const root = document.documentElement;
  const btn = document.getElementById('theme');
  const sync = () => {
    const light = root.dataset.theme === 'light';
    if (btn) {
      const en = root.lang.startsWith('en');
      btn.setAttribute('aria-label', en ? (light ? 'Switch to night mode' : 'Switch to day mode') : (light ? 'Nachtmodus einschalten' : 'Tagmodus einschalten'));
    }
  };
  if (!root.dataset.theme) root.dataset.theme = 'light';
  sync();
  if (btn) btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* privater Modus */ }
    sync();
  });
}
