/* v4-poster — risograph print run. canonical wiring per SHARED.md;
   cat sticker + paw trail live OUTSIDE pageInit (persistent chrome of the print shop). */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const SHOT = typeof navigator !== 'undefined' && (Boolean(navigator.webdriver) || /[?&]shot\b/.test(location.search));
if (SHOT) document.documentElement.classList.add('shot');

const TITLES  = { 'index.html': 'shivam.dev — home',
                  'work.html':  'shivam.dev — work',
                  'contact.html':'shivam.dev — say hi' };

/* ---------- gentle reveal (scoped, fresh per init) ---------- */
let revealIO = null;
function initReveals(scope) {
  const els = scope.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (SHOT) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  if (revealIO) revealIO.disconnect();
  revealIO = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }, { threshold: 0.15 });
  els.forEach((el) => revealIO.observe(el));
}

/* ---------- proof-sheet filter: tape bins, 200ms fold, empty bin state ---------- */
let filterTick = 0;
function initProofs(scope) {
  const binsRow = scope.querySelector('[data-bins]');
  const grid = scope.querySelector('[data-proofs]');
  if (!binsRow || !grid || binsRow.dataset.bound) return;
  binsRow.dataset.bound = '1';
  const empty = scope.querySelector('[data-bin-empty]');
  const proofs = Array.from(scope.querySelectorAll('.proof'));
  const bins = Array.from(binsRow.querySelectorAll('.bin'));

  bins.forEach((bin) => bin.addEventListener('click', () => {
    const tick = ++filterTick;
    bins.forEach((b) => {
      const on = b === bin;
      b.classList.toggle('is-on', on);
      if (on) b.setAttribute('aria-pressed', 'true'); else b.removeAttribute('aria-pressed');
    });
    const f = bin.dataset.filter;
    let visible = 0;
    proofs.forEach((p) => {
      const mine = (p.dataset.bins || '').split(' ').filter(Boolean);
      const show = f === 'all' || mine.indexOf(f) !== -1;
      if (show) {
        visible++;
        p.classList.remove('folded');
        if (p.hidden) {
          p.hidden = false;
          requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove('folded')));
        }
      } else if (!p.hidden) {
        p.classList.add('folded');
        setTimeout(() => { if (tick === filterTick) p.hidden = true; }, 210);
      }
    });
    if (empty) empty.hidden = visible !== 0;
  }));
}

