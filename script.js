/* ============ EDIT ONLY THIS BLOCK ============ */
const CONFIG = {
  couple: {
    brideHero: 'Amaka', groomHero: 'Ugoebenaja',
    hashtag: '#AMEZ2027',
    tagline: 'From His House to Our Home'
  },
  bride: { title: 'Miss', given: 'Chiamaka Onyinye', surname: 'Udeonu', parents: 'Daughter of Mr & late Mrs Raphael Sunday Udeonu' },
  groom: { title: 'Mr', given: 'Eze E.', surname: 'Eze', parents: 'Son of Late Mr & Mrs Eseiwara Eze' },
  event: {
    start: '2027-01-10T10:00:00+01:00', hours: 4,
    heroDates: ['Sunday, 10th January 2027', 'Umunze']
  },
  invitation: {
    title: 'Wedding Invitation', line: 'Joyfully invite you to celebrate our union in marriage on',
    date: 'Sunday, 10th January 2027', time: '10:00 AM', venue: 'Church: Living Faith Church (Winners Chapel), Umunze\nReception: Grace and Joseph Event Center, Umunze'
  },
  venues: [
    { label: 'Church Wedding · 10:00 AM', name: 'Living Faith Church',
      address: 'a.k.a. Winners Chapel, Umunze',
      mapQuery: 'Living Faith Church (Winners Chapel), Umunze, Anambra State, Nigeria', mapsUrl: '' },
    { label: 'Reception · After the church service', name: 'Grace and Joseph Event Center, Umunze',
      address: 'Beside Las Vegas Hotel Umunze, opposite Hecas Filling Station',
      mapQuery: 'Grace and Joseph event center, Umunze, beside Las Vegas hotel Umunze, opposite Hecas filling station',
      mapsUrl: 'https://maps.app.goo.gl/XxjfsBMACAvj56eu5' }
  ],
  colours: [
    { name: 'Olive Green', hex: '#556b2f' }, { name: 'Ivory', hex: '#fffff0' },
    { name: 'Burgundy', hex: '#6d1a33' }, { name: 'Champagne Gold', hex: '#d4b483', metallic: true }
  ],
  flowers: 'assets/florals.webp',
  slides: [   // the three hero photos; they slide every 5 seconds
    { src: 'assets/photos/hero-1.webp', alt: 'Amaka and Ugoebenaja smiling together in white' },
    { src: 'assets/photos/hero-2.webp', alt: 'Amaka and Ugoebenaja embracing in burgundy and bronze' },
    { src: 'assets/photos/hero-3.webp', alt: 'Amaka in red and Ugoebenaja in black, face to face' }
  ],
  fatherOfDay: { label: 'Father of the Day', name: '' },   // type a name to show this section
  story: {   // Amaka's own words
    intro: 'Every beautiful love story has a beginning, and ours began in the presence of God. Little did I know that the church I called my place of worship would become the place where I would meet my forever love. ❤️',
    moments: [
      { label: 'Where it began', title: 'How I Met My Husband ❤️', photo: 'assets/photos/story-1.webp', w: 720, h: 1080,
        text: 'Our love story began in a special place — the house of God. We met in the church where we both worship, never knowing that God was bringing two hearts together for a beautiful purpose.' },
      { label: 'How it grew', title: 'Friendship and Grace', photo: 'assets/photos/story-2.webp', w: 720, h: 901,
        text: 'What started as simply seeing each other in church gradually blossomed into something special. Through friendship, prayers, understanding, and God’s grace, our connection grew into love.' },
      { label: 'Looking back', title: 'God’s Perfect Timing', photo: 'assets/photos/story-3.webp', w: 720, h: 1080,
        text: 'Looking back, I realise that sometimes the most beautiful blessings come in the most unexpected ways. Who would have thought that the place where we gathered to worship God would also be the place where I would meet the man I would one day call my husband?\n\nI am grateful to God for our journey, for bringing us together, and for turning a simple meeting into a lifetime of love.\n\nIndeed, our love story is a beautiful reminder that God’s timing is always perfect. ❤️' }
    ],
    closing: 'And today, I am grateful that God wrote our story so beautifully. From meeting in His house to building a home together, I pray that our love continues to grow stronger, deeper, and sweeter with each passing day. Forever grateful for my answered prayer. ❤️🙏'
  },
  gallery: [  // [file number, width, height, caption]
    [1,720,1080,'In burgundy and bronze'], [2,864,1080,'Joy in white'], [3,720,1080,'Traditional elegance'],
    [4,864,1080,'Face to face'], [5,720,1080,'Held close'], [6,721,1080,'Side by side'],
    [7,863,1080,'Calm and cool'], [8,720,1080,'Ugoebenaja'], [9,720,1080,'In his arms'],
    [10,721,1080,'Amaka'], [11,721,1080,'A loving glance']
  ],
  toast: [
    'To Amaka and Ugoebenaja, brought together in the house of God,',
    'may Christ be the cornerstone of your home,',
    'may your love be patient, kind and full of grace,',
    'may your prayers be many and your laughter even more,',
    'and may what God has joined together never be put asunder.',
    'Raise your glasses: to Amaka and Ugoebenaja!'
  ],
  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycby1GZL8g5gneGRMAa7YJuGoCwsrHefeF41Bvo87-1rGPMB5EElkEnPX7bDRBeUMaMZ2/exec',
    whatsapp: '2348031814868',
    call: '+2349027749550'
  },
  contacts: [
    { role: 'Call to RSVP', numbers: ['0902 774 9550'] },
    { role: 'WhatsApp', numbers: ['0803 181 4868'] }
  ],
  gift: {
    message: 'Your presence and prayers are the greatest gift. If you wish to bless us further, we will receive it with grateful hearts.',
    bank: 'Opay', number: '8031814868', name: 'Udeonu Chiamaka Onyinye'
  },
  faq: [
    { q: 'What should I wear?', a: 'Please dress in the colours of the day: olive green, ivory, burgundy and champagne gold.', swatches: true },
    { q: 'How do I use my QR gate pass?', a: 'After you accept on the RSVP form, save your QR pass to your phone and show it at the entrance. Each pass is unique and covers the number of people shown on it.' },
    { q: 'Is there parking?', a: 'For parking information, please call 0902 774 9550.' },
    { q: 'What about accommodation?', a: 'For help with places to stay, please call 0902 774 9550.' },
    { q: 'Who can I contact?', a: 'Please contact Amaka. Call 0902 774 9550, or send a WhatsApp message to 0803 181 4868.' },
    { q: 'Who created this beautiful wedding website?', a: 'This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.\nPlanning your wedding? Let’s create yours too!',
      link: { href: 'https://wa.me/2348027134537', text: 'Chat with us on WhatsApp (+2348027134537)' } }
  ],
  vendors: [
    ['Event Planner', 'De Makas'],
    ['Decorator', 'Evergreen Hotspot'],
    ['Make-up Artist', 'Prime Glow Touch'],
    ['Photographer & Videographer', 'Brivic Studio'],
    ['Website Designer', 'G.O.C | Brand Strategist × AI']
  ],
  footer: { thanks: 'Thank you for being part of our story. We cannot wait to celebrate with you.', names: 'Amaka & Ugoebenaja' },
  share: { message: 'You are invited to celebrate our union in marriage.', url: 'https://gocportfolio.github.io/A-E/' },
  music: 'assets/music.mp3',
  ics: 'amaka-and-ugoebenaja-wedding.ics'
};
/* ============ NO NEED TO EDIT BELOW ============ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids); return n;
};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const guest = (new URLSearchParams(location.search).get('guest') || '').slice(0, 60);
const C = CONFIG;

$$('[data-cfg]').forEach(n => n.textContent = n.dataset.cfg.split('.').reduce((o, k) => o?.[k], C) ?? '');
$$('[data-floral]').forEach(i => i.src = C.flowers);

const swatches = () => C.colours.map(c => {
  const dot = el('i', { className: c.metallic ? 'metal' : '' }); dot.style.background = c.hex;
  return el('li', {}, dot, c.name);
});
$$('[data-swatches]').forEach(u => u.append(...swatches()));

/* ---- invitation cards ---- */
const p = (cls, text) => el('p', { className: cls }, text);
const floral = cls => el('img', { className: 'corner ' + cls, src: C.flowers, alt: '', loading: 'lazy', width: 520, height: 519 });
const person = x => [p('title', x.title), p('given', x.given), p('script surname', x.surname), p('parents', x.parents)];
const inv = C.invitation;
$('#cards').append(el('article', { className: 'card invite reveal' }, floral('tl'), floral('br'),
  el('img', { className: 'rings', src: 'assets/rings.webp', alt: 'Two gold wedding rings with a cream rose', width: 340, height: 278, loading: 'lazy' }),
  el('h2', { className: 'band' }, inv.title), p('hash', C.couple.hashtag), p('tagline', C.couple.tagline),
  p('label', 'With the consent and blessings of both families'),
  ...person(C.bride), p('amp big', '&'), ...person(C.groom),
  p('join', inv.line), p('caps', inv.date), p('caps', inv.time), p('venue-line', inv.venue),
  el('img', { className: 'swash', src: 'assets/swash.svg', alt: '', width: 220, height: 24 }),
  p('label', 'Colours of the Day'), el('ul', { className: 'swatches' }, ...swatches())));

