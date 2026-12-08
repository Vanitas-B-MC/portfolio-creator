/*
 * Éditeur : formulaire, aperçu en direct, images, sauvegarde et export.
 */
(function (F) {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const STORE_KEY = 'folio-generateur-projet';

  const EXAMPLE = {
    theme: 'minimal',
    palette: 'ivoire',
    name: 'Camille Martin',
    title: 'Développeuse web front-end',
    location: 'Lyon, France',
    available: 'Disponible pour une alternance',
    avatar: '',
    bio: 'Je conçois des interfaces web simples, accessibles et agréables à utiliser.\n\nAprès une formation en développement, je travaille surtout avec JavaScript et React, avec une attention particulière portée au détail et à la performance.',
    skills: 'JavaScript, React, HTML, CSS, Figma, Git, Accessibilité',
    projects: [
      { title: 'Météo douce', desc: 'Application météo minimaliste avec prévisions sur 7 jours et thème qui change selon le temps.', tags: 'JavaScript, API, CSS', image: '', repo: 'https://github.com/', site: '' },
      { title: 'Carnet de recettes', desc: 'Site de recettes avec recherche par ingrédient, liste de courses et mode hors ligne.', tags: 'React, PWA', image: '', repo: 'https://github.com/', site: 'https://example.com' },
      { title: 'Refonte d’un site associatif', desc: 'Nouvelle maquette et intégration du site d’une association sportive locale.', tags: 'HTML, CSS, Figma', image: '', repo: '', site: 'https://example.com' },
    ],
    experiences: [
      { period: '2025 — aujourd’hui', title: 'Développeuse front-end', place: 'Studio Lumen', desc: 'Intégration de maquettes et création de composants réutilisables.' },
      { period: '2023 — 2025', title: 'Formation en développement web', place: 'Lyon', desc: '' },
    ],
    email: 'camille@example.com',
    contactText: 'Un projet, une question ou simplement envie d’échanger ? Écris-moi.',
    links: [{ label: 'GitHub', url: 'https://github.com/' }, { label: 'LinkedIn', url: 'https://linkedin.com/' }],
    sections: { about: true, skills: true, projects: true, parcours: true, contact: true },
  };
  const EMPTY = {
    ...JSON.parse(JSON.stringify(EXAMPLE)),
    name: '', title: '', location: '', available: '', bio: '', skills: '', projects: [], experiences: [], email: '', contactText: '', links: [],
  };

  let D = load();
  let device = 'desktop';

  // ---------- utilitaires ----------
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (k === 'value') el.value = v;
        else if (k === 'checked') el.checked = !!v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.append(k.nodeType ? k : document.createTextNode(String(k)));
    }
    return el;
  }
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  const slug = (s) => String(s || 'portfolio').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'portfolio';

  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (d && d.sections) return { ...clone(EXAMPLE), ...d, sections: { ...EXAMPLE.sections, ...d.sections } };
    } catch (e) { /* données illisibles */ }
    return clone(EXAMPLE);
  }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(D));
        $('#saveState').textContent = 'Enregistré';
      } catch (e) {
        $('#saveState').textContent = '⚠ Trop lourd pour l’enregistrement auto : exporte le projet';
      }
    }, 400);
  }

  // ---------- aperçu ----------
  let previewTimer = null;
  function preview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      const frame = $('#preview');
      let y = 0;
      try { y = frame.contentWindow.scrollY; } catch (e) { /* pas encore chargé */ }
      const { html } = F.buildSite(D, 'preview');
      // Dans l'aperçu, pas d'animation d'apparition (sinon tout clignote à chaque frappe)
      frame.srcdoc = html.replace('</head>', '<style>.js .reveal{opacity:1!important;transform:none!important;transition:none!important}</style></head>');
      frame.onload = () => { try { frame.contentWindow.scrollTo(0, y); } catch (e) { /* rien */ } };
    }, 120);
  }
  const changed = () => { preview(); save(); $('#saveState').textContent = 'Modification…'; };

  // ---------- images ----------
  function readImage(file, maxW) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) return reject(new Error('Ce fichier n’est pas une image.'));
      const fr = new FileReader();
      fr.onerror = () => reject(new Error('Lecture impossible.'));
      fr.onload = () => {
        const im = new Image();
        im.onerror = () => reject(new Error('Image illisible.'));
        im.onload = () => {
          const scale = Math.min(1, maxW / im.width);
          const c = document.createElement('canvas');
          c.width = Math.round(im.width * scale);
          c.height = Math.round(im.height * scale);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          let url = c.toDataURL('image/webp', 0.85);
          if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.85);
          resolve(url);
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function imageField(label, get, set, maxW) {
    const box = h('div', { class: 'field image-field' });
    const draw = () => {
      box.innerHTML = '';
      const val = get();
      const file = h('input', {
        type: 'file', accept: 'image/*', class: 'sr-only',
        onchange: async (e) => {
          try { set(await readImage(e.target.files[0], maxW)); draw(); changed(); } catch (err) { toast(err.message); }
        },
      });
      box.append(
        h('span', { class: 'label' }, label),
        h('div', { class: 'image-row' },
          val ? h('img', { src: val, alt: '' }) : h('div', { class: 'img-empty' }, '🖼'),
          h('div', { class: 'image-btns' },
            h('label', { class: 'btn small' }, file, val ? 'Changer' : 'Choisir une image'),
            val ? h('button', { class: 'btn small ghost', type: 'button', onclick: () => { set(''); draw(); changed(); } }, 'Retirer') : null)));
    };
    draw();
    return box;
  }

  // ---------- champs ----------
  function field(label, obj, key, opts = {}) {
    const tag = opts.area ? 'textarea' : 'input';
    const input = h(tag, {
      type: opts.type || 'text', placeholder: opts.ph || '', rows: opts.area ? opts.rows || 4 : null, value: obj[key] || '',
      oninput: (e) => { obj[key] = e.target.value; changed(); },
    });
    return h('label', { class: 'field' }, h('span', { class: 'label' }, label), input, opts.hint ? h('small', null, opts.hint) : null);
  }

  // Liste répétable (projets, parcours, liens)
  function repeater(list, make, renderItem, addLabel, rerender) {
    const box = h('div', { class: 'repeater' });
    list.forEach((item, i) => {
      box.append(h('div', { class: 'item' },
        h('div', { class: 'item-head' },
          h('b', null, `#${i + 1}`),
          h('div', { class: 'item-btns' },
            h('button', { type: 'button', class: 'icon', title: 'Monter', disabled: i === 0, onclick: () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; rerender(); changed(); } }, '↑'),
            h('button', { type: 'button', class: 'icon', title: 'Descendre', disabled: i === list.length - 1, onclick: () => { [list[i + 1], list[i]] = [list[i], list[i + 1]]; rerender(); changed(); } }, '↓'),
            h('button', { type: 'button', class: 'icon danger', title: 'Supprimer', onclick: () => { list.splice(i, 1); rerender(); changed(); } }, '✕'))),
        renderItem(item)));
    });
    box.append(h('button', { type: 'button', class: 'btn add', onclick: () => { list.push(make()); rerender(); changed(); } }, `+ ${addLabel}`));
    return box;
  }

  function group(title, open, ...content) {
    return h('details', { class: 'group', open }, h('summary', null, title), h('div', { class: 'group-body' }, content));
  }

  // ---------- formulaire ----------
  function renderForm() {
    const form = $('#form');
    const openState = [...form.querySelectorAll('details')].map((d) => d.open);
    form.innerHTML = '';
    const rerender = () => renderForm();

    const themeCards = h('div', { class: 'themes' }, Object.values(F.THEMES).map((t) => {
      const p = Object.values(t.palettes)[0];
      return h('button', {
        type: 'button', class: `theme-card ${D.theme === t.id ? 'active' : ''}`,
        onclick: () => { D.theme = t.id; D.palette = Object.keys(t.palettes)[0]; rerender(); changed(); },
      }, h('span', { class: `mini mini-${t.id}`, style: `--a:${p.accent};--b:${p.bg};--c:${p.bg2 || p.line}` }, h('i'), h('i'), h('i')), t.name);
    }));
    const theme = F.THEMES[D.theme];
    const swatches = h('div', { class: 'swatches' }, Object.entries(theme.palettes).map(([k, p]) =>
      h('button', {
        type: 'button', class: `swatch ${D.palette === k ? 'active' : ''}`, title: p.name,
        onclick: () => { D.palette = k; rerender(); changed(); },
      }, h('span', { style: `background:${p.bg};border-color:${p.accent}` }, h('i', { style: `background:${p.accent}` })), p.name)));

    const sectionToggles = h('div', { class: 'toggles' }, [['about', 'À propos'], ['skills', 'Compétences'], ['projects', 'Projets'], ['parcours', 'Parcours'], ['contact', 'Contact']].map(([k, l]) =>
      h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: D.sections[k], onchange: (e) => { D.sections[k] = e.target.checked; changed(); } }), h('span', null, l))));

    form.append(
      group('🎨 Apparence', true, h('span', { class: 'label' }, 'Thème'), themeCards, h('span', { class: 'label' }, 'Couleurs'), swatches),
      group('👤 Identité', true,
        field('Nom complet', D, 'name', { ph: 'Prénom Nom' }),
        field('Titre', D, 'title', { ph: 'Ex. Développeur web' }),
        h('div', { class: 'two' }, field('Ville', D, 'location', { ph: 'Ex. Lyon' }), field('Statut', D, 'available', { ph: 'Ex. Disponible pour un stage' })),
        imageField('Photo', () => D.avatar, (v) => { D.avatar = v; }, 500)),
      group('💬 À propos', false,
        field('Présentation', D, 'bio', { area: true, rows: 6, hint: 'Laisse une ligne vide pour changer de paragraphe.' }),
        field('Compétences', D, 'skills', { hint: 'Séparées par des virgules.' })),
      group(`🗂 Projets (${D.projects.length})`, false, repeater(D.projects, () => ({ title: 'Nouveau projet', desc: '', tags: '', image: '', repo: '', site: '' }), (p) => [
        field('Nom', p, 'title'),
        field('Description', p, 'desc', { area: true, rows: 3 }),
        field('Technologies', p, 'tags', { hint: 'Séparées par des virgules.' }),
        h('div', { class: 'two' }, field('Lien du code', p, 'repo', { ph: 'https://github.com/…' }), field('Lien du site', p, 'site', { ph: 'https://…' })),
        imageField('Capture', () => p.image, (v) => { p.image = v; }, 1200),
      ], 'Ajouter un projet', rerender)),
      group(`🧭 Parcours (${D.experiences.length})`, false, repeater(D.experiences, () => ({ period: '', title: '', place: '', desc: '' }), (e) => [
        h('div', { class: 'two' }, field('Période', e, 'period', { ph: '2024 — 2026' }), field('Lieu / entreprise', e, 'place')),
        field('Intitulé', e, 'title', { ph: 'Ex. BTS, stage, emploi…' }),
        field('Détails', e, 'desc', { area: true, rows: 2 }),
      ], 'Ajouter une étape', rerender)),
      group('✉️ Contact', false,
        field('Phrase d’accroche', D, 'contactText', { area: true, rows: 2 }),
        field('Adresse e-mail', D, 'email', { type: 'email' }),
        h('span', { class: 'label' }, 'Liens (réseaux, CV…)'),
        repeater(D.links, () => ({ label: '', url: '' }), (l) => [h('div', { class: 'two' }, field('Nom', l, 'label', { ph: 'GitHub' }), field('Adresse', l, 'url', { ph: 'https://…' }))], 'Ajouter un lien', rerender)),
      group('🧩 Sections affichées', false, sectionToggles));

    // Garde ouverts les groupes que l'utilisateur avait ouverts
    if (openState.length) form.querySelectorAll('details').forEach((d, i) => { if (openState[i] != null) d.open = openState[i]; });
  }

  // ---------- export ----------
  function download(blob, name) {
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function dataUrlBytes(url) {
    const bin = atob(url.split(',')[1]);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function exportZip() {
    const { html, css, assets } = F.buildSite(D, 'export');
    const readme = `# Portfolio de ${D.name || '…'}\n\nSite généré avec Folio.\n\n## Mettre en ligne avec GitHub Pages\n\n1. Crée un dépôt GitHub et envoie-y tous ces fichiers.\n2. Dans le dépôt : Settings → Pages → branche \`main\`, dossier \`/root\`.\n3. Le site sera visible quelques minutes plus tard.\n\nPour modifier le contenu, réimporte \`folio-projet.json\` dans le générateur.\n`;
    const files = [
      { name: 'index.html', data: html },
      { name: 'style.css', data: css + '\n' },
      { name: 'README.md', data: readme },
      { name: 'folio-projet.json', data: JSON.stringify(D, null, 2) },
      ...assets.map((a) => ({ name: a.path, data: dataUrlBytes(a.src) })),
    ];
    download(F.makeZip(files), `${slug(D.name)}-portfolio.zip`);
    toast('Site téléchargé !');
  }

  function exportJson() {
    download(new Blob([JSON.stringify(D, null, 2)], { type: 'application/json' }), `${slug(D.name)}-folio.json`);
  }

  function importJson(file) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result);
        if (!d || typeof d !== 'object' || !('name' in d)) throw new Error();
        D = { ...clone(EMPTY), ...d, sections: { ...EXAMPLE.sections, ...(d.sections || {}) } };
        renderForm();
        changed();
        toast('Projet importé.');
      } catch (e) {
        toast('Fichier invalide.');
      }
    };
    fr.readAsText(file);
  }

  function setDevice(d) {
    device = d;
    $('#frameWrap').className = `frame-wrap ${d}`;
    document.querySelectorAll('[data-device]').forEach((b) => b.classList.toggle('active', b.dataset.device === d));
  }

  // ---------- démarrage ----------
  document.addEventListener('DOMContentLoaded', () => {
    renderForm();
    preview();
    $('#btnZip').addEventListener('click', exportZip);
    $('#btnJson').addEventListener('click', exportJson);
    $('#fileJson').addEventListener('change', (e) => { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; });
    $('#btnExample').addEventListener('click', () => { if (confirm('Remplacer ton contenu par l’exemple ?')) { D = clone(EXAMPLE); renderForm(); changed(); } });
    $('#btnClear').addEventListener('click', () => { if (confirm('Tout effacer pour repartir de zéro ?')) { D = clone(EMPTY); renderForm(); changed(); } });
    $('#btnOpen').addEventListener('click', () => {
      const w = window.open('', '_blank');
      if (!w) return toast('Autorise les fenêtres pop-up pour ouvrir l’aperçu.');
      w.document.write(F.buildSite(D, 'preview').html);
      w.document.close();
    });
    document.querySelectorAll('[data-device]').forEach((b) => b.addEventListener('click', () => setDevice(b.dataset.device)));
    $('#togglePreview').addEventListener('click', () => document.body.classList.toggle('show-preview'));
    setDevice(device);
  });
})(window.Folio);