/* ---------- editable portfolio data: all visitor-facing copy comes from portfolio-data.js ---------- */
function renderPortfolio(scope) {
  const data = window.PORTFOLIO;
  if (!data) {
    console.error('portfolio-data.js did not load; check the script tag on this page.');
    return;
  }
  const profile = data.profile;
  const putText = (selector, value) => {
    scope.querySelectorAll(selector).forEach((el) => { el.textContent = value || ''; });
  };
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const safeHref = (value) => {
    if (!value) return '';
    try {
      const url = new URL(value, location.href);
      return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? url.href : '';
    } catch (error) {
      return '';
    }
  };
  const safeImageSrc = (value) => {
    if (!value) return '';
    try {
      const url = new URL(value, location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch (error) {
      return '';
    }
  };
  const appendTags = (parent, tags) => {
    if (!tags || !tags.length) return;
    const row = make('p', 'tag-row');
    tags.forEach((text) => row.appendChild(make('span', 'tag', '[' + text + ']')));
    parent.appendChild(row);
  };

  putText('[data-profile-first]', profile.firstName);
  putText('[data-profile-last]', profile.lastName);
  putText('[data-profile-title]', profile.title);
  putText('[data-profile-location]', profile.location);
  putText('[data-profile-availability]', profile.availability);
  scope.querySelectorAll('[data-profile-bio]').forEach((bio) => {
    bio.replaceChildren();
    const paragraphs = Array.isArray(profile.bio) ? profile.bio : [profile.bio];
    paragraphs.forEach((item) => {
      const paragraph = make('p');
      if (item && typeof item === 'object' && item.emphasis) {
        paragraph.appendChild(make('strong', '', item.emphasis));
      } else {
        paragraph.textContent = item || '';
      }
      bio.appendChild(paragraph);
    });
  });
  scope.querySelectorAll('[data-profile-activity]').forEach((panel) => {
    panel.replaceChildren();
    const activities = profile.activity || [];
    panel.hidden = activities.length === 0;
    activities.forEach((activity) => {
      const href = safeHref(activity.url);
      const imageSrc = safeImageSrc(activity.image);
      if (!activity.label || !href) {
        console.error('Coding activity entries need a label and a valid URL.');
        return;
      }
      if (activity.image && !imageSrc) {
        console.error('Invalid coding activity image URL for "' + activity.label + '".');
      }
      const card = make('section', 'activity-card');
      const heading = make('h3', 'activity-title', activity.label);
      const link = make('a', 'activity-link', 'view profile ↗');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      card.append(heading, link);
      if (imageSrc) {
        const chart = make('img', 'activity-chart');
        chart.src = imageSrc;
        chart.alt = activity.alt || activity.label;
        chart.loading = 'lazy';
        chart.decoding = 'async';
        chart.addEventListener('error', () => {
          chart.hidden = true;
          console.error('Unable to load coding activity image for "' + activity.label + '": ' + imageSrc);
        }, { once: true });
        card.appendChild(chart);
      }
      panel.appendChild(card);
    });
    panel.hidden = panel.childElementCount === 0;
  });
  putText('[data-profile-name]', [profile.firstName, profile.lastName].filter(Boolean).join(' '));
  putText('[data-copyright-year]', data.year || new Date().getFullYear());
  document.title = 'shivam.dev — ' + (location.pathname.endsWith('work.html') ? 'work' : location.pathname.endsWith('contact.html') ? 'say hi' : 'home');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = [profile.firstName, profile.lastName, '—', profile.title, profile.location].filter(Boolean).join(' ');

  scope.querySelectorAll('[data-skills]').forEach((track) => {
    track.replaceChildren();
    for (let copy = 0; copy < 3; copy++) {
      const run = make('div', 'marquee-run');
      if (copy > 0) run.setAttribute('aria-hidden', 'true');
      (data.skills || []).forEach((skill, index) => {
        if (index) run.appendChild(make('span', 'mq-sep', '●'));
        run.appendChild(make('span', 'mq-item', skill));
      });
      track.appendChild(run);
    }
  });

  scope.querySelectorAll('[data-education]').forEach((list) => {
    list.replaceChildren();
    (data.education || []).forEach((item) => {
      const row = make('div', 'print-row');
      row.appendChild(make('span', 'star', '●')).setAttribute('aria-hidden', 'true');
      const details = make('div');
      details.append(make('strong', 'row-name', item.name), make('span', 'row-sub', item.detail));
      row.appendChild(details);
      list.appendChild(row);
    });
  });

  scope.querySelectorAll('[data-open-source]').forEach((list) => {
    list.replaceChildren();
    (data.openSource || []).forEach((item) => {
      const row = make('div', 'print-row');
      row.appendChild(make('span', 'star', '★')).setAttribute('aria-hidden', 'true');
      const details = make('div');
      const name = make(item.url ? 'a' : 'strong', 'row-name', item.name);
      if (item.url && safeHref(item.url)) {
        name.href = safeHref(item.url);
        name.target = '_blank';
        name.rel = 'noopener noreferrer';
      }
      details.append(name, make('span', 'row-sub', item.detail));
      if (item.description) details.appendChild(make('span', 'row-note', item.description));
      row.appendChild(details);
      list.appendChild(row);
    });
  });

  scope.querySelectorAll('[data-hackathons]').forEach((list) => {
    list.replaceChildren();
    (data.hackathons || []).forEach((item) => {
      const row = make('div', 'print-row');
      row.appendChild(make('span', 'star', '★')).setAttribute('aria-hidden', 'true');
      const details = make('div');
      details.append(make('strong', 'row-name', item.name), make('span', 'row-sub', item.result));
      if (item.description) details.appendChild(make('span', 'row-note', item.description));
      row.appendChild(details);
      list.appendChild(row);
    });
  });

  scope.querySelectorAll('[data-posts]').forEach((list) => {
    list.replaceChildren();
    (data.posts || []).forEach((post) => {
      const row = make('div', 'curr-row');
      row.append(make('span', 'curr-label', 'currency:'), make('span', 'curr-date', '[' + post.date + ']'));
      const href = safeHref(post.url);
      const title = make(href ? 'a' : 'span', 'curr-title', post.title);
      if (href) {
        title.href = href;
        title.target = '_blank';
        title.rel = 'noopener noreferrer';
      }
      row.appendChild(title);
      list.appendChild(row);
    });
  });

  const projectGrid = scope.querySelector('[data-proofs]');
  const binsRow = scope.querySelector('[data-bins]');
  if (projectGrid && binsRow) {
    projectGrid.replaceChildren();
    binsRow.replaceChildren();
    const projects = data.projects || [];
    const categories = Array.from(new Set(projects.flatMap((project) => project.categories || [])));
    ['all', ...categories].forEach((category, index) => {
      const button = make('button', 'bin' + (index === 0 ? ' is-on' : ''), '[' + category + ']');
      button.type = 'button';
      button.dataset.filter = category;
      button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      binsRow.appendChild(button);
    });
    projects.forEach((project, index) => {
      const card = make('article', 'proof' + (index % 6 === 2 || index % 6 === 5 ? ' wide' : ''));
      card.dataset.bins = (project.categories || []).join(' ');
      const title = make('h3', 'p-name', project.name);
      const description = make('p', 'desc', project.description);
      const imageSrc = safeImageSrc(project.image);
      let imageFrame = null;
      if (project.image && !imageSrc) {
        console.error('Invalid project image URL for "' + project.name + '".');
      } else if (imageSrc) {
        imageFrame = make('figure', 'proof-image');
        const image = make('img');
        image.src = imageSrc;
        image.alt = project.name + ' project screenshot';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.addEventListener('error', () => {
          imageFrame.hidden = true;
          console.error('Unable to load project image for "' + project.name + '": ' + imageSrc);
        }, { once: true });
        const art = project.name === 'Higanbana';
        if (art || project.name === 'French Flash Cards') {
          const preview = make('button','inspect-shot');
          preview.type = 'button';
          const caption = art ? 'play artwork' : 'try a card';
          preview.setAttribute('aria-label', caption + ' — ' + project.name);
          preview.append(image,make('span','inspect-tag',caption));
          if (art) preview.dataset.openArt = '';
          else preview.onclick = () => inspectProject(project, image);
          imageFrame.appendChild(preview);
        } else {
          imageFrame.appendChild(image);
        }
      }
      if (card.classList.contains('wide')) {
        card.append(title);
        appendTags(card, project.tags);
        const body = make('div', 'proof-body');
        if (imageFrame) body.appendChild(imageFrame);
        body.appendChild(description);
        card.appendChild(body);
      } else {
        card.appendChild(title);
        if (imageFrame) card.appendChild(imageFrame);
        card.appendChild(description);
        appendTags(card, project.tags);
      }
      if (project.stars) {
        const stars = make('span', 'star-mark', '★ ' + project.stars);
        if (index < 3) {
          const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          ellipse.setAttribute('viewBox', '0 0 90 32');
          ellipse.setAttribute('aria-hidden', 'true');
          const shape = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
          shape.setAttribute('cx', '45'); shape.setAttribute('cy', '16');
          shape.setAttribute('rx', '42'); shape.setAttribute('ry', '12.5');
          shape.setAttribute('fill', 'none'); shape.setAttribute('stroke', '#e23826');
          shape.setAttribute('stroke-width', '2.5'); shape.setAttribute('transform', 'rotate(-3 45 16)');
          ellipse.appendChild(shape); stars.appendChild(ellipse);
        }
        (card.querySelector('.proof-body') || card).appendChild(stars);
      }
      const links = make('div', 'project-links');
      [['live demo', project.name === 'Higanbana' ? '' : project.live], ['github', project.github]].forEach(([label, value]) => {
        const href = safeHref(value);
        if (!href) return;
        const link = make('a', '', label + ' ↗');
        link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer';
        links.appendChild(link);
      });
      if (links.childElementCount) (card.querySelector('.proof-body') || card).appendChild(links);
      if (project.note) card.appendChild(make('span', 'red-note', '— ' + project.note));
      projectGrid.appendChild(card);
    });
    const empty = scope.querySelector('[data-bin-empty]');
    if (empty) empty.hidden = projects.length > 0;
  }

  scope.querySelectorAll('[data-contact-links]').forEach((nav) => {
    nav.replaceChildren();
    const entries = [...(data.links.social || [])];
    if (data.links.email) entries.push({ label: data.links.email, url: 'mailto:' + data.links.email });
    if (data.links.resume) entries.push({ label: 'resume.pdf', url: data.links.resume });
    entries.forEach((item) => {
      const href = safeHref(item.url);
      if (!href) return;
      const link = make('a', 'card-link', item.label);
      link.href = href;
      if (/^https?:/.test(href)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 18 18'); icon.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M3 15 15 3M6 3h9v9'); path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor'); path.setAttribute('stroke-width', '2.5');
      icon.appendChild(path); link.prepend(icon); nav.appendChild(link);
    });
  });
  scope.querySelectorAll('[data-contact-cta]').forEach((link) => {
    if (data.links.email) link.href = 'mailto:' + data.links.email;
    else link.hidden = true;
  });
}

/* ---------- per-page init: exactly one idempotent entry ---------- */
function pageInit(scope) {
  renderPortfolio(scope);
  initReveals(scope);   // scope = the barba container (or document.body on first load)
  initProofs(scope);
  window.dispatchEvent(new Event('sheet-ready'));
  resetCat();           // sticker re-glues at its printed spot on every sheet swap
}

/* ---------- persistent sticker cat and pointer-following companion ---------- */
const PAW_SVG = '<svg viewBox="0 0 14 14" aria-hidden="true"><ellipse cx="7" cy="9.4" rx="3.7" ry="3.1"/><ellipse cx="2.9" cy="4.9" rx="1.55" ry="1.85"/><ellipse cx="7" cy="3.4" rx="1.55" ry="1.9"/><ellipse cx="11.1" cy="4.9" rx="1.55" ry="1.85"/></svg>';
const CAT = document.querySelector('.cat-sticker');
const CAT_STATUS = CAT ? CAT.querySelector('[data-cat-status]') : null;
const CURSOR_CAT = document.querySelector('.cursor-cat');
const CAT_MEOW = new Audio('cat-meow.wav');
CAT_MEOW.preload = 'auto';
let catOffsetX = 0;
let catOffsetY = 0;
let catStatusTimer = 0;
let lastMeetAt = 0;
let catSoundEnabled = false;

function resetCat() {
  if (CAT) {
    CAT.style.transform = '';
    CAT.classList.remove('is-drag');
    CAT.classList.remove('perched');
    catOffsetX = 0;
    catOffsetY = 0;
  }
}

function mrrow(fromGesture = false) {
  if (REDUCED.matches) return;
  if (fromGesture) catSoundEnabled = true;
  if (!catSoundEnabled) return;
  CAT_MEOW.currentTime = 0;
  CAT_MEOW.volume = 0.4;
  const playback = CAT_MEOW.play();
  if (playback) playback.catch((error) => {
    console.warn('Unable to play the cat sound effect.', error);
  });
}

function showCatMoment(message, x, y, className) {
  const moment = document.createElement('span');
  moment.className = 'cat-moment ' + className;
  moment.setAttribute('aria-hidden', 'true');
  moment.textContent = message;
  moment.style.left = Math.max(12, Math.min(window.innerWidth - 90, x)) + 'px';
  moment.style.top = Math.max(70, Math.min(window.innerHeight - 60, y)) + 'px';
  document.body.appendChild(moment);
  window.setTimeout(() => moment.remove(), 1050);
}

function catMeet(x, y) {
  if (!CAT || !CURSOR_CAT) return;
  const now = performance.now();
  if (now - lastMeetAt < 1400) return;
  lastMeetAt = now;
  CAT.classList.add('is-friends');
  CURSOR_CAT.classList.add('is-friends');
  showCatMoment('MEOW!', x + 12, y - 26, 'cat-meet-moment');
  mrrow();
  announceCat('The cursor cat found the sticker cat and said hello!');
  window.setTimeout(() => {
    CAT.classList.remove('is-friends');
    CURSOR_CAT.classList.remove('is-friends');
  }, 1000);
}

function catFlip() {
  if (!CAT || CAT.classList.contains('is-flip')) return;
  CAT.classList.add('is-flip');
  mrrow(true);
  announceCat('The cat did a flip!');
  setTimeout(() => CAT.classList.remove('is-flip'), 560);
}

function announceCat(message) {
  if (CAT_STATUS) CAT_STATUS.textContent = message;
  window.clearTimeout(catStatusTimer);
  catStatusTimer = window.setTimeout(() => {
    if (CAT_STATUS) CAT_STATUS.textContent = '';
  }, 1400);
}

function petCat() {
  if (!CAT || CAT.classList.contains('is-flip')) return;
  CAT.classList.remove('is-petted');
  void CAT.offsetWidth;
  CAT.classList.add('is-petted');
  mrrow(true);
  announceCat('The cat says meow!');
  [34, 50, 66].forEach((x, i) => {
    const heart = document.createElement('span');
    heart.className = 'cat-heart';
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = '♥';
    heart.style.setProperty('--heart-x', x + '%');
    heart.style.setProperty('--heart-delay', (i * 70) + 'ms');
    CAT.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1050);
  });
  window.setTimeout(() => CAT.classList.remove('is-petted'), 500);
}

function initCat() {
  if (!CAT || CAT.dataset.catBound) return;
  CAT.dataset.catBound = '1';
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  let drag = null;
  let moved = 0;
  let suppressClick = false;
  let petTimer = 0;

  CAT.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('.cat-heart')) return;
    try { CAT.setPointerCapture(e.pointerId); } catch (err) {}
    const r = CAT.getBoundingClientRect();
    drag = {
      sx: e.clientX, sy: e.clientY,
      left: r.left + window.scrollX, top: r.top + window.scrollY,
      w: r.width, h: r.height,
      offsetX: catOffsetX, offsetY: catOffsetY, dx: 0, dy: 0,
    };
    moved = 0;
    CAT.classList.add('is-picked', 'is-drag');
  });

  CAT.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.sx;
    const dy = e.clientY - drag.sy;
    moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
    const vw = window.innerWidth, vh = window.innerHeight;
    const inset = 12;
    const sx = window.scrollX || 0, sy = window.scrollY || 0;
    const nx = clamp(drag.left + dx, inset + sx, sx + vw - drag.w - inset);
    const ny = clamp(drag.top + dy, inset + sy, sy + vh - drag.h - inset);
    drag.dx = nx - drag.left;
    drag.dy = ny - drag.top;
    CAT.style.transform = 'translate(' + (drag.offsetX + drag.dx) + 'px,' + (drag.offsetY + drag.dy) + 'px)';
  });

  const drop = (e) => {
    if (!drag) return;
    catOffsetX = drag.offsetX + drag.dx;
    catOffsetY = drag.offsetY + drag.dy;
    drag = null;
    CAT.classList.remove('is-picked');
    if (moved >= 8) {
      suppressClick = true;
      const lily = document.querySelector('.lily-door');
      if (lily && e.type === 'pointerup') {
        const a = CAT.getBoundingClientRect(), b = lily.getBoundingClientRect();
        if (Math.min(a.right,b.right)-Math.max(a.left,b.left)>12 &&
            Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>12) {
          CAT.classList.remove('is-drag');
          lily.click();
          return;
        }
      }
      if (e.type === 'pointerup') {
        const a = CAT.getBoundingClientRect();
        const blocked = [...document.querySelectorAll('.proof,.bins,.card-link,.stamp,.lily-door,.site-head,.cta,.foot a')].some(el=>{
          const b=el.getBoundingClientRect();
          return b.width && a.right>b.left && b.right>a.left && a.bottom+24>b.top && b.bottom>a.top;
        });
        if (blocked) {
          resetCat();
          announceCat('Back in my spot.');
          return;
        }
      }
      CAT.classList.add('is-dropped');
      window.setTimeout(() => CAT.classList.remove('is-dropped'), 420);
      const bounds = CAT.getBoundingClientRect();
      showCatMoment('PLOP!', bounds.left + bounds.width / 2 - 28, bounds.top + bounds.height / 2 - 12, 'cat-drop-moment');
      mrrow(true);
      announceCat('The cat landed in a new spot!');
    }
    setTimeout(() => { if (!drag) CAT.classList.remove('is-drag'); }, 60);
  };
  CAT.addEventListener('pointerup', drop);
  CAT.addEventListener('pointercancel', drop);
  CAT.addEventListener('click', (e) => {
    if (suppressClick) {
      e.preventDefault();
      suppressClick = false;
      return;
    }
    window.clearTimeout(petTimer);
    if (e.detail === 0) petCat();
    else petTimer = window.setTimeout(petCat, 240);
  });
  CAT.addEventListener('dblclick', (e) => {
    e.preventDefault();
    window.clearTimeout(petTimer);
    catFlip();
  });
}

