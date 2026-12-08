// Presenter switcher: a small rail on laptops, the brand mark and a popover on installed phones or with ?present=1.
// Keys 1–4 also switch between Guest, Waiter, Kitchen and Manager.
(() => {
  const SCREENS = [
    ['g', 'Guest', 'index.html?t=T5', '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18h2"/>'],
    ['w', 'Waiter', 'waiter.html', '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'],
    ['k', 'Kitchen', 'kitchen.html', '<path d="M3 12h13a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M16 12h5M8 4c0 2 2 2 2 4M12 4c0 2 2 2 2 4"/>'],
    ['m', 'Manager', 'manager.html', '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>']
  ];
  const HUB = '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>';
  if (window.top !== window.self) return; // not inside the presenter page frames
  const file = location.pathname.split('/').pop() || 'index.html';
  const cur = { 'index.html': 'g', 'waiter.html': 'w', 'kitchen.html': 'k', 'manager.html': 'm', 'hub.html': 'h' }[file];
  const force = new URLSearchParams(location.search).get('present') === '1';
  const phone = force || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const dark = false; // every screen is light glass now
  const css = `
  .pz{position:fixed;left:14px;top:50%;transform:translateY(-50%);z-index:90;display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:22px;
    background:${dark ? 'rgba(30,30,34,.72)' : 'rgba(255,255,255,.7)'};-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);
    box-shadow:inset 0 0 0 1px ${dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.8)'},0 14px 36px -18px rgba(0,0,0,.35);font-family:"Inter",-apple-system,sans-serif}
  .pz a{display:flex;flex-direction:column;align-items:center;gap:3px;width:64px;padding:9px 0 7px;border-radius:16px;text-decoration:none;
    color:${dark ? '#a1a1a8' : '#6e6e73'};font-size:11px;font-weight:700;letter-spacing:0;transition:background .2s,color .2s}
  .pz a:hover{background:${dark ? 'rgba(255,255,255,.08)' : 'rgba(17,17,19,.05)'};color:${dark ? '#fff' : '#111'}}
  .pz a.on{background:#ffc72c;color:#111}
  .pz svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .pz .pk{font-size:9px;opacity:.55;font-weight:600}
  .pz a.hub{margin-top:4px;padding-top:9px;border-top:1px solid ${dark ? 'rgba(255,255,255,.08)' : 'rgba(17,17,19,.07)'};border-radius:0 0 16px 16px}
  .pmp{display:none}
  @media (min-width:900px){${cur !== 'g' ? 'body{padding-left:96px!important}' : ''}}
  @media (max-width:899px){
    .pz{display:none}
    ${phone ? `
    .pms{display:flex;align-items:center;min-height:44px;padding:12px 0;margin:${cur === 'g' ? '-12px 0' : '-12px 0 -2px'};border:0;background:none;color:inherit;text-align:left}
    .pms svg{width:10px;height:10px;flex:0 0 auto;margin-left:5px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .pmp{position:fixed;z-index:49;width:190px;padding:6px;border-radius:20px;
      background:rgba(255,255,255,.7);-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);
      box-shadow:inset 0 0 0 1px rgba(255,255,255,.8),0 14px 36px -18px rgba(0,0,0,.35);font-family:"Inter",-apple-system,sans-serif}
    .pmp.on{display:block}
    .pmp a{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 12px;border-radius:14px;color:#111;font-size:14px;font-weight:700;text-decoration:none}
    .pmp a:hover{background:rgba(17,17,19,.05)}
    .pmp a.on{background:#ffc72c;color:#111}
    .pmp svg{width:22px;height:22px;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .pms:focus-visible,.pmp a:focus-visible{outline:2px solid #111;outline-offset:2px}` : ''}
  }
  @media (prefers-reduced-transparency:reduce){.pz,.pmp{background:${dark ? '#1e1e22' : '#fff'}}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const nav = document.createElement('nav'); nav.className = 'pz'; nav.setAttribute('aria-label', 'Switch screen');
  nav.innerHTML = SCREENS.map(([k, n, href, ic], i) =>
    `<a href="${href}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24">${ic}</svg>${n}<span class="pk">${i + 1}</span></a>`).join('') +
    `<a class="hub" href="hub.html"><svg viewBox="0 0 24 24">${HUB}</svg>All</a>`;
  document.body.appendChild(nav);
  if (phone && matchMedia('(max-width: 899px)').matches) {
    const mark = document.querySelector(cur === 'g' ? '.top .mark' : '.sh-top .mark');
    if (mark) {
      const btn = document.createElement('button'); btn.className = mark.className + ' pms'; btn.type = 'button';
      btn.setAttribute('aria-label', 'Switch screen'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'pmp');
      btn.innerHTML = mark.innerHTML + '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5"/></svg>';
      mark.replaceWith(btn);
      const pop = document.createElement('nav'); pop.className = 'pmp'; pop.id = 'pmp'; pop.hidden = true; pop.setAttribute('aria-label', 'Switch screen');
      pop.innerHTML = [...SCREENS, ['h', 'Presenter', 'hub.html', HUB]].map(([k, n, href, ic]) =>
        `<a href="${href}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${n}</a>`).join('');
      const place = () => { const r = btn.getBoundingClientRect(); pop.style.left = r.left + 'px'; pop.style.top = r.bottom + 8 + 'px'; };
      const close = focus => { pop.classList.remove('on'); pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); };
      btn.onclick = () => {
        if (!pop.hidden) return close();
        place(); pop.hidden = false; pop.classList.add('on'); btn.setAttribute('aria-expanded', 'true');
        (pop.querySelector('.on') || pop.querySelector('a')).focus();
      };
      document.addEventListener('click', e => { if (!e.target.closest('.pms,.pmp')) close(); });
      addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { e.preventDefault(); close(true); } });
      addEventListener('resize', () => { if (!pop.hidden) place(); });
      document.body.appendChild(pop);
    }
  }
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const s = SCREENS[+e.key - 1]; if (s && s[0] !== cur) location.href = s[2];
  });
})();
