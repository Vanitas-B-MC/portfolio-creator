/*
 * Thèmes du site généré. Chaque thème fournit :
 *  - palettes : jeux de couleurs au choix
 *  - fonts    : lien Google Fonts
 *  - css(p)   : feuille de style selon la palette
 *  - html(d, img) : corps de page ; img(src) renvoie le chemin final de l'image
 */
window.Folio = window.Folio || {};
(function (F) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl2p = (s) => esc(s).split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const tags = (s) => String(s || '').split(',').map((t) => t.trim()).filter(Boolean);
  const initials = (n) => String(n || '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const safeUrl = (u) => (/^(https?:|mailto:|#|\.\/|assets\/)/i.test(String(u || '').trim()) ? String(u).trim() : `https://${String(u || '').trim()}`);
  F.esc = esc;
  F.tags = tags;

  const navItems = (d) => [
    d.sections.about && ['apropos', 'À propos'],
    d.sections.projects && d.projects.length && ['projets', 'Projets'],
    d.sections.parcours && d.experiences.length && ['parcours', 'Parcours'],
    d.sections.contact && ['contact', 'Contact'],
  ].filter(Boolean);

  const reveal = `<script>
document.documentElement.classList.add('js');
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
</script>`;

  // =====================================================================
  // Thème 1 : Minimal élégant
  // =====================================================================
  const minimal = {
    id: 'minimal',
    name: 'Minimal élégant',
    palettes: {
      ivoire: { name: 'Ivoire', bg: '#faf8f4', text: '#1c1b19', muted: '#6f6a62', line: '#e4dfd6', accent: '#b5523b', card: '#ffffff' },
      sauge: { name: 'Sauge', bg: '#f3f5f0', text: '#1d231d', muted: '#647063', line: '#dbe1d6', accent: '#4f6f52', card: '#ffffff' },
      encre: { name: 'Encre (sombre)', bg: '#111110', text: '#ecebe8', muted: '#9a978f', line: '#2a2926', accent: '#d4a373', card: '#191917' },
    },
    fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500&display=swap',
    css: (p) => `
:root{--bg:${p.bg};--text:${p.text};--muted:${p.muted};--line:${p.line};--accent:${p.accent};--card:${p.card}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font:17px/1.7 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-color:var(--accent);text-underline-offset:4px}
a:hover{color:var(--accent)}
.wrap{max-width:760px;margin:0 auto;padding:0 28px}
header.site{display:flex;justify-content:space-between;align-items:center;padding:28px 0;font-size:14px}
header.site .mark{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:18px;text-decoration:none}
nav a{margin-left:22px;text-decoration:none;color:var(--muted);letter-spacing:.04em}
nav a:hover{color:var(--text)}
.hero{padding:90px 0 70px;border-bottom:1px solid var(--line)}
.hero .avatar{width:84px;height:84px;border-radius:50%;object-fit:cover;margin-bottom:28px;display:block;filter:grayscale(.15)}
.hero .initials{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);font-family:Fraunces,serif;font-size:28px;margin-bottom:28px}
h1{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:clamp(40px,7vw,64px);line-height:1.08;margin:0 0 18px;letter-spacing:-.02em}
h1 em{font-style:italic;color:var(--accent)}
.hero .title{font-size:20px;color:var(--muted);margin:0}
.hero .meta{margin-top:26px;font-size:14px;color:var(--muted);display:flex;gap:18px;flex-wrap:wrap}
section{padding:70px 0;border-bottom:1px solid var(--line)}
h2{font-family:Inter,sans-serif;font-size:13px;font-weight:500;text-transform:uppercase;letter-spacing:.18em;color:var(--muted);margin:0 0 34px}
h2::before{content:attr(data-n);color:var(--accent);margin-right:14px}
.about p{font-family:Fraunces,Georgia,serif;font-size:24px;line-height:1.5;margin:0 0 1em}
.skills{display:flex;flex-wrap:wrap;gap:8px 22px;list-style:none;padding:0;margin:30px 0 0;font-size:15px;color:var(--muted)}
.skills li::before{content:'—';margin-right:8px;color:var(--accent)}
.project{display:grid;grid-template-columns:1fr;gap:14px;padding:30px 0;border-top:1px solid var(--line)}
.project:first-of-type{border-top:none;padding-top:0}
.project img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:4px;background:var(--card)}
.project h3{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:28px;margin:0}
.project p{margin:0;color:var(--muted)}
.project .tags{font-size:13px;color:var(--muted);letter-spacing:.04em}
.project .tags span+span::before{content:' · '}
.links{display:flex;gap:22px;font-size:15px}
.links a::after{content:' →';color:var(--accent)}
.timeline{list-style:none;padding:0;margin:0}
.timeline li{display:grid;grid-template-columns:150px 1fr;gap:24px;padding:18px 0;border-top:1px solid var(--line)}
.timeline li:first-child{border-top:none;padding-top:0}
.timeline .period{color:var(--muted);font-size:14px;padding-top:3px}
.timeline b{font-weight:500}
.timeline .place{color:var(--muted)}
.timeline p{margin:6px 0 0;color:var(--muted);font-size:15px}
.contact p{font-size:18px;color:var(--muted);margin:0 0 24px}
.contact .mail{font-family:Fraunces,Georgia,serif;font-size:clamp(26px,5vw,42px);text-decoration:underline;text-decoration-thickness:1px}
.contact .social{display:flex;gap:22px;margin-top:30px;font-size:15px;flex-wrap:wrap}
footer{padding:40px 0 60px;font-size:13px;color:var(--muted)}
.js .reveal{opacity:0;transform:translateY(14px);transition:opacity .8s ease,transform .8s ease}
.js .reveal.in{opacity:1;transform:none}
@media (max-width:640px){nav{display:none}.timeline li{grid-template-columns:1fr;gap:4px}.hero{padding:60px 0 50px}section{padding:54px 0}}
@media (prefers-reduced-motion:reduce){.js .reveal{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
`,
    html: (d, img) => {
      const nav = navItems(d);
      let n = 0;
      const num = () => String(++n).padStart(2, '0');
      const [first, ...rest] = String(d.name || 'Ton nom').split(' ');
      return `
<div class="wrap">
  <header class="site">
    <a class="mark" href="#top">${esc(d.name || 'Portfolio')}</a>
    <nav>${nav.map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}</nav>
  </header>
  <div class="hero reveal" id="top">
    ${d.avatar ? `<img class="avatar" src="${img(d.avatar)}" alt="Photo de ${esc(d.name)}">` : `<div class="initials">${esc(initials(d.name))}</div>`}
    <h1>${esc(first)} <em>${esc(rest.join(' '))}</em></h1>
    <p class="title">${esc(d.title)}</p>
    <div class="meta">${d.location ? `<span>${esc(d.location)}</span>` : ''}${d.available ? `<span>● ${esc(d.available)}</span>` : ''}</div>
  </div>
  ${d.sections.about ? `<section class="about reveal" id="apropos"><h2 data-n="${num()}">À propos</h2>${nl2p(d.bio)}
    ${d.sections.skills && tags(d.skills).length ? `<ul class="skills">${tags(d.skills).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</section>` : ''}
  ${d.sections.projects && d.projects.length ? `<section id="projets"><h2 data-n="${num()}">Projets</h2>
    ${d.projects.map((p) => `<article class="project reveal">
      ${p.image ? `<img src="${img(p.image)}" alt="Aperçu de ${esc(p.title)}" loading="lazy">` : ''}
      <h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      ${tags(p.tags).length ? `<div class="tags">${tags(p.tags).map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="links">${p.site ? `<a href="${esc(safeUrl(p.site))}" target="_blank" rel="noopener">Voir le site</a>` : ''}${p.repo ? `<a href="${esc(safeUrl(p.repo))}" target="_blank" rel="noopener">Code source</a>` : ''}</div>
    </article>`).join('')}</section>` : ''}
  ${d.sections.parcours && d.experiences.length ? `<section class="reveal" id="parcours"><h2 data-n="${num()}">Parcours</h2><ul class="timeline">
    ${d.experiences.map((e) => `<li><span class="period">${esc(e.period)}</span><div><b>${esc(e.title)}</b>${e.place ? ` <span class="place">— ${esc(e.place)}</span>` : ''}${e.desc ? `<p>${esc(e.desc)}</p>` : ''}</div></li>`).join('')}
  </ul></section>` : ''}
  ${d.sections.contact ? `<section class="contact reveal" id="contact"><h2 data-n="${num()}">Contact</h2>
    <p>${esc(d.contactText)}</p>
    ${d.email ? `<a class="mail" href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : ''}
    <div class="social">${d.links.filter((l) => l.url).map((l) => `<a href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.label || l.url)}</a>`).join('')}</div>
  </section>` : ''}
  <footer>© ${new Date().getFullYear()} ${esc(d.name)}</footer>
</div>${reveal}`;
    },
  };

  // =====================================================================
  // Thème 2 : Pastel doux / kawaii
  // =====================================================================
  const kawaii = {
    id: 'kawaii',
    name: 'Pastel kawaii',
    palettes: {
      fraise: { name: 'Fraise 🍓', bg: '#fff5f8', bg2: '#ffe3ec', text: '#4a3540', muted: '#8c6f7c', accent: '#ff6b9d', accent2: '#ffc2d6', card: '#ffffff', sticker: '#fff0b3' },
      menthe: { name: 'Menthe 🌿', bg: '#f2fbf5', bg2: '#d8f3dc', text: '#2f4637', muted: '#68806f', accent: '#40a372', accent2: '#b7e4c7', card: '#ffffff', sticker: '#ffe8cc' },
      lavande: { name: 'Lavande 🪻', bg: '#f7f5ff', bg2: '#e9e3ff', text: '#3d3556', muted: '#7a7196', accent: '#8b5cf6', accent2: '#d6c9ff', card: '#ffffff', sticker: '#d9f5ff' },
      peche: { name: 'Pêche 🍑', bg: '#fff8f1', bg2: '#ffe5cc', text: '#4d3a2c', muted: '#8f725d', accent: '#ff8a4c', accent2: '#ffd0b0', card: '#ffffff', sticker: '#e3f6ff' },
    },
    fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap',
    css: (p) => `
:root{--bg:${p.bg};--bg2:${p.bg2};--text:${p.text};--muted:${p.muted};--accent:${p.accent};--accent2:${p.accent2};--card:${p.card};--sticker:${p.sticker}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font:17px/1.65 Nunito,system-ui,sans-serif;overflow-x:hidden}
a{color:var(--accent);font-weight:700}
.shapes{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
.shapes span{position:absolute;border-radius:50%;background:var(--accent2);opacity:.55;animation:float 9s ease-in-out infinite}
.shapes span:nth-child(1){width:140px;height:140px;top:8%;left:-40px}
.shapes span:nth-child(2){width:70px;height:70px;top:60%;right:6%;animation-delay:-3s;background:var(--sticker)}
.shapes span:nth-child(3){width:26px;height:26px;top:30%;right:20%;animation-delay:-5s}
.shapes span:nth-child(4){width:46px;height:46px;bottom:10%;left:12%;animation-delay:-2s;background:var(--sticker)}
@keyframes float{50%{transform:translateY(-22px) rotate(8deg)}}
main{position:relative;z-index:1;max-width:1040px;margin:0 auto;padding:0 22px 40px}
nav{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;padding:22px 0}
nav a{font-family:Fredoka,sans-serif;font-weight:600;text-decoration:none;color:var(--text);background:var(--card);padding:8px 18px;border-radius:999px;box-shadow:0 4px 0 var(--accent2);transition:transform .15s}
nav a:hover{transform:translateY(-3px)}
.hero{display:grid;grid-template-columns:auto 1fr;gap:42px;align-items:center;background:var(--bg2);border-radius:40px;padding:48px;margin:10px 0 60px;position:relative}
.hero::after{content:'✨';position:absolute;top:18px;right:28px;font-size:30px;animation:float 4s ease-in-out infinite}
.blob{width:190px;height:190px;border-radius:42% 58% 55% 45%/52% 44% 56% 48%;overflow:hidden;background:var(--accent);border:6px solid var(--card);box-shadow:0 10px 0 var(--accent2);animation:morph 8s ease-in-out infinite;display:grid;place-items:center}
.blob img{width:100%;height:100%;object-fit:cover}
.blob .ini{font-family:Fredoka,sans-serif;font-size:64px;color:#fff;font-weight:700}
@keyframes morph{50%{border-radius:58% 42% 45% 55%/44% 56% 48% 52%}}
.hello{display:inline-block;font-family:Fredoka,sans-serif;background:var(--sticker);padding:4px 14px;border-radius:999px;transform:rotate(-3deg);font-weight:600;margin-bottom:10px}
h1{font-family:Fredoka,sans-serif;font-weight:700;font-size:clamp(36px,6vw,58px);line-height:1.05;margin:0 0 8px}
h1 span{color:var(--accent)}
.hero .title{font-size:20px;margin:0;color:var(--muted);font-weight:600}
.hero .meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.pill{background:var(--card);border-radius:999px;padding:5px 14px;font-size:14px;font-weight:700}
section{margin:0 0 64px}
h2{font-family:Fredoka,sans-serif;font-size:32px;margin:0 0 24px;display:inline-flex;align-items:center;gap:12px}
h2 .em{display:grid;place-items:center;width:52px;height:52px;border-radius:18px;background:var(--card);box-shadow:0 5px 0 var(--accent2);font-size:26px;transform:rotate(-6deg)}
.card{background:var(--card);border-radius:30px;padding:30px;box-shadow:0 8px 0 var(--accent2)}
.about .card p{margin:0 0 1em}.about .card p:last-of-type{margin-bottom:0}
.stickers{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;list-style:none;padding:0}
.stickers li{background:var(--sticker);padding:6px 16px;border-radius:14px;font-weight:700;font-size:15px;transform:rotate(var(--r,0deg));box-shadow:0 3px 0 rgba(0,0,0,.06)}
.stickers li:nth-child(3n){--r:-3deg;background:var(--accent2)}.stickers li:nth-child(3n+1){--r:2deg}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:24px}
.proj{background:var(--card);border-radius:30px;overflow:hidden;box-shadow:0 8px 0 var(--accent2);transition:transform .2s cubic-bezier(.34,1.56,.64,1),box-shadow .2s;display:flex;flex-direction:column}
.proj:hover{transform:translateY(-6px) rotate(-.6deg);box-shadow:0 14px 0 var(--accent2)}
.proj img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.proj .ph{aspect-ratio:16/10;display:grid;place-items:center;font-size:54px;background:var(--bg2)}
.proj .body{padding:22px 24px 24px;display:flex;flex-direction:column;gap:10px;flex:1}
.proj h3{font-family:Fredoka,sans-serif;font-size:22px;margin:0}
.proj p{margin:0;color:var(--muted)}
.proj .tags{display:flex;flex-wrap:wrap;gap:6px}
.proj .tags span{font-size:12px;font-weight:700;background:var(--bg2);border-radius:999px;padding:3px 10px}
.proj .links{display:flex;gap:10px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
.btn{display:inline-block;text-decoration:none;background:var(--accent);color:#fff;padding:9px 18px;border-radius:999px;font-family:Fredoka,sans-serif;font-weight:600;box-shadow:0 4px 0 rgba(0,0,0,.15);transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.soft{background:var(--bg2);color:var(--text)}
.bubbles{list-style:none;padding:0;margin:0;display:grid;gap:16px;position:relative}
.bubbles li{background:var(--card);border-radius:24px;padding:18px 22px 18px 64px;position:relative;box-shadow:0 6px 0 var(--accent2)}
.bubbles li::before{content:'';position:absolute;left:24px;top:24px;width:18px;height:18px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 6px var(--accent2)}
.bubbles .period{font-size:13px;font-weight:700;color:var(--accent)}
.bubbles b{font-family:Fredoka,sans-serif;font-size:19px;display:block}
.bubbles .place{color:var(--muted);font-weight:600}
.bubbles p{margin:6px 0 0;color:var(--muted)}
.contact .card{text-align:center;background:var(--bg2);padding:46px 30px}
.contact .card p{font-size:19px;margin:0 0 22px}
.contact .social{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:22px}
footer{text-align:center;color:var(--muted);font-size:14px;padding:10px 0 30px;position:relative;z-index:1}
.js .reveal{opacity:0;transform:translateY(24px) scale(.98);transition:opacity .6s ease,transform .6s cubic-bezier(.34,1.56,.64,1)}
.js .reveal.in{opacity:1;transform:none}
@media (max-width:720px){.hero{grid-template-columns:1fr;text-align:center;padding:36px 24px;justify-items:center}.hero .meta{justify-content:center}.blob{width:150px;height:150px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.js .reveal{opacity:1;transform:none;transition:none}}
`,
    html: (d, img) => {
      const nav = navItems(d);
      const emojis = ['🌸', '🎀', '⭐', '🍡', '🧸', '🌈'];
      const [first, ...rest] = String(d.name || 'Ton nom').split(' ');
      return `
<div class="shapes" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
<main>
  ${nav.length ? `<nav>${nav.map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}</nav>` : ''}
  <div class="hero reveal" id="top">
    <div class="blob">${d.avatar ? `<img src="${img(d.avatar)}" alt="Photo de ${esc(d.name)}">` : `<span class="ini">${esc(initials(d.name))}</span>`}</div>
    <div>
      <span class="hello">Coucou, moi c’est 👋</span>
      <h1>${esc(first)} <span>${esc(rest.join(' '))}</span></h1>
      <p class="title">${esc(d.title)}</p>
      <div class="meta">${d.location ? `<span class="pill">📍 ${esc(d.location)}</span>` : ''}${d.available ? `<span class="pill">🟢 ${esc(d.available)}</span>` : ''}</div>
    </div>
  </div>
  ${d.sections.about ? `<section class="about reveal" id="apropos"><h2><span class="em">🌸</span>À propos</h2><div class="card">${nl2p(d.bio)}
    ${d.sections.skills && tags(d.skills).length ? `<ul class="stickers">${tags(d.skills).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</div></section>` : ''}
  ${d.sections.projects && d.projects.length ? `<section id="projets"><h2 class="reveal"><span class="em">🎀</span>Mes projets</h2><div class="grid">
    ${d.projects.map((p, i) => `<article class="proj reveal">
      ${p.image ? `<img src="${img(p.image)}" alt="Aperçu de ${esc(p.title)}" loading="lazy">` : `<div class="ph">${emojis[i % emojis.length]}</div>`}
      <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      ${tags(p.tags).length ? `<div class="tags">${tags(p.tags).map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="links">${p.site ? `<a class="btn" href="${esc(safeUrl(p.site))}" target="_blank" rel="noopener">Voir le site ✨</a>` : ''}${p.repo ? `<a class="btn soft" href="${esc(safeUrl(p.repo))}" target="_blank" rel="noopener">Code</a>` : ''}</div></div>
    </article>`).join('')}</div></section>` : ''}
  ${d.sections.parcours && d.experiences.length ? `<section class="reveal" id="parcours"><h2><span class="em">⭐</span>Parcours</h2><ul class="bubbles">
    ${d.experiences.map((e) => `<li><span class="period">${esc(e.period)}</span><b>${esc(e.title)}</b>${e.place ? `<span class="place">${esc(e.place)}</span>` : ''}${e.desc ? `<p>${esc(e.desc)}</p>` : ''}</li>`).join('')}
  </ul></section>` : ''}
  ${d.sections.contact ? `<section class="contact reveal" id="contact"><h2><span class="em">💌</span>On discute ?</h2><div class="card">
    <p>${esc(d.contactText)}</p>
    ${d.email ? `<a class="btn" href="mailto:${esc(d.email)}">✉️ ${esc(d.email)}</a>` : ''}
    <div class="social">${d.links.filter((l) => l.url).map((l) => `<a class="btn soft" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.label || l.url)}</a>`).join('')}</div>
  </div></section>` : ''}
</main>
<footer>Fait avec 💖 par ${esc(d.name)} · ${new Date().getFullYear()}</footer>${reveal}`;
    },
  };

  F.THEMES = { minimal, kawaii };

  /**
   * Construit la page complète.
   * mode 'preview' : CSS et images intégrées (pour l'aperçu)
   * mode 'export'  : CSS dans style.css et images dans assets/
   */
  F.buildSite = function (d, mode) {
    const theme = F.THEMES[d.theme] || minimal;
    const palette = theme.palettes[d.palette] || Object.values(theme.palettes)[0];
    const assets = [];
    const img = (src) => {
      if (mode !== 'export' || !String(src).startsWith('data:')) return esc(src);
      const m = /^data:image\/(\w+)/.exec(src);
      const ext = m ? m[1].replace('jpeg', 'jpg') : 'png';
      const found = assets.find((a) => a.src === src);
      if (found) return found.path;
      const path = `assets/image-${assets.length + 1}.${ext}`;
      assets.push({ src, path });
      return path;
    };
    const body = theme.html(d, img);
    const css = theme.css(palette).trim();
    const title = esc(`${d.name || 'Portfolio'}${d.title ? ' — ' + d.title : ''}`);
    const head = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(d.title)}${d.location ? ' · ' + esc(d.location) : ''}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${theme.fonts}" rel="stylesheet">
${mode === 'export' ? '<link rel="stylesheet" href="style.css">' : `<style>${css}</style>`}
</head>
<body>`;
    return { html: `${head}${body}\n</body>\n</html>\n`, css, assets };
  };
})(window.Folio);