function initCursorCat() {
  if (!CAT || !CURSOR_CAT || REDUCED.matches || !window.matchMedia('(pointer: fine)').matches) return;
  document.documentElement.classList.add('cat-cursor');
  let meeting = false;
  let previousX = 0;

  const followPointer = (e) => {
    if (e.pointerType !== 'mouse') return;
    CURSOR_CAT.style.setProperty('--cursor-x', e.clientX + 'px');
    CURSOR_CAT.style.setProperty('--cursor-y', e.clientY + 'px');
    CURSOR_CAT.classList.add('is-visible');
    const overControl = e.target instanceof Element
      && e.target.closest('a, button, input, select, textarea, [role="button"]');
    CURSOR_CAT.classList.toggle('is-over-control', Boolean(overControl));
    CURSOR_CAT.classList.toggle('faces-left', e.clientX < previousX);
    previousX = e.clientX;

    const bounds = CAT.getBoundingClientRect();
    const close = !CAT.classList.contains('is-picked')
      && e.clientX >= bounds.left - 34 && e.clientX <= bounds.right + 34
      && e.clientY >= bounds.top - 34 && e.clientY <= bounds.bottom + 34;
    if (close && !meeting) catMeet(e.clientX, e.clientY);
    meeting = close;
  };

  document.addEventListener('pointermove', followPointer);
  document.addEventListener('pointerenter', followPointer);

  document.addEventListener('pointerleave', (e) => {
    if (e.target === document.documentElement) CURSOR_CAT.classList.remove('is-visible');
  });
}

