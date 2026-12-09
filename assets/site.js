(() => {
  const S = window.SITE, root = document.body.dataset.root || './', page = document.body.dataset.page;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = s => document.querySelector(s);

  /* ---------- 共用:導覽列、頁尾、主題 ---------- */
  const pages = [['home', '', 'Home'], ['career', 'career/', 'Career'], ['projects', 'projects/', 'Projects'],
                 ['articles', 'articles/', 'Articles'], ['albums', 'albums/', 'Albums']];
  const nav = document.createElement('nav');
  nav.innerHTML = pages.map(([k, p, t]) => `<a href="${root}${p}index.html" class="${k === page ? 'on' : ''}">${t}</a>`).join('') +
    '<button id="theme" title="切換深淺色" aria-label="切換深淺色">◐</button>';
  document.body.prepend(nav);
  const setTheme = t => { try { t ? localStorage.setItem('theme', t) : localStorage.removeItem('theme'); } catch {} t ? document.documentElement.dataset.theme = t : delete document.documentElement.dataset.theme; };
  try { const t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; } catch {}
  $('#theme').onclick = () => {
    const dark = document.documentElement.dataset.theme === 'dark' ||
      (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    setTheme(dark ? 'light' : 'dark');
  };
  const foot = document.createElement('footer');
  foot.textContent = `© ${new Date().getFullYear()} ${S.name} · Built with plain HTML/CSS/JS`;
  document.body.append(foot);

  const icons = { github: '🐙', mail: '✉️', link: '💼', doc: '📄' };
  const main = $('main');

  /* ---------- 各頁內容 ---------- */
  const views = {
    home() {
      main.innerHTML = `
        <section class="hero">
          <div>
            <h1>Hi! I'm ${esc(S.name)}</h1>
            <p class="muted">${esc(S.tagline)}</p>
            <p>${esc(S.bio)}</p>
            <div class="socials">${S.links.map(l => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${icons[l.icon] || '🔗'} ${esc(l.label)}</a>`).join('')}</div>
          </div>
          <div class="stage" id="stage" role="button" tabindex="0" aria-label="吉祥物,點擊會彈跳">${mascot()}<div class="bubble" id="bubble">${esc(S.mascotLines[0])}</div></div>
        </section>
        <h2>Skills</h2>
        <div class="grid">${S.skills.map(s => `
          <div class="card skill reveal"><div class="scene" aria-hidden="true">${scene(s.scene)}</div>
          <div class="top"><span><span class="em">${s.emoji}</span> ${esc(s.name)}</span><b>${s.level}%</b></div>
          <div class="bar"><i style="--w:${s.level}%"></i></div></div>`).join('')}</div>
        <h2>Projects</h2>
        <div class="grid">${S.projects.slice(0, 3).map(projectCard).join('')}</div>
        <p><a href="${root}projects/index.html">看全部專案 →</a></p>`;
      stage();
    },
    career() {
      const tl = a => `<div class="tl">${a.map(w => `<div class="item reveal"><div class="org">${esc(w.org)}</div>
        <div>${esc(w.role)}</div><div class="period">${esc(w.period)}</div><div class="muted">${esc(w.note)}</div></div>`).join('')}</div>`;
      main.innerHTML = `<h1>Career</h1><h2>Timeline</h2>${gantt()}<h2>Work</h2>${tl(S.work)}<h2>Education</h2>${tl(S.education)}
        <h2>Certificates</h2>${S.certs.map(c => `<span class="tag">${esc(c)}</span>`).join('')}`;
    },
    projects() {
      main.innerHTML = `<h1>Projects</h1><div class="grid">${S.projects.map(projectCard).join('')}</div>`;
    },
    articles() {
      main.innerHTML = `<h1>Articles</h1>${[...S.articles].sort((a, b) => b.date.localeCompare(a.date)).map(a => `
        <a class="article reveal" href="${esc(a.href)}"><span class="muted">${esc(a.date)}</span><h3>${esc(a.title)}</h3>
        <span class="muted">${esc(a.summary)}</span></a>`).join('')}`;
    },
    albums() {
      const hue = i => `linear-gradient(135deg,hsl(${(i * 47 + 150) % 360} 55% 55%),hsl(${(i * 47 + 200) % 360} 60% 40%))`;
      let n = 0;
      main.innerHTML = `<h1>Albums</h1>${S.albums.map(al => `<h2>${esc(al.title)} <span class="muted" style="font-weight:400;font-size:.9rem">${esc(al.date)}</span></h2>
        ${al.photos.length ? '' : '<p class="muted">照片整理中 📷</p>'}<div class="photos">${al.photos.map(p => { const i = n++; return `<div class="photo reveal" data-src="${esc(p.src)}" data-bg="${hue(i)}" data-alt="${esc(p.alt)}">
          ${p.src ? `<img loading="lazy" src="${esc(root + p.src)}" alt="${esc(p.alt)}">` : `<div class="ph" style="background:${hue(i)}">${esc(p.alt)}</div>`}</div>`; }).join('')}</div>`).join('')}
        <div class="lb" id="lb"></div>`;
      const lb = $('#lb');
      main.addEventListener('click', e => {
        const ph = e.target.closest('.photo'); if (!ph) return;
        lb.innerHTML = ph.dataset.src ? `<img src="${esc(root + ph.dataset.src)}" alt="${ph.dataset.alt}">` : `<div class="ph" style="background:${ph.dataset.bg}">${ph.dataset.alt}</div>`;
        lb.classList.add('on');
      });
      lb.onclick = () => lb.classList.remove('on');
      addEventListener('keydown', e => e.key === 'Escape' && lb.classList.remove('on'));
    },
  };

  /* 時間軸甘特圖:一列一項,重疊的時段在垂直方向上對齊,一眼看出「實習跟在學期間」 */
  function gantt() {
    const Y0 = 2021, Y1 = 2028, N = (Y1 - Y0) * 12;
    const mo = ym => { const [y, m] = ym.split('-').map(Number); return (y - Y0) * 12 + m - 1; };
    const pct = m => (m / N * 100).toFixed(3);
    const d = new Date(), now = (d.getFullYear() - Y0) * 12 + d.getMonth() + d.getDate() / 31;
    const kinds = { edu: '學業', work: '實習 / 工作', prog: '專案 / 研究' };
    const years = Array.from({ length: Y1 - Y0 }, (_, i) => Y0 + i);
    const row = t => {
      const a = mo(t.start);
      if (!t.end) {
        const x = a + .5, fut = x > now;
        return `<div class="g-row"><div class="g-lab">${esc(t.label)}</div><div class="g-track"><i class="g-today" style="left:${pct(now)}%"></i>
          <span class="g-dot ${t.lane} ${fut ? 'fut' : ''}" style="left:${pct(x)}%" title="${esc(t.label)} · ${t.start}"></span></div></div>`;
      }
      const b = mo(t.end) + 1, solid = Math.min(b, Math.max(a, now)), fut = b > now;
      const tip = `${t.label} · ${t.start.replace('-', '/')} – ${t.end.replace('-', '/')}${t.note ? '(' + t.note + ')' : ''}`;
      return `<div class="g-row"><div class="g-lab">${esc(t.label)}</div><div class="g-track"><i class="g-today" style="left:${pct(now)}%"></i>
        <span class="g-bar ${t.lane}" style="left:${pct(a)}%;width:${(pct(solid) - pct(a)).toFixed(3)}%" title="${esc(tip)}"></span>
        ${fut ? `<span class="g-bar ${t.lane} fut" style="left:${pct(Math.max(a, solid))}%;width:${(pct(b) - pct(Math.max(a, solid))).toFixed(3)}%" title="${esc(tip)}"></span>` : ''}</div></div>`;
    };
    return `<div class="gantt reveal"><div class="g-row g-head"><div class="g-lab"></div><div class="g-track g-years">
        ${years.map(y => `<span style="left:${pct((y - Y0) * 12)}%">${y}</span>`).join('')}</div></div>
      ${['edu', 'work', 'prog'].map(l => `<div class="g-lane">${kinds[l]}</div>${S.timeline.filter(t => t.lane === l).sort((a, b) => a.start.localeCompare(b.start)).map(row).join('')}`).join('')}
      <div class="g-legend"><span><i class="g-bar edu"></i>學業</span><span><i class="g-bar work"></i>實習 / 工作</span><span><i class="g-bar prog"></i>專案 / 研究</span><span><i class="g-bar prog fut"></i>預計 / 未來</span><span><i class="g-today"></i>今天</span></div></div>`;
  }

  function projectCard(p) {
    return `<div class="card hover reveal"><h3>${esc(p.title)}</h3><div class="muted">${esc(p.desc)}</div>
      <div>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="actions">${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(p.demoLabel || '線上試用')} ↗</a>` : ''}
      ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">原始碼</a>` : ''}</div></div>`;
  }

  /* 技能卡的小動畫場景(純 SVG + CSS,顏色跟著主題) */
  function scene(k) {
    const w = b => `<svg viewBox="0 0 200 80" preserveAspectRatio="xMidYMid meet" class="sc sc-${k}">${b}</svg>`;
    const S = {
      bake: w(`<rect x="62" y="14" width="76" height="56" rx="8" class="f2 st"/><rect x="72" y="26" width="56" height="34" rx="5" class="f0"/>
        <ellipse class="dough" cx="100" cy="52" rx="14" ry="8" fill="#e8b25c"/>
        <path class="steam s1" d="M88 12q-4-6 0-10" class="st"/><path class="steam s2" d="M100 12q-4-6 0-10"/><path class="steam s3" d="M112 12q-4-6 0-10"/>
        <circle cx="76" cy="19" r="2" class="fa"/><circle cx="84" cy="19" r="2" class="fa"/>`),
      piano: w(`${[0,1,2,3,4,5,6,7].map(i => `<rect class="key k${i}" x="${30 + i * 17.5}" y="22" width="16" height="48" rx="3"/>`).join('')}
        ${[0,1,3,4,5].map(i => `<rect x="${42 + i * 17.5 + (i > 1 ? 0 : 0)}" y="22" width="10" height="28" rx="2" class="blk"/>`).join('')}
        <text class="note n1" x="60" y="18">♪</text><text class="note n2" x="120" y="18">♫</text>`),
      ai: w(`${[[40,[20,40,60]],[100,[14,34,54,70]],[160,[28,52]]].map(([x, ys]) => ys.map((y, j) => `<circle class="nd" style="animation-delay:${(x / 60 + j * .25).toFixed(2)}s" cx="${x}" cy="${y}" r="5"/>`).join('')).join('')}
        <g class="ln">${[20,40,60].flatMap(a => [14,34,54,70].map(b => `<line x1="40" y1="${a}" x2="100" y2="${b}"/>`)).join('')}${[14,34,54,70].flatMap(a => [28,52].map(b => `<line x1="100" y1="${a}" x2="160" y2="${b}"/>`)).join('')}</g>`),
      sem: w(`<rect x="50" y="26" width="100" height="46" rx="4" class="f2 st"/>
        <path d="M50 52q12-12 25 0t25 0t25 0t25 0" class="st" fill="none"/><rect x="50" y="58" width="100" height="14" class="fa" opacity=".35"/>
        <path d="M100 4l-6 14h12z" class="fa"/><line class="beam" x1="100" y1="18" x2="100" y2="26"/><line class="sweep" x1="50" y1="26" x2="50" y2="72"/>`),
      web: w(`<rect x="38" y="8" width="124" height="64" rx="7" class="f2 st"/><line x1="38" y1="22" x2="162" y2="22" class="st"/>
        <circle cx="47" cy="15" r="2.2" fill="#ff7b72"/><circle cx="55" cy="15" r="2.2" fill="#f7c948"/><circle cx="63" cy="15" r="2.2" fill="#5ed17a"/>
        <rect class="blk1 bx" x="46" y="30" width="108" height="9" rx="3"/><rect class="blk2 bx" x="46" y="44" width="50" height="20" rx="3"/><rect class="blk3 bx" x="104" y="44" width="50" height="20" rx="3"/>`),
      pm: w(`${[0,1,2].map(i => `<rect x="${24 + i * 56}" y="8" width="48" height="64" rx="5" class="f2 st"/>`).join('')}
        <rect class="kb c1" x="30" y="16" width="36" height="12" rx="3"/><rect class="kb c2" x="30" y="34" width="36" height="12" rx="3"/>
        <rect x="86" y="16" width="36" height="12" rx="3" class="f0"/><rect x="142" y="16" width="36" height="12" rx="3" class="fa" opacity=".6"/>`),
      cad: w(`<g class="cube"><path d="M100 14l34 18v32l-34 14l-34-14v-32z" class="f2 st"/><path d="M100 14v32m0 0l34-14m-34 14l-34-14m34 14v32" class="st" fill="none"/></g>
        <line x1="40" y1="74" x2="160" y2="74" class="st"/><path d="M40 70v8m120-8v8" class="st"/>`),
      python: w(`<rect x="30" y="8" width="140" height="64" rx="7" class="f2 st"/>
        <rect class="code cl1" x="42" y="20" width="70" height="6" rx="3"/><rect class="code cl2" x="52" y="32" width="86" height="6" rx="3"/>
        <rect class="code cl3" x="52" y="44" width="54" height="6" rx="3"/><rect class="code cl4" x="42" y="56" width="40" height="6" rx="3"/>
        <rect class="cursor" x="150" y="56" width="5" height="8"/>`),
    };
    return S[k] || '';
  }

  /* 自繪吉祥物(原創的小水滴),眼睛會跟著滑鼠 */
  function mascot() {
    return `<svg viewBox="0 0 200 200" aria-hidden="true">
      <ellipse cx="100" cy="182" rx="52" ry="8" fill="rgba(0,0,0,.12)"/>
      <path d="M100 18c34 40 66 66 66 106a66 62 0 0 1-132 0c0-40 32-66 66-106z" fill="#ffd54f" stroke="#e0a800" stroke-width="4"/>
      <circle cx="72" cy="128" r="9" fill="#ff9e80" opacity=".6"/><circle cx="128" cy="128" r="9" fill="#ff9e80" opacity=".6"/>
      <g id="eyeL"><circle cx="76" cy="108" r="11" fill="#fff"/><circle class="pupil" cx="76" cy="108" r="6" fill="#222"/></g>
      <g id="eyeR"><circle cx="124" cy="108" r="11" fill="#fff"/><circle class="pupil" cx="124" cy="108" r="6" fill="#222"/></g>
      <path d="M88 136q12 10 24 0" fill="none" stroke="#7a4f00" stroke-width="4" stroke-linecap="round"/></svg>`;
  }
  function stage() {
    const el = $('#stage'), bub = $('#bubble'); let n = 0;
    const bounce = () => {
      el.classList.remove('squish'); void el.offsetWidth; el.classList.add('squish');
      bub.textContent = S.mascotLines[++n % S.mascotLines.length];
    };
    el.onclick = bounce; el.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), bounce());
    addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const a = Math.atan2(e.clientY - cy, e.clientX - cx);
      el.querySelectorAll('.pupil').forEach(p => { p.style.transform = `translate(${Math.cos(a) * 4}px,${Math.sin(a) * 4}px)`; });
    });
  }

  views[page]();

  /* 捲動進場 + 技能條動畫 */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const b = e.target.querySelector('.bar i'); if (b) b.style.width = getComputedStyle(b).getPropertyValue('--w');
    io.unobserve(e.target);
  }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
