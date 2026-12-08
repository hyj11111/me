(() => {
  const S = window.SITE, root = document.body.dataset.root || './', page = document.body.dataset.page;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = s => document.querySelector(s);

  /* ---------- 共用:導覽列、頁尾、主題 ---------- */
  const pages = [['home', '', 'Home'], ['career', 'career/', 'Career'], ['projects', 'projects/', 'Projects'],
                 ['articles', 'articles/', 'Articles'], ['albums', 'albums/', 'Albums']];
  const nav = document.createElement('nav');
  nav.innerHTML = pages.map(([k, p, t]) => `<a href="${root}${p}" class="${k === page ? 'on' : ''}">${t}</a>`).join('') +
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
          <div class="card skill reveal"><div class="top"><span class="em">${s.emoji}</span><b>${s.level}%</b></div>
          <div style="margin-bottom:8px">${esc(s.name)}</div><div class="bar"><i style="--w:${s.level}%"></i></div></div>`).join('')}</div>
        <h2>Projects</h2>
        <div class="grid">${S.projects.slice(0, 3).map(projectCard).join('')}</div>
        <p><a href="${root}projects/">看全部專案 →</a></p>`;
      stage();
    },
    career() {
      const tl = a => `<div class="tl">${a.map(w => `<div class="item reveal"><div class="org">${esc(w.org)}</div>
        <div>${esc(w.role)}</div><div class="period">${esc(w.period)}</div><div class="muted">${esc(w.note)}</div></div>`).join('')}</div>`;
      main.innerHTML = `<h1>Career</h1><h2>Work</h2>${tl(S.work)}<h2>Education</h2>${tl(S.education)}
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

  function projectCard(p) {
    return `<div class="card hover reveal"><h3>${esc(p.title)}</h3><div class="muted">${esc(p.desc)}</div>
      <div>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="actions">${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(p.demoLabel || '線上試用')} ↗</a>` : ''}
      ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">原始碼</a>` : ''}</div></div>`;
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