/* paw-print cursor trail — fine pointers only, ink alpha .18, 14px, ±20° alternation */
function initPaws() {
  if (document.body.dataset.pawBound) return;
  document.body.dataset.pawBound = '1';
  if (REDUCED.matches || !window.matchMedia('(pointer: fine)').matches) return;
  let last = 0, alt = false;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - last < 110) return;
    last = now;
    const alive = document.querySelectorAll('.paw');
    if (alive.length >= 3) alive[0].remove();
    alt = !alt;
    const s = document.createElement('span');
    s.className = 'paw' + (alt ? ' paw-b' : ' paw-a');
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    s.innerHTML = PAW_SVG;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  });
}

/* ---------- IST clock (persistent, init ONCE on document) ---------- */
function initClock() {
  const el = document.querySelector('.clock'); if (!el || el.dataset.live) return;
  el.dataset.live = '1';
  const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const tick = () => { el.textContent = fmt.format(new Date()) + ' IST'; };
  tick(); setInterval(tick, 1000);
}

/* ---------- Lenis ---------- */
let lenis = null;
function startLenis() {
  if (lenis) { lenis.destroy(); lenis = null; }
  if (REDUCED.matches || !window.Lenis) return;
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  const instance = lenis;
  const raf = (t) => { if (lenis !== instance) return; instance.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
function scrollToTop(immediate = true) { window.scrollTo({ top: 0, behavior: 'auto' }); }
function anchorScroll(hash) {
  const el = document.querySelector(hash); if (!el) return false;
  if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1 }); else el.scrollIntoView({ behavior: REDUCED.matches ? 'auto' : 'smooth' });
  return true;
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  if (anchorScroll(a.getAttribute('href'))) e.preventDefault();
});