$('#heroDates').append(...C.event.heroDates.map(d => el('p', { className: 'caps date' }, d)));

/* ---- hero slider ---- */
const slides = C.slides.map((s, i) => el('img', { className: 'slide' + (i ? '' : ' active'), alt: s.alt, width: 760, height: 1140, src: i ? '' : s.src }));
slides.forEach((s, i) => { if (i) s.removeAttribute('src'); });
$('#slides').append(...slides);
let cur = 0, timer, paused = reduced;
const load = i => { if (!slides[i].getAttribute('src')) slides[i].src = C.slides[i].src; };
const dots = C.slides.map((_, i) => el('button', { type: 'button', ariaLabel: `Show photo ${i + 1}`, onclick: () => { show(i); play(); } }));
$('#dots').append(...dots);
function show(i, dir) {
  const n = slides.length; i = (i + n) % n;
  if (dir === undefined) dir = i < cur ? -1 : 1;
  load(i); load((i + 1) % n);
  const from = slides[cur], to = slides[i];
  slides.forEach((s, k) => { s.classList.toggle('active', k === i); s.classList.remove('leaving'); s.setAttribute('aria-hidden', k !== i); });
  if (from !== to && !reduced && to.animate) {
    const opts = { duration: 1200, easing: 'cubic-bezier(.65,0,.25,1)' };
    from.classList.add('leaving');
    from.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-100 * dir}%)` }], opts).onfinish = () => from.classList.remove('leaving');
    to.animate([{ transform: `translateX(${100 * dir}%)` }, { transform: 'translateX(0)' }], opts);
  }
  cur = i;
  dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
}
function play() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => { if (!document.hidden) show(cur + 1, 1); }, 5000);
  $('#pause').textContent = paused ? '▶' : '❚❚';
  $('#pause').setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
}
$('#pause').onclick = () => { paused = !paused; play(); };
let swipeX = null;
$('#slides').addEventListener('pointerdown', e => swipeX = e.clientX);
$('#slides').addEventListener('pointerup', e => {
  const d = swipeX === null ? 0 : e.clientX - swipeX; swipeX = null;
  if (Math.abs(d) > 40) { show(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); play(); }
});
$('#slides').addEventListener('dragstart', e => e.preventDefault());

/* ---- music ---- */
const audio = $('#music'), soundBtn = $('#sound');
let muted = store.get('ae-muted') === '1';
const paintSound = () => { soundBtn.setAttribute('aria-pressed', muted); soundBtn.setAttribute('aria-label', muted ? 'Play music' : 'Mute music'); };
function startMusic() {
  if (muted) return;
  if (!audio.src) audio.src = C.music;
  audio.volume = 0;
  audio.play().then(() => {
    let v = 0; const f = setInterval(() => { v = Math.min(.7, v + .05); audio.volume = v; if (v >= .7) clearInterval(f); }, 120);
  }).catch(() => {});
}
soundBtn.onclick = () => {
  muted = audio.paused ? false : true;
  store.set('ae-muted', muted ? '1' : '0'); paintSound();
  muted ? audio.pause() : startMusic();
};
paintSound();

/* ---- envelope intro ---- */
const intro = $('#intro'), main = $('#main');
let done = false;
function finishIntro() {
  if (done) return; done = true;
  document.documentElement.classList.remove('intro-on');
  intro.remove(); main.inert = false; main.focus({ preventScroll: true });
  show(0); play();
}
if (document.documentElement.classList.contains('intro-on')) {
  main.inert = true;
  if (guest) { $('#greet').textContent = `Dear ${guest}`; $('#greet').hidden = false; }
  $('#skip').onclick = () => { startMusic(); finishIntro(); };
  $('#seal').onclick = openEnvelope;
  $('#seal').focus({ preventScroll: true });
} else finishIntro();

function openEnvelope() {
  const seal = $('#seal'); if (seal.disabled) return; seal.disabled = true;
  startMusic();
  $('#hint').style.visibility = 'hidden';
  if (reduced || !intro.animate) {
    intro.style.transition = 'opacity .6s'; intro.style.opacity = 0; setTimeout(finishIntro, 600); return;
  }
  const at = (ms, fn) => setTimeout(() => { if (!done) fn(); }, ms);
  const go = (n, frames, duration, easing = 'ease') => n.animate(frames, { duration, easing, fill: 'forwards' });
  const stage = $('#stage'), flap = $('#flap'), card = $('#envCard');
  seal.animate([{ scale: 1 }, { scale: .88 }, { scale: 1 }], 250);
  at(250, () => {
    go($('.half.l', seal), [{}, { transform: 'translate(-35%,20%) rotate(-25deg)', opacity: 0 }], 650);
    go($('.half.r', seal), [{}, { transform: 'translate(35%,20%) rotate(25deg)', opacity: 0 }], 650);
    for (let i = 0; i < 18; i++) {
      const s = el('span', { className: 'spark' }), a = i / 18 * 6.28, d = 60 + Math.random() * 70;
      stage.append(s);
      go(s, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], 700, 'ease-out');
    }
  });
  at(550, () => {
    go($('.env-flowers'), [{ opacity: 1 }, { opacity: 0 }], 250);
    go(flap, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }], 800, 'ease-in-out');
  });
  at(950, () => flap.style.zIndex = 1);
  at(1350, () => go(card, [{ transform: 'none' }, { transform: 'translateY(-48%)' }], 800, 'cubic-bezier(.3,.7,.3,1)'));
  at(2200, () => {
    card.style.zIndex = 8;
    const r = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    const s = Math.min(innerWidth * .94 / w, innerHeight * .8 / h);
    const dy = innerHeight / 2 - (r.top + r.height / 2);
    go(card, [{ transform: 'translateY(-48%)' }, { transform: `translateY(calc(-48% + ${dy}px)) scale(${s})` }], 800, 'ease-in-out');
    $$('.part', stage).forEach(p => go(p, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 45vh' }], 650, 'ease-in'));
  });
  at(3100, () => go(intro, [{ opacity: 1 }, { opacity: 0 }], 500));
  at(3600, finishIntro);
}

/* ---- countdown + calendar ---- */
const start = new Date(C.event.start), end = new Date(+start + C.event.hours * 36e5);
const place = `${C.venues[0].name}, ${C.venues[0].address}`;
const units = ['Days', 'Hours', 'Minutes', 'Seconds'].map(n => {
  const b = el('b'); $('#countdown').append(el('div', { className: 'unit' }, b, el('span', {}, n))); return b;
});
function tick() {
  const left = start - Date.now();
  $('#countdown').hidden = left <= 0; $('#married').hidden = left > 0;
  $('#cd-for').hidden = left <= 0;
  if (left <= 0) { $('#married').textContent = Date.now() < +end ? 'Today is the day!' : 'We are married!'; return; }
  const s = Math.floor(left / 1000);
  [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => {
    const t = String(Math.floor(v)).padStart(2, '0'), b = units[i];
    if (b.textContent !== t) { b.textContent = t; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); }
  });
}
tick(); setInterval(tick, 1000);
const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const title = `${C.footer.names}: Wedding`;
const details = `${C.share.message} Reception: ${C.venues.at(-1).name}. ${C.share.url}`;
$('#gcal').append(el('a', { className: 'btn', target: '_blank', rel: 'noopener',
  href: 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${stamp(start)}/${stamp(end)}`, location: place, details }) },
  'Add to Google Calendar'));
