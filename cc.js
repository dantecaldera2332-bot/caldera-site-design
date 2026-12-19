(function () {
'use strict';
var D = document, H = D.documentElement, W = window;
if (W.__ccV2) return;
W.__ccV2 = true;
function unpre() { H.classList.remove('cc-pre'); }
if (/[?&]cc=off\b/.test(location.search)) { unpre(); return; }
H.classList.add('cc-js');
var CFG = {
BOOK_URL: 'https://app.squareup.com/appointments/book/07uflborqsdu1v/L23JDWNHCHJ6R/start',
IG_URL: 'https://www.instagram.com/calderacapturesphotography/',
FB_URL: 'https://www.facebook.com/profile.php?id=61597345979262',
IG_HANDLE: '@calderacapturesphotography',
PHONE: '808-319-4703',
EMAIL: 'info@CalderaCapturesPhotography.com',
PLACES_LINE: 'Kailua-Kona · Waikoloa · Waimea',
INTRO_HEADING: 'Local photographers doing what we love',   /* '' = no heading above his intro */
INTRO_ACCENT: 'love',
HERO_ACCENT: 'Perfect',
REVIEWS_URL: 'https://www.google.com/search?q=Caldera+Captures+Photography+reviews',
REVIEWS: [
{ name: 'Carole M.', accent: 'The final photos are stunning.', photo: 've6XbL',
text: "Dante was just wonderful! Communication throughout the whole process was excellent. He had a vision for what would make beautiful photos as well as being open to our ideas. The final photos are stunning. Thank you, Dante, for making this such a great experience with memories we'll never forget. Mahalo!" },
{ name: 'Alisha M.', clamp: true,
text: "Highly recommend Dante for family photos. He was patient with our group, and captured personalities and moments we didn't even realize were happening during the photo shoot. He found the best spots for the most fabulous backdrops. We were amazed when we received the photos and will cherish these memories. This was the highlight of family vacation and we can't thank you enough for the incredible collection of candid and professional posed shots." },
{ name: 'Valerie V.',
text: 'Thank you so much, Dante! We appreciate you capturing our family while in Hawaii!' }
],
PLACES: [
{ name: 'Kailua-Kona', id: '6qXM0j', pos: '50% 62%', posPhone: '50% 68%', label: '' },
{ name: 'Waikoloa', id: 'V94rvA', pos: '48% 50%', posPhone: '48% 45%', label: '' },
{ name: 'Waimea', id: 'Mpj4pG', pos: '55% 45%', posPhone: '50% 40%', label: '' }
],
BADGE_LABEL: 'Loved by travelers on',
BADGES: [
{ name: 'Viator', alt: 'Viator 5-star rating', w: 300, h: 130, bh: 52,
src: 'data:image/png;base64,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' },
{ name: 'Tripadvisor', alt: 'Tripadvisor 5-star rating', w: 266, h: 170, bh: 84,
src: 'data:image/png;base64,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' },
{ name: 'Airbnb', alt: 'Airbnb 5-star rating', w: 155, h: 170, bh: 100,
src: 'data:image/png;base64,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' }
],
FAQ_TURNAROUND: '48-70 hours',
FAQ: [
{ q: 'When do we get our photos?', a: 'Your gallery is delivered within {TURNAROUND}.' },
{ q: 'Can we print and share them?', a: 'Yes. Your gallery is truly yours: full rights, no watermark, no download limits. Print it, share it, keep it forever. No hidden fees, no restrictions.' },
{ q: 'How many photos do we get?', a: 'It depends on the package: 95, 150 or 200 images, and each size is also offered with prints.', link: ['View Packages', '/services/'], skipOn: 'services' },
{ q: 'How do we book?', a: 'Pick a package and a time that fits your trip, then book online with the Book a Session button.', link: ['Book a Session', '{BOOK}'] },
{ q: 'What happens after we book?', a: 'Your photographer will contact you 2 days before your session. Together we agree and meet at the perfect spot that makes Big Island unforgettable.' },
{ q: 'Where do you shoot?', a: 'Kailua-Kona, Waikoloa and Waimea, HI, with local knowledge of the island’s best light and hidden locations.' },
{ q: 'What kinds of sessions do you photograph?', a: 'Families & multi-generation groups, couples & honeymoons, proposals & elopements, solo & milestone portraits, and resort & event photography: from sunrise strolls to sunset on the sand.' },
{ q: 'How can we reach you?', a: 'Call [[{PHONE}|{TEL}]], email [[{EMAIL}|mailto:{EMAIL}]], or send a message from the [[Contact page|/contact/]].' }
],
MAP_SRC: 'https://maps.google.com/maps?q=Kailua-Kona,HI&output=embed',
MAP_LINK: 'https://maps.google.com/?q=Kailua-Kona,HI',
HERO: { desk: 'yeJPWr', phone: '', side: '' },   /* 2026-12-07 owner picked the sunset silhouette couple as the main photo */
PICKS: {
intro: ['1Xlz5D', 'aWpnaR', 'Mrl4wj'],
capture: ['eVEWLZ', 'v4z7nk', 'ElqrjR', 've6X4W', 'bv3X8e'],   /* 2026-12-07 owner loves the ring close-up on green: Proposals tile */
quote: 'wqmm5E', how: 'ErKp9R', why: 'J7qKDD', faq: 'GrMw9J', band: 'ye8Wja',
mosaic: ['R5a1bO', 'rMlw0R', '3dw4J3', 'YO4rEQ', '7boMa1', '7GXYl9', '7rWELV', 'j1GkzM'],
ig: ['9rmmWq', 'RrnbdM', 'Mrmmp6', 'nmPPjy', 'wa8qZm', '7rPPr9']
},
QUOTE_SHIFT: '0',   /* computers: the quote photo starts this far left of the screen, so the family sits left of the words ('0' = off) */
PAGE_PHOTOS: { services: 'bQD6Vz', contact: 'pznAzo', portfolio: '3dwjVw', gallery: 'QYorPW', endband: '9rOl0P' },
SERVICE_PHOTOS: ['7mba0r', 'DlXwVW', 'j1GkzM', 'rWmp1V', '593dEo', 'pznAzo'],
POS: {
'9rmmWq': '50% 40%', kLQXLn: '50% 50%', '1Xlz5D': '50% 60%', aWpnaR: '55% 55%', Mrl4wj: '50% 35%',
eVEWLZ: '60% 60%', v4z7nk: '50% 55%', ElqrjR: '55% 45%', MyXAj6: '47% 40%', ve6X4W: '50% 45%', bv3X8e: '50% 55%',
wqmm5E: '20% 40%', ErKp9R: '55% 60%', J7qKDD: '55% 45%', GrMw9J: '50% 60%', ye8Wja: '45% 10%', ve6XbL: '50% 45%',
R5a1bO: '55% 55%', '7GXYl9': '50% 50%', rMlw0R: '50% 55%', '3dw4J3': '50% 70%', YO4rEQ: '55% 62%', ZjyPlm: '50% 55%', '7rWELV': '55% 50%', '6r94ok': '50% 60%',
yeJPWr: '50% 50%', RrnbdM: '62% 50%', Mrmmp6: '62% 50%', nmPPjy: '28% 50%', wa8qZm: '50% 55%', '7rPPr9': '45% 60%',
bQD6Vz: '50% 60%', o3eP03: '45% 88%', '3dwjVw': '55% 62%', QYorPW: '50% 60%', '9rOl0P': '50% 55%',
'7mba0r': '50% 55%', DlXwVW: '45% 50%', j1GkzM: '45% 60%', rWmp1V: '50% 60%', '593dEo': '50% 60%', pznAzo: '50% 55%'
},
POS_PHONE: { wqmm5E: '24% 50%', '9rmmWq': '48% 50%', ve6XbL: '50% 38%', yeJPWr: '74% 50%' },
/* 2026-12-07 owner: some photos looked low-res. Full-quality copies made from his own color-matched originals
   (google ads / VICK finals / Greinart Final / Garza / McDonald Final / Haase Final / proposal final / Downloads) are hosted next to
   this script as <name>-<width>.jpg and replace Pixieset's copies wherever our sections use them. Format: 'name|widths'. */
HIRES: { '3dw4J3': 'hi-C63A6195|500,1000,1500,2500', '3dwjVw': 'hi-C63A7034|500,1000,1500,2500', '6r94ok': 'hi-C63A6655|500,1000,1500,2500', '7rPPr9': 'huq-C63A5265|500,1000,1500,2500', '9rOl0P': 'hi-C63A7054|500,1000,1500,2500', '9rmmWq': 'huq-C63A4548|500,1000,1500,2500', DlXwVW: 'hi-IMG_8842|500,1000,1500,2500', ElqrjR: 'hi-C63A7670|500,1000,1500,2500', GrMw9J: 'hi-C63A7016|500,1000,1500', J7qKDD: 'hi-C63A9031|500,1000,1500,2500', Mrmmp6: 'huq-C63A3388|500,1000,1500,2500', QYorPW: 'hi-IMG_3365|500,1000,1500,2500', R5a1bO: 'hi-374A0642|500,1000,1500,2500', RrnbdM: 'hi-C63A7032|500,1000,1500,2500', YO4rEQ: 'hi-IMG_3600|500,1000,1500,2500', ZjyPlm: 'hi-IMG_8483|500,1000,1500', bQD6Vz: 'hi-374A0573|500,1000,1500,2500', bv3X8e: 'hi-C63A6801|500,1000,1500', eVEWLZ: 'hi-374A0727|500,1000,1500,2500', j1GkzM: 'hi-374A0554|500,1000,1500,2500', nmPPjy: 'huq-C63A4338|500,1000,1500,2500', o3eP03: 'hi-IMG_8975|500,1000,1500,2500', pznAzo: 'hi-C63A6901|500,1000,1500,2500', rMlw0R: 'hi-IMG_8553|500,1000,1500', rWmp1V: 'hi-C63A8788|500,1000,1500,2500', v4z7nk: 'hi-C63A6953|500,1000,1500', wa8qZm: 'hi-C63A9816|500,1000,1500,2500', wqmm5E: 'huq-C63A4259|500,1000,1500,2500', yeJPWr: 'hi-C63A6975|500,1000,1500,2500,3391' },
URLS: {
wqmm5E: 'C63A4259|1.5|bc08c7b0|47fd359c|26ed2cc1|10b09258|201f74d5',
'9rmmWq': 'C63A4548|1.5|1c11efaf|e7e41d83|86f404de|b0a9ba47|80065cca',
kLQXLn: 'C63A6883|0.667|eaec005d|1119f271|7009eb2c|465455b5|76fbb338',
bQD6Vz: '374A0573|1.5|e18d1fbf|1a78ed93|7b68f4ce|4d354a57|7d9aacda',
o3eP03: 'IMG_8975|1.574|4ffd36ce|b408c4e2|d518ddbf|e3456326|d3ea85ab',
'3dwjVw': 'C63A7034|1.5|30ded8e2|cb2b2ace|aa3b3393|9c668d0a|acc96b87',
QYorPW: 'IMG_3365|1.5|bb5416d1|40a1e4fd|21b1fda0|17ec4339|2743a5b4',
'9rOl0P': 'C63A7054|1.5|9072320d|6b87c021|0a97d97c|3cca67e5|0c658168',
'7mba0r': 'RKR_06.23.26-6|1.5|968488da|6d717af6|0c6163ab|3a3cdd32|0a933bbf',
DlXwVW: 'IMG_8842|1.538|bd4ab43d|46bf4611|27af5f4c|11f2e1d5|215d0758',
j1GkzM: '374A0554|1.5|5dee5879|a61baa55|c70bb308|f1560d91|c1f9eb1c',
rWmp1V: 'C63A8788|1.5|312471a9|cad18385|abc19ad8|9d9c2441|ad33c2cc',
'593dEo': '374A4528|1.5|9abc0043|6149f26f|0059eb32|360455ab|06abb326',
pznAzo: 'C63A6901|1.5|7f7aedbe|848f1f92|e59f06cf|d3c2b856|e36d5edb'
}
};
var CDN = 'https://images-pw.pixieset.com/site/N4v3VG/';
var NS = 'http://www.w3.org/2000/svg';
var STAR = 'M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96z';
var NEWTAB = ' (opens in a new tab)';
var MM = function (q) { return W.matchMedia ? W.matchMedia(q) : { matches: false, addEventListener: function () {} }; };
var reduceMQ = MM('(prefers-reduced-motion: reduce)');
var TEL = 'tel:+1' + CFG.PHONE.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
function txt(el) { return ((el && el.textContent) || '').replace(/[\s​﻿]+/g, ' ').trim(); }
function all(sel, root) { return Array.prototype.slice.call((root || D).querySelectorAll(sel)); }
function up(el, sel) { return el && el.closest ? el.closest(sel) : null; }
function safe(name, fn) { try { return fn(); } catch (e) { if (W.console) console.warn('[cc-v2] ' + name + ' skipped:', e); } }
function el(tag, cls, text) { var e = D.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function h(tag, a, kids) {
var e = D.createElement(tag), k, v;
if (a) for (k in a) { v = a[k]; if (v == null || v === false) continue;
if (k === 'cls') e.className = v; else if (k === 'text') e.textContent = v; else e.setAttribute(k, v === true ? '' : v); }
(kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c); });
return e;
}
function after(node, ref) { if (ref && ref.parentNode) ref.parentNode.insertBefore(node, ref.nextSibling); return node; }
function wrap(nodes, cls, tag) {
if (!nodes.length) return null;
var w = D.createElement(tag || 'div');
w.className = cls;
nodes[0].parentNode.insertBefore(w, nodes[0]);
nodes.forEach(function (n) { w.appendChild(n); });
return w;
}
function firstText(e) {
var w = D.createTreeWalker(e, NodeFilter.SHOW_TEXT, null), n;
while ((n = w.nextNode())) { if (n.nodeValue.replace(/[\s​﻿]/g, '')) return n; }
return null;
}
function splitLead(p, re, make) {
var t = firstText(p);
if (!t) return false;
var m = t.nodeValue.match(re);
if (!m) return false;
t.splitText(m[0].length);
var span = make(m);
p.insertBefore(span, p.firstChild);
t.parentNode.removeChild(t); /* its characters now live in the new span */
return true;
}
function markEmpty(root) {
all('em,u,span,strong', root).forEach(function (x) { if (!txt(x) && !x.querySelector('img,svg,br')) x.classList.add('cc-ws'); });
}
function accent(root, word) {
if (!root || !word) return null;
var w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
while ((n = w.nextNode())) {
var i = n.nodeValue.indexOf(word);
if (i > -1) {
var mid = n.splitText(i);
mid.splitText(word.length);
var em = el('em', 'cc-accent');
mid.parentNode.insertBefore(em, mid);
em.appendChild(mid);
return em;
}
}
return null;
}
function colon(root) {
var w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, last = null;
while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) last = n;
if (!last) return;
var i = last.nodeValue.lastIndexOf(':');
if (i < 0 || /\S/.test(last.nodeValue.slice(i + 1))) return;
var c = last.splitText(i);
c.splitText(1);
var s = el('span', 'cc-colon');
c.parentNode.insertBefore(s, c);
s.appendChild(c);
}
function rv(e, d, mode) { if (!e) return e; e.setAttribute('data-cc-reveal', mode || ''); if (d) e.style.setProperty('--d', Math.min(d, 480) + 'ms'); return e; }
function eyebrow(text, mods, tag) {
var long = String(text).length > 22 ? ' cc-eyebrow--long' : ''; /* long labels drop their side lines on narrow phones */
return h(tag || 'p', { cls: 'cc-eyebrow' + (mods ? ' ' + mods : '') + long }, [text]);
}
function ghost(word) { return h('span', { cls: 'cc-ghost', 'aria-hidden': 'true', style: '--gn:' + Math.max(4, word.length) }, [word]); }
function btn(label, href, mods, ext) {
return h('a', { cls: 'cc-btn' + (mods ? ' ' + mods : ''), href: href, target: ext ? '_blank' : null, rel: ext ? 'noopener' : null,
'aria-label': ext ? label + NEWTAB : null }, [label]);
}
function svgIcon(paths, extra) {
var s = D.createElementNS(NS, 'svg');
s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
paths.forEach(function (p) {
var n = D.createElementNS(NS, p[0]);
for (var k in p[1]) n.setAttribute(k, p[1][k]);
s.appendChild(n);
});
if (extra) for (var k in extra) s.setAttribute(k, extra[k]);
return s;
}
var IC = {
phone: [['path', { d: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z' }]],
mail: [['rect', { x: '2.5', y: '4.5', width: '19', height: '15', rx: '1.5' }], ['path', { d: 'M3 6.5l9 6.5 9-6.5' }]],
ig: [['rect', { x: '3', y: '3', width: '18', height: '18', rx: '5' }], ['circle', { cx: '12', cy: '12', r: '4.2' }], ['circle', { cx: '17.4', cy: '6.6', r: '.6' }]],
fb: [['rect', { x: '3', y: '3', width: '18', height: '18', rx: '5' }], ['path', { d: 'M15.5 7.5h-1.8a2.2 2.2 0 0 0-2.2 2.2V21M9 13h5.5' }]]
};
function stars(cls) {
var d = h('div', { cls: 'cc-stars' + (cls ? ' ' + cls : '') });
for (var i = 0; i < 5; i++) d.appendChild(svgIcon([['path', { d: STAR }]]));
d.appendChild(h('span', { cls: 'cc-vh' }, ['5 out of 5 stars']));
return d;
}
var IMG = {}, ORDER = [], USED = {}, RES = {};
var ALT_DEFAULT = 'Big Island Hawaii photo session by Caldera Captures Photography';
function parseSet(s) {
var o = {};
(s || '').split(',').forEach(function (p) { var m = p.trim().match(/^(\S+)\s+(\d+)w$/); if (m) o[m[2]] = m[1]; });
return o;
}
function orient(w, hh) { return !w || !hh ? '?' : (w > hh * 1.1 ? 'L' : (hh > w * 1.1 ? 'P' : 'S')); }
function collectImages() {
all('.main-body img[srcset]').forEach(function (img) {
if (up(img, '.swiper-slide-duplicate')) return;
var ss = img.getAttribute('srcset') || '';
var m = ss.match(/\/site\/[^\/]+\/([A-Za-z0-9_-]+)\//);
if (!m || IMG[m[1]]) return;
var w = +img.getAttribute('data-width') || +img.getAttribute('width') || 0;
var hh = +img.getAttribute('data-height') || +img.getAttribute('height') || 0;
IMG[m[1]] = { id: m[1], set: parseSet(ss), w: w, h: hh, o: orient(w, hh), alt: (img.getAttribute('alt') || '').trim() };
ORDER.push(m[1]);
});
}
function fromCfg(id) {
var s = CFG.URLS[id];
if (!s) return null;
var p = s.split('|'), r = +p[1] || 1.5, set = {};
[300, 500, 1000, 1500, 2500].forEach(function (w, i) { set[w] = CDN + id + '/' + p[0] + '-' + p[2 + i] + '-' + w + '.jpg'; });
return { id: id, set: set, w: 1500, h: Math.round(1500 / r), o: orient(1500, 1500 / r) };
}
var HIBASE = ((D.getElementById('cc-v2-js') || {}).src || '').replace(/cc\.js(\?.*)?$/, '');
function hostHi(im) {
var f = im && CFG.HIRES && CFG.HIRES[im.id];
if (!f || !HIBASE || im.hi) return im;
f = f.split('|');
f[1].split(',').forEach(function (w) { im.set[w] = HIBASE + f[0] + '-' + w + '.jpg'; });
im.hi = 1;
return im;
}
function getImg(id) { return hostHi(IMG[id] || fromCfg(id)); }
function resolve(id, shape) {
var im = id && getImg(id);
if (im && !USED[im.id]) { USED[im.id] = 1; return im; }
var pick = null;
var find = function (needShape) {
ORDER.some(function (k) { if (USED[k] || RES[k] || (needShape && IMG[k].o !== needShape)) return false; pick = IMG[k]; return true; });
};
if (shape) find(shape);
if (!pick) find(null);
if (pick) USED[pick.id] = 1;
return hostHi(pick);
}
function srcsetOf(im, min, max) {
return [300, 500, 1000, 1500, 2500, 3391].filter(function (w) { return im.set[w] && w >= (min || 500) && (!max || w <= max); })
.map(function (w) { return im.set[w] + ' ' + w + 'w'; }).join(', ');
}
function photo(id, o) {
o = o || {};
var im = resolve(id, o.shape);
if (!im) return null;
var fr = h(o.href ? 'a' : 'span', {
cls: 'cc-ph' + (o.cls ? ' ' + o.cls : ''), href: o.href || null, 'aria-label': o.label || null,
target: o.ext ? '_blank' : null, rel: o.ext ? 'noopener' : null
});
fr.style.setProperty('--pos', o.pos || CFG.POS[im.id] || '50% 50%');
var pm = o.posPhone || CFG.POS_PHONE[im.id];
if (pm) fr.style.setProperty('--pos-m', pm);
if (o.par) { fr.setAttribute('data-cc-par', o.par); fr.style.setProperty('--s', o.par); }
var img = h('img', { alt: o.alt || im.alt || ALT_DEFAULT, decoding: 'async', loading: o.eager ? 'eager' : 'lazy', fetchpriority: o.eager ? 'high' : null,
width: im.w || null, height: im.h || null, sizes: o.sizes || '100vw' });
img.setAttribute('srcset', srcsetOf(im, o.min, o.max));
img.onerror = function () { fr.classList.add('cc-ph--err'); if (o.onerror) safe('img-error', function () { o.onerror(fr); }); };
img.src = im.set[1000] || im.set[1500] || im.set[500];
fr.appendChild(img);
fr.__img = img;
fr.__id = im.id;
return fr;
}
var STORY = null, HERO = false;
function polishStory() {
var root = null;
all('.main-body .text__text').some(function (t) {
if (all('strong', t).some(function (s) { return /^how it works/i.test(txt(s)); })) { root = t; return true; }
return false;
});
if (!root || root.getAttribute('data-cc')) return !!root;
root.setAttribute('data-cc', '1');
root.classList.add('cc-story');
STORY = root;
var kids = Array.prototype.slice.call(root.children);
var headingOf = function (p) {
var s = p.querySelector('strong'), t = txt(p);
return (s && t && txt(s) === t && /:$/.test(t) && t.length < 60) ? t : '';
};
var isContact = function (p) { return /^(phone|e-?mail)\b/i.test(txt(p)); };
var groups = [], cur = { type: 'intro', items: [] };
groups.push(cur);
kids.forEach(function (p) {
if (!txt(p) && !p.querySelector('img,iframe,video')) p.classList.add('cc-blank');
var hd = headingOf(p);
if (hd) { cur = { type: 'sec', head: hd, items: [p] }; groups.push(cur); return; }
if (isContact(p)) {
if (cur.type !== 'contact') { cur = { type: 'contact', items: [] }; groups.push(cur); }
cur.items.push(p); return;
}
cur.items.push(p);
});
groups.forEach(function (g) {
var real = g.items.filter(function (p) { return !p.classList.contains('cc-blank'); });
if (!real.length) return;
if (g.type === 'intro') { wrap(g.items, 'cc-intro'); return; }
if (g.type === 'contact') { safe('contact', function () { polishContact(g.items); }); return; }
var sec = wrap(g.items, 'cc-sec');
g.items[0].classList.add('cc-eyebrow');
var body = real.slice(1);
if (/how it works/i.test(g.head)) { sec.classList.add('cc-steps'); safe('steps', function () { polishSteps(body); }); }
else if (/^why\b/i.test(g.head)) { sec.classList.add('cc-why'); safe('why', function () { polishWhy(body); }); }
else if (/capture/i.test(g.head)) { sec.classList.add('cc-capture'); safe('capture', function () { polishCapture(body); }); }
});
return true;
}
function polishCapture(body) {
var list = null;
body.some(function (p) { if ((txt(p).match(/ · /g) || []).length >= 2) { list = p; return true; } return false; });
var seen = false;
body.forEach(function (p) {
if (p === list) { seen = true; return; }
p.classList.add(seen || !list ? 'cc-closing' : 'cc-lead');
});
if (!list) return;
var spans = all('span', list);
var target = (spans.length === 1 && !spans[0].children.length && txt(spans[0]) === txt(list)) ? spans[0]
: (!list.children.length ? list : null);
if (!target) return;
var parts = target.textContent.split(' · ');
if (parts.length < 3) return;
target.textContent = '';
target.setAttribute('role', 'list');
parts.forEach(function (t, i) {
if (i) { var s = el('span', 'cc-sep', ' · '); s.setAttribute('aria-hidden', 'true'); target.appendChild(s); }
var it = el('span', 'cc-item', t);
it.setAttribute('role', 'listitem');
target.appendChild(it);
});
target.classList.add('cc-list-inner');
list.classList.add('cc-list');
}
function polishSteps(body) {
var steps = body.filter(function (p) { return /^\d{1,2}[.)]\s/.test(txt(p)); });
if (steps.length < 2) return;
wrap(steps, 'cc-steps-grid');
steps.forEach(function (p) {
p.classList.add('cc-step');
splitLead(p, /^(\s*)(\d{1,2})([.)]\s*)/, function (m) {
var n = el('span', 'cc-num', m[1] + m[2]);
n.appendChild(el('span', 'cc-num-dot', m[3]));
return n;
});
});
}
function polishWhy(body) {
var items = body.filter(function (p) { return /^[•·\-–]\s*/.test(txt(p)); });
if (items.length < 2) return;
wrap(items, 'cc-why-grid');
items.forEach(function (p) {
p.classList.add('cc-why-item');
splitLead(p, /^(\s*[•·\-–]\s*)/, function (m) {
var b = el('span', 'cc-bullet', m[1]);
b.setAttribute('aria-hidden', 'true');
return b;
});
});
}
function polishContact(items) {
wrap(items, 'cc-contact');
items.forEach(function (p) {
if (p.classList.contains('cc-blank')) return;
markEmpty(p);
if (p.querySelector('a') || up(p, 'a')) return;
var t = txt(p), href = '', kind = '';
var mail = t.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
var tel = t.match(/\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
if (/^e-?mail/i.test(t) && mail) { href = 'mailto:' + mail[0]; kind = 'mail'; }
else if (/^phone/i.test(t) && tel) {
var d = tel[0].replace(/\D/g, '');
if (d.length === 10) d = '1' + d;
href = 'tel:+' + d; kind = 'phone';
}
if (!href) return;
var a = el('a', 'cc-contact-item cc-contact-item--' + kind);
a.href = href;
p.parentNode.insertBefore(a, p);
a.appendChild(p);
});
}
function polishTitle(h1) {
if (!h1 || h1.getAttribute('data-cc')) return h1;
h1.setAttribute('data-cc', '1');
var t = firstText(h1);
if (t) t.nodeValue = t.nodeValue.replace(/^[\s ]+/, '');
accent(h1, CFG.HERO_ACCENT);
return h1;
}
function getFeatured() {
var f = D.getElementById('cc-featured');
var legacy = all('body > p').filter(function (p) { return p !== f && /highest-rated/i.test(txt(p)); });
if (!f && legacy.length) {
f = legacy.shift();
f.id = 'cc-featured';
f.classList.add('cc-featured');
var s = el('span', 'cc-featured__text');
while (f.firstChild) s.appendChild(f.firstChild);
f.appendChild(s);
}
legacy.forEach(function (p) { p.classList.add('cc-legacy-hidden'); });
return f;
}
function featuredToFooter() {
var f = getFeatured();
if (!f || f.getAttribute('data-cc')) return;
var cp = D.querySelector('footer .cc-foot-copy') || D.querySelector('footer .fb-element--copyright p:not([class*="cc-"])');
if (!cp) return;
f.setAttribute('data-cc', '1');
cp.parentNode.insertBefore(f, cp);
f.classList.add('cc-featured--footer');
}
function findCta() {
var found = null, blocks = all('.main-body .block-container');
blocks.forEach(function (b, i) {
if (found || !b.querySelector('a.ps-button[href*="squareup.com"]')) return;
if (/ready to connect/i.test(txt(b)) || (i === blocks.length - 1 && b.querySelector('h1,h2,h3') && !b.querySelector('img'))) found = b;
});
return found;
}
function buildHome() {
var mb = D.querySelector('.main-body');
if (!mb || !STORY || D.querySelector('.cc-hero')) return false;
var carEl = mb.querySelector('.fb-element--imageCarousel');
var car = carEl ? up(carEl, '.block-container') : null;
var oldBlock = up(STORY, '.block-container');
var h1 = mb.querySelector('h1');
var cta = findCta();
var first = car || mb.firstElementChild;
function put(sec) { if (sec) mb.insertBefore(sec, first); return sec; }
var tail = null;
function putAfter(sec) {
if (!sec) return sec;
if (tail) after(sec, tail);
else if (car) after(sec, car);
else mb.insertBefore(sec, first);
tail = sec;
return sec;
}
var P = CFG.PICKS;
[CFG.HERO.desk, CFG.HERO.phone, P.quote, P.how, P.why, P.faq, P.band, CFG.REVIEWS[0].photo]
.concat(P.intro, P.capture, P.mosaic, P.ig, CFG.PLACES.map(function (x) { return x.id; }))
.forEach(function (id) { RES[id] = 1; });
var hero = safe('hero', function () { return buildHero(h1); });
put(hero);
if (hero) HERO = true; /* the overlay header is switched on in upgradeHeader() */
put(safe('trust', function () { return buildTrust(hero); }) || safe('proof', buildProof));
put(safe('intro', buildIntro));
put(safe('capture', buildCapture));
put(safe('quote', buildQuote));
var how = put(safe('how', buildHow));
put(safe('kind', buildKind));
if (car) { car.classList.add('cc-strip'); safe('carousel', function () { watchCarousel(car); }); }
putAfter(safe('why', buildWhy));
putAfter(safe('where', buildWhere));
putAfter(safe('mosaic', buildMosaic));
putAfter(safe('faq', function () { return buildFaq('home'); }));
var ig = safe('ig', buildIg);
if (ig) { if (cta) cta.parentNode.insertBefore(ig, cta); else { ig.classList.add('cc-ig--flat'); putAfter(ig); } }
if (cta) safe('band', function () { buildBand(cta); });
safe('emptied', function () {
if (!oldBlock) return;
if (!txt(oldBlock)) oldBlock.classList.add('cc-emptied');
else if (W.console) console.warn('[cc-v2] leftover text kept visible:', txt(oldBlock).slice(0, 80));
});
return true;
}
function buildHero(h1) {
if (!h1) return null;
var desk = getImg(CFG.HERO.desk);
var ph = CFG.HERO.phone && CFG.HERO.phone !== CFG.HERO.desk ? getImg(CFG.HERO.phone) : null;
if (!desk) desk = resolve(null, 'L'); else USED[desk.id] = 1;
if (ph) USED[ph.id] = 1;
if (!desk) return null;
var pim = ph || desk;
polishTitle(h1);
if (!h1.id) h1.id = 'cc-hero-h';
var sec = h('section', { cls: 'cc-hero cc2', 'aria-labelledby': h1.id });
if (CFG.HERO.side === 'right' && desk.id === CFG.HERO.desk) sec.classList.add('cc-hero--r');
var pic = h('picture');
/* phones: the photo's height = min(100vh, 180vw), so its rendered width is 270vw; offer the 3391px copy when hosted */
if (pim.set[1500]) pic.appendChild(h('source', { media: '(max-width:767px), (max-height:500px)', sizes: pim.set[3391] ? '270vw' : '100vw',
srcset: pim.set[1500] + ' 1500w' + (pim.set[3391] ? ', ' + pim.set[3391] + ' 3391w' : '') }));
var img = h('img', { cls: 'cc-hero__img', alt: desk.alt || ALT_DEFAULT, loading: 'eager', fetchpriority: 'high', decoding: 'async', width: desk.w || null, height: desk.h || null,
sizes: '(max-width:991px) and (orientation:portrait) 195vw, 100vw' });
img.setAttribute('srcset', srcsetOf(desk, 1000));
img.style.setProperty('--pos-d', CFG.POS[desk.id] || '50% 40%');
img.style.setProperty('--pos-m', CFG.POS_PHONE[pim.id] || CFG.POS[pim.id] || '50% 50%');
var tried = false;
img.onerror = function () {
if (tried) return;
tried = true;
var alt = resolve(null, 'L');
if (alt) { if (pic.firstChild && pic.firstChild.tagName === 'SOURCE') pic.removeChild(pic.firstChild); img.setAttribute('srcset', srcsetOf(alt, 1000)); img.src = alt.set[1500] || alt.set[1000]; }
};
img.src = desk.set[1500] || desk.set[1000];
pic.appendChild(img);
sec.appendChild(h('div', { cls: 'cc-hero__media' }, [pic]));
var content = h('div', { cls: 'cc-hero__content' });
content.appendChild(rv(eyebrow('Big Island Family Photography'), 0));
content.appendChild(rv(h1, 120));
content.appendChild(rv(h('div', { cls: 'cc-btns' }, [
btn('Book a Session', CFG.BOOK_URL, 'cc-btn--light', true),
btn('View Portfolio', '/portfolio/', 'cc-btn--line')
]), 240));
if (CFG.REVIEWS_URL) {
content.appendChild(rv(h('a', { cls: 'cc-trust', href: CFG.REVIEWS_URL, target: '_blank', rel: 'noopener', 'aria-label': '5-star reviews on Google' + NEWTAB }, [
h('span', { cls: 'cc-trust__stars', 'aria-hidden': 'true' }, ['★★★★★']), ' 5-star reviews on Google'
]), 360));
}
sec.appendChild(content);
sec.appendChild(h('span', { cls: 'cc-hero__cue', 'aria-hidden': 'true' }));
return sec;
}
function buildProof() {
var f = getFeatured();
if (!f || f.getAttribute('data-cc')) return null;
f.setAttribute('data-cc', '1');
return h('div', { cls: 'cc-proof cc2' }, [f]);
}
function badgeList(still) {
var B = CFG.BADGES;
if (!B || !B.length) return null;
var ul = h('ul', { cls: 'cc-badges' });
B.forEach(function (b, i) {
if (!b || !b.src) return;
var img = h('img', { src: b.src, alt: b.alt || (b.name + ' 5-star rating'), width: b.w || null, height: b.h || null, decoding: 'async' });
if (b.bh) img.style.setProperty('--bh', b.bh + 'px');
var li = h('li', {}, [img]);
img.onerror = function () { if (li.parentNode) li.parentNode.removeChild(li); };
ul.appendChild(still ? li : rv(li, i * 90, 'fade'));
});
return ul.children.length ? ul : null;
}
function buildTrust(hero) {
var ul = badgeList(true); /* no fade: the top of this card is already on the first screen */
if (!ul) return null;
var card = h('div', { cls: 'cc-trust2__card' }, [eyebrow(CFG.BADGE_LABEL, 'cc-eyebrow--c'), ul]);
var foot = h('div', { cls: 'cc-trust2__foot' });
var tl = hero && hero.querySelector('a.cc-trust');
if (tl) { tl.removeAttribute('data-cc-reveal'); tl.style.removeProperty('--d'); foot.appendChild(tl); }
var f = getFeatured();
if (f && !f.getAttribute('data-cc')) {
f.setAttribute('data-cc', '1');
if (foot.children.length) foot.appendChild(h('span', { cls: 'cc-trust2__sep', 'aria-hidden': 'true' }, ['·']));
foot.appendChild(f);
}
if (foot.children.length) card.appendChild(foot);
if (hero) hero.classList.add('cc-hero--lift');
return h('section', { cls: 'cc-trust2 cc2', id: 'cc-trust', 'aria-label': 'Reviews' }, [card]);
}
function badgeRow() {
var mb = D.querySelector('.main-body');
if (!mb || D.querySelector('.cc-badgerow')) return;
var ul = badgeList();
if (!ul) return;
var sec = h('section', { cls: 'cc-badgerow cc2', 'aria-label': 'Ratings' }, [h('div', { cls: 'cc-badgerow__in' }, [rv(eyebrow(CFG.BADGE_LABEL, 'cc-eyebrow--c'), 0), ul])]);
var ref = mb.querySelector('.cc-ig') || mb.querySelector('.cc-endband') || mb.querySelector('.cc-cta');
if (ref && ref.parentNode) ref.parentNode.insertBefore(sec, ref); else mb.appendChild(sec);
}
function buildIntro() {
var intro = STORY.querySelector('.cc-intro');
if (!intro) return null;
var sec = h('section', { cls: 'cc-intro2 cc2', id: 'cc-intro' });
var wrapEl = h('div', { cls: 'cc-wrap' });
var text = h('div', { cls: 'cc-intro2__text' }, [ghost('Moments')]);
text.appendChild(rv(eyebrow(CFG.PLACES_LINE), 0));
if (CFG.INTRO_HEADING) {
var h2 = rv(h('h2', { cls: 'cc-h2', id: 'cc-intro-h' }, [CFG.INTRO_HEADING]), 90);
accent(h2, CFG.INTRO_ACCENT);
text.appendChild(h2);
sec.setAttribute('aria-labelledby', 'cc-intro-h');
}
wrapEl.appendChild(text);
sec.appendChild(wrapEl);
intro.classList.add('cc-copy');
text.appendChild(rv(intro, 180)); /* his paragraph, moved */
var P = CFG.PICKS.intro;
var a = photo(P[0], { shape: 'P', cls: 'cc-c1', sizes: '(max-width:599px) 92vw, (max-width:899px) 60vw, 30vw' });
var c = photo(P[2], { shape: 'P', cls: 'cc-c3', sizes: '(max-width:899px) 34vw, 16vw' });
var b = photo(P[1], { shape: 'L', cls: 'cc-c2', sizes: '(max-width:599px) 60vw, (max-width:899px) 54vw, 26vw' });
if (a || b || c) {
var col = h('div', { cls: 'cc-collage' });
[[a, 0], [c, 120], [b, 240]].forEach(function (x) { if (x[0]) col.appendChild(rv(x[0], x[1], 'fade')); });
wrapEl.appendChild(col);
} else sec.classList.add('cc-intro2--solo');
return sec;
}
function asHeading(p, id, word) {
p.classList.remove('cc-eyebrow');
p.classList.add('cc-h2');
p.setAttribute('role', 'heading');
p.setAttribute('aria-level', '2');
if (id && !p.id) p.id = id;
accent(p, word);
colon(p);
return p;
}
function buildCapture() {
var g = STORY.querySelector('.cc-sec.cc-capture');
if (!g) return null;
var head = g.querySelector('.cc-eyebrow'), lead = g.querySelector('.cc-lead'), list = g.querySelector('.cc-list');
var sec = h('section', { cls: 'cc-capture2 cc2', id: 'cc-capture' });
var w = h('div', { cls: 'cc-wrap' });
var hd = h('div', { cls: 'cc-sechead' });
hd.appendChild(rv(eyebrow('Our Sessions', 'cc-eyebrow--c'), 0));
w.appendChild(hd);
sec.appendChild(w);
if (head) { hd.appendChild(rv(asHeading(head, 'cc-capture-h', 'capture'), 90)); sec.setAttribute('aria-labelledby', head.id); }
if (lead) { lead.classList.add('cc-lead'); hd.appendChild(rv(lead, 180)); }
if (list) {
w.appendChild(list);
all('.cc-item', list).forEach(function (it, i) {
it.classList.add('cc-item--' + (i + 1));
var label = txt(it);
var cap = el('span', 'cc-cap');
while (it.firstChild) cap.appendChild(it.firstChild);
var ph = photo(CFG.PICKS.capture[i], { sizes: '(max-width:599px) 46vw, (max-width:1099px) 33vw, 20vw', cls: 'cc-zoom' });
if (ph) it.appendChild(ph);
it.appendChild(cap);
it.appendChild(h('a', { cls: 'cc-tile__go', href: '/portfolio/', 'aria-label': 'View portfolio: ' + label }));
it.classList.add('cc-zoom');
rv(it, i * 90);
});
}
return sec;
}
function buildQuote() {
var q = STORY.querySelector('.cc-closing');
if (!q) return null;
var sec = h('section', { cls: 'cc-quote cc2', id: 'cc-quote' });
var ph = photo(CFG.PICKS.quote, { shape: 'L', sizes: '100vw', min: 1000, par: '.06' });
if (ph) sec.appendChild(ph); else sec.classList.add('cc-quote--noimg');
if (ph && ph.__id === CFG.PICKS.quote && CFG.QUOTE_SHIFT) sec.style.setProperty('--cc-qshift', CFG.QUOTE_SHIFT);
var inner = h('div', { cls: 'cc-quote__inner' });
inner.appendChild(rv(h('span', { cls: 'cc-quote__mark', 'aria-hidden': 'true' }, ['“']), 0));
q.classList.add('cc-quote__text');
inner.appendChild(rv(q, 120));
accent(q, 'take it home');
var sign = h('div', {}, [h('i', { cls: 'cc-quote__rule', 'aria-hidden': 'true' }), eyebrow('Caldera Captures', 'cc-eyebrow--c')]);
inner.appendChild(rv(sign, 240));
sec.appendChild(inner);
return sec;
}
function buildHow() {
var g = STORY.querySelector('.cc-sec.cc-steps');
if (!g) return null;
var head = g.querySelector('.cc-eyebrow'), grid = g.querySelector('.cc-steps-grid');
if (!head && !grid) return null;
var sec = h('section', { cls: 'cc-how cc2', id: 'cc-how' });
var w = h('div', { cls: 'cc-wrap' });
sec.appendChild(w);
var ph = photo(CFG.PICKS.how, { shape: 'P', sizes: '(max-width:899px) 92vw, 40vw' });
if (ph) w.appendChild(h('div', { cls: 'cc-how__media' }, [rv(h('div', { cls: 'cc-framed' }, [ph]), 0, 'fade')]));
else w.style.gridTemplateColumns = '1fr';
var text = h('div', { cls: 'cc-how__text' });
w.appendChild(text);
text.appendChild(rv(eyebrow('The Process'), 0));
if (head) { text.appendChild(rv(asHeading(head, 'cc-how-h', 'works'), 90)); sec.setAttribute('aria-labelledby', head.id); }
if (grid) {
text.appendChild(grid);
all('.cc-step', grid).forEach(function (p, i) { rv(p, 180 + i * 90); });
}
text.appendChild(rv(h('div', { cls: 'cc-btns' }, [
btn('Book a Session', CFG.BOOK_URL, '', true),
btn('View Packages', '/services/', 'cc-btn--ghost')
]), 450));
return sec;
}
function reviewQuote(r, id, withAccent) {
var p = h('p');
var i = withAccent && r.accent ? r.text.indexOf(r.accent) : -1;
if (i > -1) {
p.appendChild(D.createTextNode(r.text.slice(0, i)));
p.appendChild(h('em', { cls: 'cc-accent' }, [r.accent]));
p.appendChild(D.createTextNode(r.text.slice(i + r.accent.length)));
} else p.textContent = r.text;
return h('blockquote', { id: id }, [p]);
}
function reviewCap(r) {
return h('figcaption', {}, [h('span', { cls: 'cc-kind__name' }, [r.name]), h('span', { cls: 'cc-kind__dot', 'aria-hidden': 'true' }, [' · ']),
h('span', { cls: 'cc-kind__src' }, ['Google review'])]);
}
function buildKind() {
var R = CFG.REVIEWS;
if (!R || !R.length) return null;
var sec = h('section', { cls: 'cc-kind cc2', id: 'cc-kind', 'aria-labelledby': 'cc-kind-h' });
var split = h('div', { cls: 'cc-kind__split' });
var text = h('div', { cls: 'cc-kind__text' }, [ghost('Mahalo')]);
text.appendChild(rv(h('h2', { cls: 'cc-eyebrow', id: 'cc-kind-h' }, ['Kind words']), 0));
text.appendChild(rv(stars(), 0));
var main = h('figure', { cls: 'cc-kind__main' }, [rv(reviewQuote(R[0], 'cc-rev-1', true), 90), rv(reviewCap(R[0]), 180)]);
text.appendChild(main);
split.appendChild(text);
var ph = R[0].photo && photo(R[0].photo, { shape: 'L', sizes: '(max-width:899px) 100vw, 50vw' });
if (ph) split.appendChild(h('div', { cls: 'cc-kind__photo' }, [rv(ph, 0, 'fade')]));
else sec.classList.add('cc-kind--nophoto');
sec.appendChild(split);
if (R.length > 1) {
var more = h('div', { cls: 'cc-kind__more cc-wrap' });
R.slice(1, 3).forEach(function (r, i) {
var bq = reviewQuote(r, 'cc-rev-' + (i + 2), false);
var fig = rv(h('figure', { cls: 'cc-kind__card' }, [stars(), bq, reviewCap(r)]), i * 120);
if (r.clamp) {
bq.classList.add('cc-clamp');
var b = h('button', { cls: 'cc-more', type: 'button', 'aria-expanded': 'false', 'aria-controls': bq.id, hidden: true }, ['Read the full review']);
b.addEventListener('click', function () {
var open = bq.classList.toggle('is-open');
b.setAttribute('aria-expanded', open ? 'true' : 'false');
b.textContent = open ? 'Show less' : 'Read the full review';
});
fig.insertBefore(b, bq.nextSibling);
var check = function () {
if (bq.classList.contains('is-open')) return;
var p = bq.querySelector('p');
b.hidden = !(p.scrollHeight > p.clientHeight + 1);
};
if (D.fonts && D.fonts.ready) D.fonts.ready.then(check);
setTimeout(check, 60);
var t; W.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(check, 200); });
}
more.appendChild(fig);
});
if (CFG.REVIEWS_URL) more.appendChild(rv(h('p', { cls: 'cc-kind__link' }, [h('a', { cls: 'cc-link', href: CFG.REVIEWS_URL, target: '_blank', rel: 'noopener',
'aria-label': 'Read our reviews on Google' + NEWTAB }, ['Read our reviews on Google'])]), 0));
sec.appendChild(more);
}
return sec;
}
function buildWhy() {
var g = STORY.querySelector('.cc-sec.cc-why');
if (!g) return null;
var head = g.querySelector('.cc-eyebrow'), grid = g.querySelector('.cc-why-grid');
if (!head && !grid) return null;
var sec = h('section', { cls: 'cc-why2 cc2', id: 'cc-why' });
var ph = photo(CFG.PICKS.why, { shape: 'L', sizes: '(max-width:899px) 100vw, 50vw' });
if (ph) sec.appendChild(h('div', { cls: 'cc-why2__media' }, [rv(ph, 0, 'fade')]));
else sec.classList.add('cc-why2--nophoto');
var text = h('div', { cls: 'cc-why2__text' }, [ghost('Local')]);
sec.appendChild(text);
text.appendChild(rv(eyebrow('The Details'), 0));
if (head) { text.appendChild(rv(asHeading(head, 'cc-why-h', 'Captures'), 90)); sec.setAttribute('aria-labelledby', head.id); }
if (grid) { text.appendChild(grid); all('.cc-why-item', grid).forEach(function (p, i) { rv(p, 160 + i * 80); }); }
return sec;
}
function buildWhere() {
if (!CFG.PLACES || !CFG.PLACES.length) return null;
var sec = h('section', { cls: 'cc-where cc2', id: 'cc-where', 'aria-labelledby': 'cc-where-h' });
var w = h('div', { cls: 'cc-wrap' });
var h2 = h('h2', { cls: 'cc-h2 cc-h2--c', id: 'cc-where-h' }, ['Where we shoot']);
accent(h2, 'shoot');
w.appendChild(h('div', { cls: 'cc-sechead' }, [rv(eyebrow('On the Big Island', 'cc-eyebrow--c'), 0), rv(h2, 90)]));
var grid = h('div', { cls: 'cc-where__grid' });
CFG.PLACES.forEach(function (pl, i) {
var ph = photo(pl.id, { pos: pl.pos, posPhone: pl.posPhone, cls: 'cc-zoom', sizes: '(max-width:599px) 92vw, (max-width:1199px) 31vw, 380px' });
var fig = h('figure', { cls: 'cc-place' + (ph ? '' : ' cc-place--noimg') });
fig.appendChild(ph || h('span', { cls: 'cc-ph' }));
var cap = h('figcaption', {}, [h('span', { cls: 'cc-place__n', 'aria-hidden': 'true' }, [('0' + (i + 1)).slice(-2)]),
h('span', { cls: 'cc-place__name' }, [pl.name]), h('i', { cls: 'cc-rule', 'aria-hidden': 'true' })]);
if (pl.label) cap.appendChild(h('span', { cls: 'cc-place__label' }, [pl.label]));
fig.appendChild(cap);
grid.appendChild(rv(fig, i * 120));
});
w.appendChild(grid);
sec.appendChild(w);
return sec;
}
function buildMosaic() {
var sec = h('section', { cls: 'cc-mosaic cc2', id: 'cc-mosaic', 'aria-labelledby': 'cc-mosaic-h' });
var w = h('div', { cls: 'cc-wrap' });
var h2 = h('h2', { cls: 'cc-h2 cc-h2--c', id: 'cc-mosaic-h' }, ['Captured Moments']);
accent(h2, 'Moments');
w.appendChild(h('div', { cls: 'cc-sechead' }, [ghost('Portfolio'), rv(eyebrow('The Portfolio', 'cc-eyebrow--c'), 0), rv(h2, 90)]));
var grid = h('div', { cls: 'cc-mosaic__grid' });
var sizes = ['(max-width:599px) 92vw, 50vw', '(max-width:599px) 46vw, 17vw', '(max-width:599px) 92vw, 33vw', '(max-width:599px) 46vw, 17vw',
'(max-width:599px) 46vw, 17vw', '(max-width:599px) 92vw, 17vw', '(max-width:599px) 46vw, 33vw', '(max-width:599px) 46vw, 50vw'];
var shapes = ['L', 'P', 'L', 'L', 'L', 'P', 'L', 'L'], n = 0;
CFG.PICKS.mosaic.forEach(function (id, i) {
var t = photo(id, { shape: shapes[i], href: '/portfolio/', label: 'View portfolio', cls: 'cc-zoom cc-t' + (i + 1), sizes: sizes[i],
onerror: function (fr) { fr.style.display = 'none'; } });
if (t) { grid.appendChild(rv(t, i * 70, 'fade')); n++; }
});
if (n >= 4) w.appendChild(grid);
w.appendChild(rv(h('div', { cls: 'cc-btns cc-btns--c' }, [btn('View Portfolio', '/portfolio/'), btn('Gallery', '/gallery-1/', 'cc-btn--ghost')]), 0));
sec.appendChild(w);
return sec;
}
function faqAnswer(item, turnaround) {
var s = item.a.replace(/\{TURNAROUND\}/g, turnaround).replace(/\{PHONE\}/g, CFG.PHONE).replace(/\{EMAIL\}/g, CFG.EMAIL).replace(/\{TEL\}/g, TEL);
var p = h('p'), re = /\[\[(.+?)\|(.+?)\]\]/g, last = 0, m;
while ((m = re.exec(s))) {
if (m.index > last) p.appendChild(D.createTextNode(s.slice(last, m.index)));
p.appendChild(h('a', { href: m[2] }, [m[1]]));
last = re.lastIndex;
}
if (last < s.length) p.appendChild(D.createTextNode(s.slice(last)));
var box = h('div', { cls: 'cc-faq__a' }, [p]);
if (item.link) {
var href = item.link[1] === '{BOOK}' ? CFG.BOOK_URL : item.link[1], ext = /^https?:/.test(href);
box.appendChild(h('p', {}, [h('a', { cls: 'cc-link', href: href, target: ext ? '_blank' : null, rel: ext ? 'noopener' : null,
'aria-label': ext ? item.link[0] + NEWTAB : null }, [item.link[0]])]));
}
return box;
}
function buildFaq(page) {
if (!CFG.FAQ || !CFG.FAQ.length || D.getElementById('cc-faq')) return null;
var turn = CFG.FAQ_TURNAROUND;
var m = txt(STORY || D.body).match(/delivered within\s+(\d+\s*[-–]\s*\d+\s*hours)/i);
if (m) turn = m[1];
var sec = h('section', { cls: 'cc-faq cc2', id: 'cc-faq', 'aria-labelledby': 'cc-faq-h' });
var w = h('div', { cls: 'cc-wrap' });
var h2 = h('h2', { cls: 'cc-h2', id: 'cc-faq-h' }, ['Good to know']);
accent(h2, 'know');
var side = h('div', { cls: 'cc-faq__side' }, [rv(eyebrow('Frequently asked'), 0), rv(h2, 90)]);
var link = h('p', { cls: 'cc-link-wrap' }, [h('a', { cls: 'cc-link', href: '/contact/' }, ['Get in touch'])]);
side.appendChild(link);
if (page === 'home' && CFG.PICKS.faq) {
var mq = MM('(min-width:900px)'), added = false;
var add = function () {
if (added || !mq.matches) return;
added = true;
var ph = photo(CFG.PICKS.faq, { shape: 'P', sizes: '30vw' });
if (ph) side.insertBefore(h('div', { cls: 'cc-framed' }, [ph]), link);
};
add();
if (mq.addEventListener) mq.addEventListener('change', add); else if (mq.addListener) mq.addListener(add);
}
var list = h('div', { cls: 'cc-faq__list' });
CFG.FAQ.forEach(function (it, i) {
if (it.skipOn === page) return;
var d = h('details', { cls: 'cc-faq__item', name: 'cc-faq' }, [
h('summary', {}, [h('span', { cls: 'cc-faq__q' }, [it.q]), h('i', { cls: 'cc-faq__icon', 'aria-hidden': 'true' })]),
faqAnswer(it, turn)
]);
list.appendChild(rv(d, i * 60));
});
w.appendChild(side);
w.appendChild(list);
w.appendChild(h('p', { cls: 'cc-link-wrap cc-faq__after' }, [h('a', { cls: 'cc-link', href: '/contact/' }, ['Get in touch'])]));
sec.appendChild(w);
return sec;
}
function buildIg() {
var sec = h('section', { cls: 'cc-ig cc2', id: 'cc-ig', 'aria-labelledby': 'cc-ig-h' });
var w = h('div', { cls: 'cc-wrap' });
var eb = eyebrow('Follow along', 'cc-eyebrow--c', 'h2');
eb.id = 'cc-ig-h';
w.appendChild(h('div', { cls: 'cc-ig__head' }, [
rv(eb, 0),
rv(h('a', { cls: 'cc-ig__handle', href: CFG.IG_URL, target: '_blank', rel: 'noopener', 'aria-label': CFG.IG_HANDLE + ' on Instagram' + NEWTAB }, [CFG.IG_HANDLE]), 90)
]));
var grid = h('div', { cls: 'cc-ig__grid' }), n = 0;
CFG.PICKS.ig.forEach(function (id, i) {
var t = photo(id, { shape: 'L', href: CFG.IG_URL, ext: true, label: 'Caldera Captures on Instagram' + NEWTAB, cls: 'cc-zoom',
sizes: '(max-width:767px) 31vw, 190px', min: 300, max: 1000, onerror: function (fr) { fr.style.display = 'none'; } });
if (t) { grid.appendChild(rv(t, i * 60, 'fade')); n++; }
});
if (!n) return null;
w.appendChild(grid);
sec.appendChild(w);
return sec;
}
function buildBand(b) {
b.classList.add('cc-cta', 'cc-band');
var hd = b.querySelector('h2');
if (hd) accent(hd, 'session');
var pw = b.querySelector('.fb-block-padding-wrap');
if (pw && !pw.querySelector('.cc-band__bg')) {
var ph = photo(CFG.PICKS.band, { shape: 'L', sizes: '100vw', min: 1000, cls: 'cc-band__bg' });
if (ph) pw.insertBefore(ph, pw.firstChild);
}
var contact = STORY && STORY.querySelector('.cc-contact');
var els = b.querySelector('.fb-block__elements');
if (contact && els) {
var items = all('a.cc-contact-item', contact);
if (items.length > 1) after(h('span', { cls: 'cc-contact-sep', 'aria-hidden': 'true' }, ['·']), items[0]);
var btnEl = els.querySelector('.fb-element--button');
if (btnEl) after(contact, btnEl); else els.appendChild(contact);
}
}
function watchCarousel(block) {
var tries = 0;
(function start() {
var sws = all('.swiper', block).map(function (s) { return s.swiper; }).filter(Boolean);
if (!sws.length) { if (++tries < 20) setTimeout(start, 500); return; }
requestAnimationFrame(function () { sws.forEach(function (s) { safe('swiper-update', function () { s.update(); }); }); });
if (reduceMQ.matches) { sws.forEach(function (s) { safe('swiper-stop', function () { s.autoplay && s.autoplay.stop(); }); }); return; }
var vis = true, last = [], same = [];
if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; }).observe(block);
setInterval(function () {
if (!vis || D.hidden || reduceMQ.matches) return;
sws.forEach(function (s, i) {
var t = s.wrapperEl && s.wrapperEl.style.transform;
if (t === last[i]) {
same[i] = (same[i] || 0) + 1;
if (same[i] >= 2 && s.autoplay) { safe('swiper-restart', function () { s.autoplay.stop(); s.autoplay.start(); }); same[i] = 0; }
} else same[i] = 0;
last[i] = t;
});
}, 4000);
})();
}
function pageBand(key, title) {
var mb = D.querySelector('.main-body');
if (!mb || D.querySelector('.cc-pageband')) return null;
var sec = h('section', { cls: 'cc-pageband cc2', 'aria-label': title });
var ph = photo(CFG.PAGE_PHOTOS[key], { shape: 'L', eager: true, pos: key === 'contact' ? '50% 75%' : undefined, sizes: '100vw', min: 1000, par: '.10',
onerror: function () { sec.classList.add('cc-pageband--noimg'); } });
if (ph) sec.appendChild(ph); else sec.classList.add('cc-pageband--noimg');
var isH1 = !D.querySelector('.main-body h1');
sec.appendChild(h('div', { cls: 'cc-pageband__in' }, [
rv(eyebrow('Big Island Family Photography'), 0, 'fade'),
rv(h(isH1 ? 'h1' : 'p', { cls: 'cc-pageband__h' }, [title]), 120, 'fade')
]));
mb.insertBefore(sec, mb.firstElementChild);
return sec;
}
function endBand() {
var mb = D.querySelector('.main-body');
if (!mb || D.querySelector('.cc-endband')) return null;
var sec = h('section', { cls: 'cc-endband cc2', 'aria-labelledby': 'cc-end-h' });
var ph = photo(CFG.PAGE_PHOTOS.endband, { shape: 'L', sizes: '100vw', min: 1000, par: '.06',
onerror: function () { sec.classList.add('cc-endband--noimg'); } });
if (ph) sec.appendChild(ph); else sec.classList.add('cc-endband--noimg');
var h2 = h('h2', { cls: 'cc-h2', id: 'cc-end-h' }, ['Book a Session']);
accent(h2, 'Session');
sec.appendChild(h('div', { cls: 'cc-endband__in' }, [rv(eyebrow('Big Island Family Photography'), 0), rv(h2, 90),
rv(h('div', { cls: 'cc-btns cc-btns--c' }, [btn('Book a Session', CFG.BOOK_URL, 'cc-btn--light', true), btn('Services', '/services/', 'cc-btn--line')]), 180)]));
mb.appendChild(sec);
return sec;
}
var PRICE_RE = /^(\s*[•·\-–]\s*)(\$\s?[\d,]+(?:\.\d{1,2})?)(\s*[—–-]\s*)(.+?)(\s*\([^)]*\))(\s*[—–-]\s*most popular)?(\s*)$/i;
function polishServices() {
var root = null, ps = null;
all('.main-body .text__text').some(function (t) {
var p = Array.prototype.slice.call(t.children).filter(function (x) { return x.tagName === 'P' && txt(x); });
if (p.length && /^pricing\b/i.test(txt(p[0]))) { root = t; ps = p; return true; }
return false;
});
if (!root || root.getAttribute('data-cc')) return false;
root.setAttribute('data-cc', '2');
root.classList.add('cc-pricing');
var block = up(root, '.block-container');
pageBand('services', 'Services');
var head = ps[0];
head.classList.add('cc-price-head');
markEmpty(head);
head.setAttribute('role', 'heading');
head.setAttribute('aria-level', '2');
var rows = ps.slice(1).filter(function (p) { return /^[•·\-–]\s*\$?\s*\d/.test(txt(p)); });
rows.forEach(function (p) { p.classList.add('cc-price-row'); });
var parsed = rows.map(function (p) { return p.textContent.match(PRICE_RE); });
var ok = rows.length >= 2 && parsed.every(function (m) { return m && m.slice(1).map(function (x) { return x || ''; }).join('') === m.input; });
if (!ok) { /* keep his list, styled as tidy rows */
rows.forEach(function (p) { splitLead(p, /^(\s*[•·\-–]\s*)/, function (m) { return h('span', { cls: 'cc-bullet', 'aria-hidden': 'true' }, [m[1]]); }); });
return true;
}
if (block) block.classList.add('cc-svc', 'cc-reveal-scope');
root.classList.add('cc-pricing--cards');
root.insertBefore(ghost('Packages'), head);
accent(head, 'packages');
var grid = h('div', { cls: 'cc-pkgs' });
after(grid, head);
var btnEl = block && block.querySelector('.fb-element--button');
var hisImg = block && block.querySelector('.fb-element--image');
rows.forEach(function (p, i) {
var m = parsed[i], orig = p.textContent, saved = p.innerHTML;
p.textContent = '';
p.appendChild(h('span', { cls: 'cc-bullet cc-vh' }, [m[1]]));
p.appendChild(h('span', { cls: 'cc-pkg__price' }, [m[2]]));
p.appendChild(h('span', { cls: 'cc-dash cc-vh' }, [m[3]]));
p.appendChild(h('span', { cls: 'cc-pkg__what' }, [m[4]]));
p.appendChild(h('span', { cls: 'cc-pkg__detail' }, [m[5]]));
var popular = false;
if (m[6]) {
var pm = m[6].match(/^(\s*[—–-]\s*)([\s\S]*)$/);
p.appendChild(h('span', { cls: 'cc-dash cc-vh' }, [pm[1]]));
p.appendChild(h('strong', { cls: 'cc-tag' }, [pm[2]]));
popular = true;
}
if (m[7]) p.appendChild(D.createTextNode(m[7]));
if (p.textContent !== orig) { p.innerHTML = saved; grid.appendChild(p); return; }
p.classList.add('cc-pkg__p');
var card = h('article', { cls: 'cc-pkg' + (popular ? ' cc-pkg--popular' : '') });
var ph = photo(CFG.SERVICE_PHOTOS[i], { shape: 'L', cls: 'cc-zoom', sizes: '(max-width:599px) 92vw, (max-width:1099px) 46vw, 380px' });
if (ph) { card.appendChild(ph); if (ph.__id === '7mba0r' && hisImg) hisImg.classList.add('cc-moved'); }
var body = h('div', { cls: 'cc-pkg__body' }, [p]);
body.appendChild(h('a', { cls: 'cc-btn ' + (popular ? 'cc-btn--light' : 'cc-btn--ghost'), href: CFG.BOOK_URL, target: '_blank', rel: 'noopener',
'aria-label': 'Book this session: ' + m[2].replace(/\s/g, '') + ' package (opens Square booking in a new tab)' }, ['Book this session']));
card.appendChild(body);
grid.appendChild(rv(card, i * 80));
});
if (btnEl) btnEl.classList.add('cc-svc__book');
var faq = buildFaq('services');
if (faq && block) after(faq, block);
return true;
}
function polishContactPage() {
var form = D.querySelector('.main-body .fb-element--contactForm');
if (!form) return false;
var block = up(form, '.block-container');
if (!block || block.classList.contains('cc-connect')) return true;
var mb = D.querySelector('.main-body');
var rowBlock = all('.main-body .block-container').filter(function (b) {
return b !== block && all('.fb-element--image', b).length >= 3 && !b.querySelector('.fb-element--text,.fb-element--contactForm');
})[0];
pageBand('contact', 'Contact');
block.classList.add('cc-connect', 'cc-reveal-scope');
var els = block.querySelector('.fb-block__elements');
if (!els) return true;
var kids = all(':scope > .fb-element', els);
var hEl = kids.filter(function (k) { return k.querySelector('h1,h2,h3'); })[0];
var pEl = kids.filter(function (k) { return k !== hEl && k.classList.contains('fb-element--text'); })[0];
var flower = kids.filter(function (k) { return k.classList.contains('fb-element--image'); })[0];
if (flower) flower.classList.add('cc-flower');
if (hEl) {
hEl.classList.add('cc-connect__h');
var h2 = hEl.querySelector('h1,h2,h3');
h2.classList.add('cc-h2');
accent(h2, 'Connect');
var tt = hEl.querySelector('.text__text');
if (tt) { tt.style.position = 'relative'; tt.insertBefore(ghost('Connect'), tt.firstChild); }
els.insertBefore(eyebrow('Get in touch', 'cc-connect__eyebrow'), hEl);
}
if (pEl) pEl.classList.add('cc-connect__p');
var cards = h('ul', { cls: 'cc-cards' });
[['Phone', CFG.PHONE, TEL, IC.phone], ['Email', CFG.EMAIL, 'mailto:' + CFG.EMAIL, IC.mail], ['Instagram', CFG.IG_HANDLE, CFG.IG_URL, IC.ig]].forEach(function (c, i) {
if (!c[1]) return;
var ext = /^https?:/.test(c[2]);
cards.appendChild(rv(h('li', {}, [h('a', { cls: 'cc-card', href: c[2], target: ext ? '_blank' : null, rel: ext ? 'noopener' : null,
'aria-label': ext ? c[0] + ': ' + c[1] + NEWTAB : null }, [
h('span', { cls: 'cc-card__ic' }, [svgIcon(c[3])]),
h('span', { cls: 'cc-card__t' }, [h('span', { cls: 'cc-card__l' }, [c[0]]), h('span', { cls: 'cc-card__v' }, [c[1]])])
])]), i * 90));
});
var frame = h('iframe', { title: 'Map of Kailua-Kona, Hawaii', referrerpolicy: 'no-referrer-when-downgrade', allowfullscreen: true });
var map = h('div', { cls: 'cc-mapwrap cc-map--wait' }, [
h('div', { cls: 'cc-map' }, [frame]),
h('p', { cls: 'cc-map__cap' }, [h('span', {}, [CFG.PLACES_LINE + ', HI']),
h('a', { cls: 'cc-link', href: CFG.MAP_LINK, target: '_blank', rel: 'noopener', 'aria-label': 'Open in Google Maps' + NEWTAB }, ['Open in Google Maps'])])
]);
frame.addEventListener('load', function () { if (frame.getAttribute('src')) map.classList.remove('cc-map--wait'); });
var goMap = function () { if (CFG.MAP_SRC && !frame.getAttribute('src')) frame.setAttribute('src', CFG.MAP_SRC); };
if ('IntersectionObserver' in W) {
var mio = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { mio.disconnect(); goMap(); } }, { rootMargin: '400px 0px' });
mio.observe(map);
} else goMap();
rv(map, 270);
var aside = h('div', { cls: 'cc-aside' }, [cards, map]);
els.appendChild(aside);
var leftN = all(':scope > *', els).filter(function (k) { return k !== aside && !k.classList.contains('fb-block__block-sizer'); }).length;
if (leftN > 0) aside.style.gridRow = '1 / span ' + leftN;
if (rowBlock) {
rowBlock.classList.add('cc-photorow');
all('.fb-element--image', rowBlock).forEach(function (x) { x.classList.add('cc-zoom'); });
after(rowBlock, block);
}
return true;
}
function gridFix(gridEl) {
var box = gridEl.querySelector('.fb-element-type-image-grid');
if (!box) return;
var items = all('.fb-element-type-image-grid__image-wrapper', box).slice(0, 60).map(function (w) { return w.getBoundingClientRect(); })
.filter(function (r) { return r.width > 0 && r.height > 0; });
if (items.length < 4) return;
var hg = [], vg = [];
items.forEach(function (r) {
var right = null, below = null;
items.forEach(function (o) {
if (o === r) return;
if (Math.abs(o.top - r.top) < 1 && o.left > r.right - 1 && (!right || o.left < right.left)) right = o;
if (Math.abs(o.left - r.left) < 1 && o.top > r.bottom - 1 && (!below || o.top < below.top)) below = o;
});
if (right) hg.push(right.left - r.right);
if (below) vg.push(below.top - r.bottom);
});
if (!hg.length || !vg.length) return;
var med = function (a) { a.sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 2)]; };
var hgap = med(hg), vgap = med(vg);
if (vgap < 1 && hgap > 4 && hgap < 60) { box.style.setProperty('--cc-ggap', hgap.toFixed(1) + 'px'); box.classList.add('cc-gridfix'); }
else box.classList.remove('cc-gridfix');
}
function polishGalleryPages() {
var grids = all('.main-body .fb-element--imageGrid');
if (!grids.length) return false;
var path = location.pathname;
var key = /^\/portfolio/.test(path) ? 'portfolio' : (/^\/gallery/.test(path) ? 'gallery' : null);
if (key) {
all('.main-body .block-container').some(function (b) {
var hd = b.querySelector('h1,h2');
if (!hd || b.querySelector('.fb-element--imageGrid')) return false;
b.classList.add('cc-gal-intro');
accent(hd, 'Moments');
return true;
});
pageBand(key, key === 'portfolio' ? 'Portfolio' : 'Gallery');
endBand();
}
var trimTop = function () {
var band = D.querySelector('.cc-pageband'), b = band && band.nextElementSibling;
if (!b || !b.classList.contains('block-container')) return;
var els = all('.fb-block__elements > .fb-element', b);
if (els.length !== 1 || !els[0].classList.contains('fb-element--imageGrid')) return;
b.style.marginTop = '';
var gap = els[0].getBoundingClientRect().top - band.getBoundingClientRect().bottom, want = W.innerWidth < 768 ? 28 : 56;
if (Math.abs(gap - want) > 4) b.style.marginTop = (want - gap) + 'px';
};
var run = function () { safe('trim', trimTop); grids.forEach(function (g) { safe('gridfix', function () { gridFix(g); }); }); };
run(); setTimeout(run, 300); setTimeout(run, 1500);
W.addEventListener('load', run);
var t; W.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 250); });
return true;
}
function upgradeHeader() {
var hb = D.querySelector('.block-container-type--header');
if (!hb) return;
var box = hb.parentElement;
if (box && box !== D.body && !box.classList.contains('theme-container') && box.children.length === 1) box.classList.add('cc-head');
if (HERO && box && box.classList.contains('cc-head')) H.classList.add('cc-hero-on');
var els = hb.querySelector('.fb-block__elements');
if (els && !hb.querySelector('.cc-navbook')) els.appendChild(btn('Book a Session', CFG.BOOK_URL, 'cc-navbook', true));
var navUl = hb.querySelector('#header-menu .navigation > .navigation__items');
if (navUl && !navUl.querySelector('.cc-menu-extra')) {
var row = h('span', { cls: 'cc-menu-extra__row' }, [
h('a', { cls: 'cc-menu-link', href: TEL, 'aria-label': 'Call ' + CFG.PHONE }, [svgIcon(IC.phone), CFG.PHONE]),
h('a', { cls: 'cc-menu-link', href: CFG.IG_URL, target: '_blank', rel: 'noopener', 'aria-label': 'Instagram' + NEWTAB }, [svgIcon(IC.ig), 'Instagram'])
]);
navUl.appendChild(h('li', { cls: 'cc-menu-extra' }, [btn('Book a Session', CFG.BOOK_URL, '', true), row]));
}
var t = hb.querySelector('.nav-toggle');
if (t) {
var sync = function () { t.setAttribute('aria-expanded', t.classList.contains('fb-element-type-menu__expand-menu--open') ? 'true' : 'false'); };
if ('MutationObserver' in W) new MutationObserver(sync).observe(t, { attributes: true, attributeFilter: ['class'] });
D.addEventListener('keydown', function (e) {
if ((e.key === 'Escape' || e.key === 'Esc') && t.classList.contains('fb-element-type-menu__expand-menu--open')) t.click();
});
}
var target = H.classList.contains('cc-hero-on') && box ? box : hb;
var setH = function () { H.style.setProperty('--cc-headh', Math.round(target.getBoundingClientRect().height) + 'px'); };
setH();
if ('ResizeObserver' in W) new ResizeObserver(setH).observe(target); else W.addEventListener('resize', setH);
if ('MutationObserver' in W) new MutationObserver(function () { schedule(); }).observe(H, { attributes: true, attributeFilter: ['class'] });
}
function polishFooter() {
var ft = D.querySelector('footer');
if (!ft || ft.getAttribute('data-cc')) return;
ft.setAttribute('data-cc', '1');
var emptySocial = true;
all('.fb-element--socialLinks', ft).forEach(function (s) { if (!s.querySelector('a[href]')) s.classList.add('cc-empty'); else emptySocial = false; });
var els = ft.querySelector('.fb-block__elements');
var logo = D.querySelector('.block-container-type--header img.site-logo--img');
if (els && logo) {
var la = h('a', { cls: 'cc-foot-logo', href: '/', 'aria-label': 'Caldera Captures home' }, [h('img', { src: logo.getAttribute('src'), alt: 'Caldera Captures', width: '60', height: '60', loading: 'lazy', decoding: 'async' })]);
var firstEl = els.querySelector(':scope > .fb-element');
els.insertBefore(la, firstEl || els.firstChild);
}
var cp = ft.querySelector('.fb-element--copyright p');
if (!cp) return;
cp.classList.add('cc-foot-copy');
if (CFG.PHONE || CFG.EMAIL) {
var line = el('p', 'cc-foot-contact');
if (CFG.PHONE) { var a = el('a', '', CFG.PHONE); a.href = TEL; line.appendChild(a); }
if (CFG.PHONE && CFG.EMAIL) { var dot = el('span', '', '·'); dot.setAttribute('aria-hidden', 'true'); line.appendChild(dot); }
if (CFG.EMAIL) { var m = el('a', '', CFG.EMAIL); m.href = 'mailto:' + CFG.EMAIL; line.appendChild(m); }
cp.parentNode.insertBefore(line, cp);
}
if (CFG.PLACES_LINE) cp.parentNode.insertBefore(el('p', 'cc-foot-places', CFG.PLACES_LINE + ', HI'), cp);
if (emptySocial && CFG.IG_URL) {
var soc = [h('a', { cls: 'cc-foot-ig', href: CFG.IG_URL, target: '_blank', rel: 'noopener', 'aria-label': 'Instagram' + NEWTAB },
[svgIcon(IC.ig), 'Instagram'])];
if (CFG.FB_URL) soc.push(h('a', { cls: 'cc-foot-ig cc-foot-fb', href: CFG.FB_URL, target: '_blank', rel: 'noopener', 'aria-label': 'Facebook' + NEWTAB },
[svgIcon(IC.fb), 'Facebook']));
cp.parentNode.insertBefore(h('p', { cls: 'cc-foot-social' }, soc), cp);
}
}
function bookButton() {
var b = D.getElementById('book-btn');
if (!b || b.getAttribute('data-cc')) return;
b.setAttribute('data-cc', '1');
if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', 'Book a Session' + NEWTAB);
var ctas = all('.main-body a[href*="squareup.com"]');
var onScreen = [];
var deskMQ = MM('(min-width:992px)');
function update() {
var y = W.pageYOffset || H.scrollTop || 0;
var headBook = deskMQ.matches && D.querySelector('a.cc-navbook');
b.classList.toggle('cc-show', !headBook && y > Math.min(420, W.innerHeight * 0.5) && onScreen.indexOf(true) === -1);
}
if ('IntersectionObserver' in W && ctas.length) {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (e) { onScreen[ctas.indexOf(e.target)] = e.isIntersecting; });
update();
});
ctas.forEach(function (c) { io.observe(c); });
}
W.addEventListener('scroll', update, { passive: true });
W.addEventListener('resize', update);
update();
}
function revealSafety() {
if (!('IntersectionObserver' in W)) return;
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (e) {
if (!e.isIntersecting) return;
var t = e.target;
io.unobserve(t);
setTimeout(function () {
var cs = getComputedStyle(t);
var goal = parseFloat(cs.getPropertyValue('--initial-opacity'));
if (isNaN(goal)) goal = 1;
if (!t.classList.contains('animatable--animated') && parseFloat(cs.opacity) < goal * 0.5) t.classList.add('cc-reveal');
}, 1500);
});
});
all('.main-body .animatable, footer .animatable').forEach(function (x) { if (!up(x, '.cc2')) io.observe(x); });
}
var ticking = false, parAll = [], parActive = [];
var parMQ = MM('(min-width:992px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
function navState() {
var y = W.pageYOffset || H.scrollTop || 0;
var b = D.body;
if (!b) return;
b.classList.toggle('cc-scrolled', y > 8);
b.classList.toggle('cc-solid', y > 80 || H.classList.contains('ps-no-scroll') || H.classList.contains('cc-pre'));
}
function parOn() { return parMQ.matches && H.classList.contains('cc-motion'); }
function moveFrame(fr) {
var r = fr.getBoundingClientRect(), vh = W.innerHeight;
var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
p = Math.max(-1, Math.min(1, p));
fr.__img.style.transform = 'translate3d(0,' + (-p * fr.__s * r.height).toFixed(1) + 'px,0)';
}
function frame() {
ticking = false;
navState();
if (parOn()) parActive.forEach(moveFrame);
}
function setupMotion() {
var motion = !reduceMQ.matches;
if (motion) H.classList.add('cc-motion');
var onReduce = function () {
if (reduceMQ.matches) {
H.classList.remove('cc-motion', 'cc-anim');
all('[data-cc-reveal]').forEach(function (e) { e.classList.add('is-in'); });
parAll.forEach(function (f) { f.__img.style.transform = ''; });
} else H.classList.add('cc-motion');
};
if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onReduce); else if (reduceMQ.addListener) reduceMQ.addListener(onReduce);
parAll = all('[data-cc-par]').filter(function (f) { return f.__img; });
parAll.forEach(function (f) { f.__s = parseFloat(f.getAttribute('data-cc-par')) || 0.06; });
if ('IntersectionObserver' in W && parAll.length) {
var pio = new IntersectionObserver(function (es) {
es.forEach(function (e) {
var i = parActive.indexOf(e.target);
if (e.isIntersecting && i < 0) parActive.push(e.target);
if (!e.isIntersecting && i > -1) parActive.splice(i, 1);
});
schedule();
}, { rootMargin: '200px 0px' });
parAll.forEach(function (f) { pio.observe(f); });
}
var onPar = function () { if (!parOn()) parAll.forEach(function (f) { f.__img.style.transform = ''; }); schedule(); };
if (parMQ.addEventListener) parMQ.addEventListener('change', onPar); else if (parMQ.addListener) parMQ.addListener(onPar);
var hero = D.querySelector('.cc-hero');
if (hero && 'IntersectionObserver' in W) new IntersectionObserver(function (es) { hero.classList.toggle('cc-off', !es[0].isIntersecting); }).observe(hero);
var els = all('[data-cc-reveal]');
var revealAll = function () { all('[data-cc-reveal]').forEach(function (e) { e.classList.add('is-in'); }); };
if (motion && 'IntersectionObserver' in W && els.length) {
els.forEach(function (e) { if (e.getBoundingClientRect().top < W.innerHeight) e.classList.add('is-in'); });
H.classList.add('cc-anim');
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
els.forEach(function (e) { io.observe(e); });
var sweep = function () { all('[data-cc-reveal]:not(.is-in)').forEach(function (e) { if (e.getBoundingClientRect().top < W.innerHeight) e.classList.add('is-in'); }); };
setTimeout(sweep, 3000);
setTimeout(sweep, 6000);
W.addEventListener('pageshow', function (e) { if (e.persisted) revealAll(); });
W.addEventListener('beforeprint', revealAll);
W.addEventListener('hashchange', revealAll);
}
W.addEventListener('scroll', schedule, { passive: true });
W.addEventListener('resize', schedule);
schedule();
}
function run() {
if (W.__ccV2ran) return;
W.__ccV2ran = true;
try {
collectImages();
var home = safe('story', polishStory) || false;
var built = home ? safe('home', buildHome) : false;
if (!home) {
safe('services', polishServices) ||
safe('contact', polishContactPage) ||
safe('galleries', polishGalleryPages);
}
safe('badges', badgeRow);
safe('header', upgradeHeader);
safe('footer', polishFooter);
if (!built) safe('featured', featuredToFooter);
safe('book', bookButton);
safe('motion', setupMotion);
safe('logo-alt', function () { all('img').forEach(function (i) { if (!i.getAttribute('alt') && /logo/i.test(i.getAttribute('src') || '')) i.setAttribute('alt', 'Caldera Captures Photography'); }); return true; });
setTimeout(function () { safe('reveal-safety', revealSafety); }, 400);
} finally {
navState();
unpre();
navState();
}
}
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run);
else run();
})();