/* ---------- nav active state ---------- */
function setNav() {
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page]').forEach((a) => {
    const on = (a.dataset.page + '.html') === file;
    a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

/* ---------- boot + Barba ---------- */
initClock(); setNav();
initCat(); initCursorCat(); initPaws();
const REFRESH = (/^file:/.test(location.protocol)); // file:// → no XHR; native nav
window.addEventListener('DOMContentLoaded', () => {
  startLenis(); pageInit(document.body);
  if (!window.barba || REFRESH) return; // graceful no-Barba mode
  barba.init({
    preventRunning: true,
    transitions: [
      { name: 'POSTER-SHEET-SWAP',
        async leave(target) {
          const done = new Promise((res) => setTimeout(res, REDUCED.matches ? 40 : 620));
          document.documentElement.classList.add('wipe-out'); // CSS drives the per-world wipe on .overlay + content
          await done;
        },
        async enter(target) {
          scrollToTop(); startLenis();
          const file = (target.next.url && target.next.url.path) || 'index.html';
          await new Promise((res) => setTimeout(res, REDUCED.matches ? 40 : 620)); // cover-in time
          document.documentElement.classList.remove('wipe-out');
          document.documentElement.classList.add('wipe-in');
          setNav();
          titleSwap(file);
          pageInit(target.next.container);
          setTimeout(() => document.documentElement.classList.remove('wipe-in'), 800);
        },
      },
    ],
  });
});
function titleSwap(file) { if (TITLES[file]) document.title = TITLES[file]; }