$('#ics').onclick = () => {
  const esc = s => s.replace(/([,;\\])/g, '\\$1');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GOC//Wedding//EN', 'BEGIN:VEVENT',
    `UID:ae-${stamp(start)}@gocportfolio`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(title)}`, `LOCATION:${esc(place)}`, `DESCRIPTION:${esc(details)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = el('a', { href: URL.createObjectURL(new Blob([body], { type: 'text/calendar' })), download: C.ics });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

/* ---- venues, story, toast, contacts, vendors ---- */
$('#venues').append(...C.venues.map(v => {
  const box = el('article', { className: 'card venue reveal' }, el('p', { className: 'label' }, v.label), el('h3', {}, v.name), el('p', {}, v.address));
  if (v.mapQuery || v.mapsUrl) {
    const q = encodeURIComponent(v.mapQuery);
    const link = (text, href, cls) => el('a', { className: 'btn ' + cls, href, target: '_blank', rel: 'noopener' }, text);
    box.append(el('div', { className: 'btns' },
      link('Open in Google Maps', v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`, ''),
      link('Get directions', v.mapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${q}`, 'ghost')));
  }
  return box;
}));
if (!C.story.moments.length) $('#story').hidden = true;
if (!C.fatherOfDay.name) $('#fotd').hidden = true;
$('#timeline').append(...C.story.moments.map(m => el('li', { className: 'reveal' },
  el('img', { src: m.photo, alt: `${m.title}: ${C.footer.names}`, width: m.w, height: m.h, loading: 'lazy' }),
  el('p', { className: 'label' }, m.label), el('h3', {}, m.title), el('p', {}, m.text))));
C.toast.forEach((t, i) => $('#toastLines').append(el('p', { className: i === C.toast.length - 1 ? 'last' : '' }, t)));
C.contacts.forEach(c => $('#contacts').append(el('dt', {}, c.role),
  el('dd', {}, ...c.numbers.map(n => el('a', { href: 'tel:+234' + n.replace(/\D/g, '').slice(1) }, n)))));
$('#vendors').append(...C.vendors.map(([r, n]) => el('div', { className: 'reveal' }, el('dt', {}, r), el('dd', {}, n))));

/* ---- gallery + lightbox ---- */
const num = n => String(n).padStart(2, '0');
const lb = $('#lightbox'), lbImg = $('#lbImg');
let at = 0, opener, downX = null;
C.gallery.forEach(([n, w, h, cap], i) => $('#gallery').append(el('button', { type: 'button', className: 'reveal', ariaLabel: `Open photo: ${cap}`, onclick: e => openLb(i, e.currentTarget) },
  el('img', { src: `assets/photos/g${num(n)}-sm.webp`, alt: cap, loading: 'lazy', width: w, height: h }))));
function paint(i) {
  at = (i + C.gallery.length) % C.gallery.length;
  const [n, , , cap] = C.gallery[at];
  lbImg.src = `assets/photos/g${num(n)}.webp`; lbImg.alt = cap;
  $('#lbCap').textContent = cap; $('#lbCount').textContent = `· ${at + 1} / ${C.gallery.length}`;
}
function openLb(i, from) { opener = from; paint(i); lb.hidden = false; main.inert = true; document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
function closeLb() { lb.hidden = true; main.inert = false; document.body.style.overflow = ''; opener?.focus(); }
$('.lb-close').onclick = closeLb;
$('.lb-prev').onclick = () => paint(at - 1);
$('.lb-next').onclick = () => paint(at + 1);
lb.addEventListener('pointerdown', e => downX = e.clientX);
lb.addEventListener('pointerup', e => { if (downX !== null && Math.abs(e.clientX - downX) > 50) paint(at + (e.clientX < downX ? 1 : -1)); downX = null; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') paint(at - 1);
  if (e.key === 'ArrowRight') paint(at + 1);
  if (e.key === 'Tab') {
    const f = $$('button', lb), i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

/* ---- FAQ ---- */
C.faq.forEach((f, i) => {
  const inner = el('div', {}, f.a);
  if (f.swatches) inner.append(el('ul', { className: 'swatches' }, ...swatches()));
  if (f.link) inner.append('\n', el('a', { href: f.link.href, target: '_blank', rel: 'noopener' }, f.link.text));
  const panel = el('div', { className: 'answer', id: 'a' + i }, inner);
  const b = el('button', { type: 'button' }, f.q);
  b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'a' + i);
  b.onclick = () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    $$('#faq .q').forEach(q => { $('button', q).setAttribute('aria-expanded', 'false'); const a = $('.answer', q); a.style.height = '0'; a.style.visibility = 'hidden'; });
    if (open) { b.setAttribute('aria-expanded', 'true'); panel.style.height = inner.offsetHeight + 'px'; panel.style.visibility = 'visible'; }
  };
  $('#faq').append(el('div', { className: 'q' }, b, panel));
});

/* ---- copy, share, contact links ---- */
let toastTimer;
function toast(msg) {
  const t = $('#toastMsg'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(C.gift.number); }
  catch {
    const t = el('textarea', { value: C.gift.number }); document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove();
    if (!ok) return toast('Please copy the number by hand');
  }
  toast('Account number copied');
};
$('#share').href = 'https://wa.me/?text=' + encodeURIComponent(`${C.share.message} ${C.share.url}`);
$('#call').href = 'tel:' + C.rsvp.call;

/* ---- RSVP + QR gate pass ---- */
const form = $('#form'), result = $('#result');
if (guest) form.elements.name.value = guest;
function waLink() {
  const f = form.elements;
  const att = f.attending.value === 'Yes' ? 'I joyfully accept' : f.attending.value === 'No' ? 'I regretfully decline' : 'I would like to RSVP';
  $('#wa').href = `https://wa.me/${C.rsvp.whatsapp}?text=` + encodeURIComponent(
    `Hello, this is ${f.name.value.trim() || '(my name)'}. ${att} for the wedding of ${C.footer.names} on ${C.invitation.date}.` + (f.attending.value === 'No' ? '' : ` Number of guests: ${f.guests.value}.`));
}
form.addEventListener('input', waLink); form.addEventListener('change', waLink); waLink();

function newCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return 'AE-' + [...crypto.getRandomValues(new Uint8Array(8))].map(n => abc[n % 32]).join('');
}
function drawPass(p) {
  const cv = el('canvas', { width: 720, height: 1100 }), x = cv.getContext('2d');
  x.fillStyle = '#fbf7ee'; x.fillRect(0, 0, 720, 1100);
  x.fillStyle = '#303d18'; x.fillRect(0, 0, 720, 230);
  x.strokeStyle = '#d4b483'; x.lineWidth = 3; x.strokeRect(18, 18, 684, 1064);
  x.textAlign = 'center';
  const line = (t, y, size, colour, bold = '') => {
    x.fillStyle = colour;
    do x.font = `${bold} ${size}px Georgia, serif`; while (x.measureText(t).width > 640 && --size > 14);
    x.fillText(t, 360, y);
  };
  line('GATE PASS', 80, 30, '#efdcb4', 'bold');
  line(C.footer.names, 145, 54, '#fdf8ee', 'italic');
  line(`${C.invitation.date} · ${C.invitation.time}`, 197, 24, '#efdcb4');
  const q = qrcode(0, 'M'); q.addData(`${C.rsvp.endpoint}?code=${p.code}`); q.make();
  const n = q.getModuleCount(), cell = Math.floor(520 / n), size = cell * n, ox = (720 - size) / 2, oy = 290;
  x.fillStyle = '#fff'; x.fillRect(ox - 32, oy - 32, size + 64, size + 64);
  x.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(ox + c * cell, oy + r * cell, cell, cell);
  line(p.name, 900, 42, '#303d18', 'bold');
  line(`Admits ${p.guests}`, 955, 34, '#6d1a33');
  line(p.code, 1010, 32, '#241a14', 'bold');
  line(`${C.venues.at(-1).name} · Show this at the entrance`, 1055, 22, '#241a14', 'italic');
  return cv.toDataURL('image/png');
}
// a small copy of the QR code, saved beside the guest's row in the Google Sheet
function qrImage(code) {
  const q = qrcode(0, 'M'); q.addData(`${C.rsvp.endpoint}?code=${code}`); q.make();
  const n = q.getModuleCount(), cell = 4, cv = el('canvas', { width: (n + 8) * cell, height: (n + 8) * cell }), x = cv.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect((c + 4) * cell, (r + 4) * cell, cell, cell);
  return cv.toDataURL('image/png');
}
function showPass(p, heading) {
  const url = drawPass(p);
  result.innerHTML = '<svg class="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 15-17"/></svg>';
  result.append(el('h3', {}, heading),
    el('img', { className: 'pass', src: url, width: 720, height: 1100, alt: `Gate pass for ${p.name}, admits ${p.guests}, code ${p.code}` }),
    el('a', { className: 'btn', href: url, download: `gate-pass-${p.code}.png` }, 'Save my gate pass'),
    el('p', {}, 'Save it or take a screenshot. You will need it on the day.'));
}
let saved = null;
try { saved = JSON.parse(store.get('ae-pass')); } catch {}
if (saved?.code) {
  $('#showPass').hidden = false;
  $('#showPass').onclick = () => { showPass(saved, 'Your gate pass'); result.scrollIntoView(); };
}

let pending = null;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = form.elements;
  const d = { name: f.name.value.trim(), phone: f.phone.value.trim(), attending: f.attending.value, guests: f.guests.value, message: f.message.value.trim(), website: f.website.value };
  const errors = {
    name: d.name.length < 2 ? 'Please enter your name.' : '',
    phone: d.phone.replace(/\D/g, '').length < 7 ? 'Please enter a valid phone number.' : '',
    attending: d.attending ? '' : 'Please choose one.'
  };
  Object.entries(errors).forEach(([k, v]) => {
    $('#e-' + k).textContent = v;
    if (f[k].setAttribute) f[k].setAttribute('aria-invalid', !!v);
  });
  const bad = Object.keys(errors).find(k => errors[k]);
  if (bad) return (f[bad][0] || f[bad]).focus();
  if (!C.rsvp.endpoint) { result.textContent = 'Online RSVP is not ready yet. Please use WhatsApp or Call below.'; return; }
  // keep the same code if the guest retries, so one person never gets two rows
  const key = d.name + '|' + d.phone;
  if (pending?.key !== key) pending = { key, code: newCode() };
  d.code = pending.code;
  if (d.attending === 'Yes') { try { d.qr = qrImage(d.code); } catch {} }
  const btn = $('#send'); btn.disabled = true; btn.textContent = 'Sending…'; result.textContent = '';
  const abort = new AbortController(), t = setTimeout(() => abort.abort(), 25000);
  try {
    const res = await fetch(C.rsvp.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: abort.signal });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    if (d.attending === 'Yes') {
      saved = { code: out.code, name: d.name, guests: out.guests || d.guests };
      store.set('ae-pass', JSON.stringify(saved));
      showPass(saved, 'Thank you! We have saved your place.');
    } else result.textContent = 'Thank you for letting us know. You will be missed.';
    form.hidden = true; $('#showPass').hidden = true; result.focus();
  } catch {
    result.textContent = 'We could not confirm your RSVP. Please try again, or use WhatsApp or Call below.';
  } finally { clearTimeout(t); btn.disabled = false; btn.textContent = 'Send RSVP'; }
});

/* ---- reveal on scroll ---- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  $$('.reveal').forEach(n => io.observe(n));
} else $$('.reveal').forEach(n => n.classList.add('in'));
