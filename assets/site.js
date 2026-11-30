{
  const root = document.documentElement;
  root.classList.add('js');

  // Light / Dark / Auto theme switch (remembered in this browser only)
  const read = () => { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } };
  const save = v => { try { localStorage.setItem('theme', v); } catch (e) {} };
  const apply = v => {
    if (v === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', v);
    document.querySelectorAll('.theme button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === v)));
  };
  document.querySelectorAll('.theme button').forEach(b => b.addEventListener('click', () => { save(b.dataset.theme); apply(b.dataset.theme); }));
  apply(read());

  // Abstracts: hidden behind an "Abstract" button (shown in full if JavaScript is off)
  const pairs = [];
  document.querySelectorAll('.paper').forEach((paper, i) => {
    const btn = paper.querySelector('.abs-btn');
    const text = paper.querySelector('.abstract-text');
    if (!btn || !text) return;
    text.id = text.id || 'abs-' + i;
    btn.setAttribute('aria-controls', text.id);
    pairs.push({ btn, text });
  });
  const set = (p, open) => { p.text.hidden = !open; p.btn.setAttribute('aria-expanded', String(open)); };
  const toggleAll = document.querySelector('.toggle-all');
  const sync = () => { if (toggleAll) toggleAll.textContent = pairs.every(p => !p.text.hidden) ? 'Hide all abstracts' : 'Show all abstracts'; };
  pairs.forEach(p => {
    set(p, p.text.hasAttribute('data-open'));
    p.btn.addEventListener('click', () => { set(p, p.text.hidden); sync(); });
  });
  if (toggleAll) {
    if (!pairs.length) toggleAll.remove();
    toggleAll.addEventListener('click', () => { const open = !pairs.every(p => !p.text.hidden); pairs.forEach(p => set(p, open)); sync(); });
    sync();
  }

  // Abstracts are always printed in full
  window.addEventListener('beforeprint', () => pairs.forEach(p => set(p, true)));

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