// Reuse the actual project screenshot. A movable zoom reveals the original pixels.
function inspectProject(project,image) {
  const modal=document.createElement('dialog');
  modal.className='proof-view';
  modal.setAttribute('data-lenis-prevent','');
  modal.setAttribute('aria-labelledby','inspect-title');
  modal.innerHTML=`<header><h2 id="inspect-title"></h2><button class="dismiss">close ×</button></header>
    <button class="magnify" aria-pressed="false"></button>
    <div class="demo-tools"></div><p class="insight"></p>`;
  const find=s=>modal.querySelector(s);
  find('h2').textContent=project.name;
  find('.insight').textContent=project.description;
  const zoom=find('.magnify'),photo=image.cloneNode();
  photo.loading='eager';
  zoom.append(photo);
  zoom.setAttribute('aria-label','Zoom screenshot');
  const tools=find('.demo-tools');
  const action=(text,fn)=>{
    const b=document.createElement('button');
    b.textContent=text;b.onclick=fn;tools.append(b);return b;
  };
  const toggle=()=>{
    const on=zoom.getAttribute('aria-pressed')!=='true';
    zoom.setAttribute('aria-pressed',String(on));
    control.textContent=on?'reset zoom':'zoom in';
    if(!on)photo.style.transformOrigin='center';
  };
  const control=action('zoom in',toggle);
  zoom.onclick=e=>{
    if(e.detail) move(e);
    toggle();
  };
  function move(e){
    const r=zoom.getBoundingClientRect();
    photo.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';
  }
  zoom.onpointermove=e=>{if(zoom.matches('[aria-pressed=true]'))move(e);};
  if(project.name==='French Flash Cards'){
    const pairs=[['la fleur','the flower'],['le chat','the cat'],['la lune','the moon']];
    let i=0,back=0;
    const term=document.createElement('strong');
    term.setAttribute('aria-live','polite');
    const render=()=>term.textContent=pairs[i][back];
    tools.prepend(term);render();
    action('flip',()=>{back=1-back;render();});
    action('next word',()=>{i=(i+1)%pairs.length;back=0;render();});
  }
  find('.dismiss').onclick=()=>modal.close();
  modal.onclose=()=>{modal.remove();lenis?.start();};
  document.body.append(modal);
  lenis?.stop();modal.showModal();
}
