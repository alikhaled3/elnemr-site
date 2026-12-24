// The sales page. All words are [Arabic, English].
const CH2 = { n: ['الفصل الثاني', 'The Second Chapter'], tel: '01113779336', u: [[['الشقة اليسرى', 'Left apartment'], 230], [['الشقة اليمنى', 'Right apartment'], 210], [['أرضي مرتفع، شقة A', 'Raised ground floor, apartment A'], 190], [['أرضي مرتفع، شقة B', 'Raised ground floor, apartment B'], 180]] };
const TX = {
  h1: ['بيتك في التجمع الخامس', 'Your home in the Fifth Settlement'], h2: ['شقق ودوبلكس وروف بواجهات كلاسيكية، من 175 إلى 470 م².', 'Apartments, duplexes and roofs behind classical façades, from 175 to 470 m².'],
  s1: ['المنطقة', 'District'], s2: ['نوع الوحدة', 'Home type'], s3: ['المساحة', 'Size'], s4: ['اعرض المشروعات', 'Show projects'],
  p1: ['المشروعات', 'Projects'],
  y1: ['الفصل الثاني: ادفع النصف، والباقي على سنة', 'The Second Chapter: pay half now, the rest over a year'], y2: ['مشروع جديد بالقرب من حي الجامعة الأمريكية. مقدم 50%، وتقسيط الباقي على سنة.', 'A new project near the American University district. 50% down payment, with the balance in instalments over one year.'],
  c1: ['احسب المقدم والأقساط', 'Work out your payments'], c2: ['اختر الوحدة', 'Choose a home'], c4: ['المقدم', 'Down payment'], c6: ['احجز على واتساب', 'Book on WhatsApp'], c7: ['اسأل عن سعر الفصل الثاني', 'Ask for Second Chapter prices'],
  f1: ['اللوتس الجنوبية: اختر الدور', 'South Lotus: choose your floor'], f2: ['ثلاث شقق في كل دور، 175 و210 م². اختر دورًا لترى المسقط والمقاسات.', 'Three apartments on each floor, 175 and 210 m². Choose a floor to see its plan and dimensions.'],
  r1: ['ادخل الشقة قبل المعاينة', 'Walk in before you visit'], r2: ['غرف مفروشة بزاوية 360 درجة من شقة اللوتس الجنوبية. اختر غرفة.', 'Furnished 360-degree rooms from the South Lotus apartment. Choose a room.'],
  o1: ['اطلع الروف', 'Step onto the roof'], o2: ['تراس مفتوح 7.32 × 7.09 م في روف الدبلوماسيين، فيلا 109. الفرش والبرجولة والإطلالة تصور مقترح.', 'An open terrace of 7.32 × 7.09 m on the roof of Diplomats Compound, Villa 109. Furniture, pergola and view are a suggested design.'], o3: ['ادخل الروف قبل الغروب', 'Enter at sunset'], o4: ['ادخل الروف بالليل', 'Enter at night'],
  q1: ['تجهيزات المبنى', 'What the building includes'], b1: ['من سابقة أعمالنا', 'From our past work'],
  e1: ['احجز موعد المعاينة', 'Arrange your viewing'], e2: ['تواصل عبر واتساب', 'Talk to us on WhatsApp'], e3: ['بعض الواجهات والمساحات الداخلية المعروضة تصميمات ثلاثية الأبعاد، والأثاث استرشادي.', 'Some façades and interiors shown are 3D designs. Furniture is indicative.'], w1: ['احجز على واتساب', 'Book on WhatsApp']
};
const FACT = [['+92', ['مشروعًا في التجمع', 'projects in the Settlement']], ['+11', ['عامًا من الخبرة', 'years of experience']], [String(Object.keys(AREAS).length), ['مناطق في القاهرة الجديدة', 'districts in New Cairo']]];
const SIZES = [['', ['كل المساحات', 'Any size']], ['0-220', ['حتى 220 م²', 'Up to 220 m²']], ['221-270', ['221 إلى 270 م²', '221 to 270 m²']], ['271-999', ['أكبر من 270 م²', 'Over 270 m²']]];
const sizes = p => p.id === 'south-lotus' ? [175, 210] : p.u.map(u => parseInt(u[1][0])).filter(n => n > 99);
const MENU = () => [['pj', L('المشروعات', 'Projects')], ['rf', L('الروف', 'The roof')], ['pay', L('نظام السداد', 'Payment plan')], ['in', L('من الداخل', 'Step inside')], ['bk', L('سابقة الأعمال', 'Past work')], ['end', L('تواصل معنا', 'Contact')]];
const onHome = () => { $('bar').classList.toggle('li', $('w').hidden && !$('menu').classList.contains('o') && scrollY > $('top').offsetHeight - 80); };
const toHome = id => { const m = { residences: 'pj' }[id] ?? id, e = m && $(m); scrollTo(0, e && e.closest('main') ? e.getBoundingClientRect().top + scrollY - 56 : 0); };
const ask = (t, tel = '01001078100') => `https://wa.me/2${tel}?text=` + encodeURIComponent(t);
const opt = (id, list) => { const v = $(id).value; $(id).innerHTML = list.map(([k, t]) => `<option value="${k}">${T_(t)}</option>`).join(''); $(id).value = v || ''; };
const cards = () => {
  const a = $('q-area').value, t = $('q-type').value, [lo, hi] = ($('q-size').value || '0-9999').split('-').map(Number), any = !$('q-size').value;
  // type and size must match the same home
  const ok = p => (!a || p.ar === a) && (p.id === 'south-lotus' ? (!t || t === 't') && sizes(p).some(n => n >= lo && n <= hi) : p.u.some(u => { const n = parseInt(u[1][0]); return (!t || u[0] === t) && (any || (n > 99 && n >= lo && n <= hi)); }));
  const r = LIST.filter(ok), wide = r.length > 4 ? 4 : r.length < 3 ? r.length : 0;
  $('ct').textContent = L(`عدد المشروعات: ${r.length}`, `${r.length} project${r.length === 1 ? '' : 's'}`);
  $('gr').innerHTML = r.map((p, i) => { const s = sizes(p), x = Math.min(...s), y = Math.max(...s), h = p.f?.find(f => f[0][1] === 'Handover'), pr = pricesOf(p.id), types = [...new Set(p.u.map(u => T_(U_[u[0]])))].join(L('، ', ', '));
    const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
    return `<article class="${i < wide ? 'w' : ''}"><a class="im" href="#${p.id}"><img src="img/${p.img[0]}${['lotus-day', 'uni', 'd109', 'v404'].includes(p.img[0]) ? '-s' : ''}.webp" alt="" loading="lazy" decoding="async"></a><h3><a href="#${p.id}">${T_(p.n)}</a></h3>${i < wide ? `<p>${T_(p.d)}</p>` : ''}<dl>${row(L('الوحدات', 'Homes'), types)}${row(L('المساحة', 'Size'), s.length ? T_(M2(x === y ? x : L(`${x} إلى ${y}`, `${x} to ${y}`))) : '')}${row(L('التسليم', 'Handover'), h && T_(h[1]))}</dl>${priceList(pr)}<div class="ac"><a class="pill red" target="_blank" rel="noopener" href="${pr.length ? wa(p) : ask(L(`السلام عليكم. أرغب في معرفة السعر ونظام السداد لمشروع ${p.n[0]}.`, `Hello. I would like the price and payment plan for ${p.n[1]}.`), p.tel)}">${pr.length ? L('احجز معاينة', 'Book a viewing') : L('السعر ونظام السداد', 'Price and payment plan')}</a><a class="tl" href="#${p.id}">${tour(p) ? L('شاهدها من الداخل', 'See inside') : L('التفاصيل', 'Details')}</a></div></article>`; }).join('');
  $('no').hidden = r.length > 0; $('no').textContent = L('لا يوجد مشروع بهذه المواصفات الآن. غيّر المساحة أو المنطقة.', 'No project matches yet. Try another size or district.'); };
const pay = () => { const x = PRICES[$('unit').value || 0], p = PROJ.find(q => q.id === x.p), f = n => L(`${Math.round(n).toLocaleString('en')} جنيه`, `EGP ${Math.round(n).toLocaleString('en')}`), r = x.t - x.d;
  $('tt').textContent = f(x.t); $('dn').textContent = f(x.d); $('rl').textContent = L(`الباقي على ${FOR_(x.mo)}`, `Balance over ${FOR_(x.mo)}`); $('rs').textContent = f(r); $('mo').textContent = L(`نحو ${f(r / x.mo)} شهريًا لو القسط شهري`, `About ${f(r / x.mo)} a month if paid monthly`); $('sp').style.gridTemplateColumns = `${x.d}fr ${r}fr`;
  $('cs').textContent = x.c ? L(`كاش: ${f(x.c)}، توفر ${f(x.t - x.c)}`, `Cash: ${f(x.c)}, saving ${f(x.t - x.c)}`) : ''; $('cw').href = ask(L(`السلام عليكم. أرغب في حجز معاينة: ${p.n[0]}، ${x.n[0]}.`, `Hello. I would like to view ${p.n[1]}, ${x.n[1]}.`), p.tel); };
const homeWords = () => {
  document.title = L('النمر جروب للتطوير العقاري', 'El Nemr Group Developments');
  document.querySelectorAll('[data-k]').forEach(e => e.textContent = T_(TX[e.dataset.k]));
  opt('q-area', [['', ['كل المناطق', 'All districts']], ...Object.entries(AREAS).filter(([k]) => PROJ.some(p => p.ar === k))]); opt('q-type', [['', ['كل الأنواع', 'Any type']], ...Object.entries(U_)]); opt('q-size', SIZES);
  $('fg3').innerHTML = FACT.map(([n, t]) => `<div><b>${n}</b><span>${T_(t)}</span></div>`).join('');
  $('pu').innerHTML = CH2.u.map(([n, m]) => `<li><span>${T_(n)}</span><b>${T_(M2(m))}</b></li>`).join('');
  opt('unit', PRICES.map((x, i) => [i, [0, 1].map(k => `${PROJ.find(p => p.id === x.p).n[k]}${k ? ', ' : '، '}${x.n[k]}`)])); if (!$('unit').value) $('unit').value = '0'; $('c2').href = ask(L('السلام عليكم. أرغب في معرفة أسعار مشروع الفصل الثاني.', 'Hello. I would like the prices for The Second Chapter.'), CH2.tel);
  $('fb3').innerHTML = FS(TOUR['south-lotus'].fl).map(k => `<button data-f="${k}">${T_(FLN[k])}<small>${L('3 شقق', '3 apartments')}</small></button>`).join('');
  $('ro').innerHTML = ['rec', 'liv', 'mas', 'kit'].map(r => `<button data-r="${r}"><span><img src="img/room-lotus_${r}.webp" alt="" loading="lazy"></span><b>${T_(RM[r])}</b></button>`).join('');
  $('sl').innerHTML = SPEC.map(s => `<li>${T_(s)}</li>`).join('');
  $('wg').innerHTML = PAST.map(([i, n]) => `<figure><img src="img/${i}.webp" alt="" loading="lazy"><figcaption>${T_(n)}</figcaption></figure>`).join('');
  $('pv').textContent = L('→', '←'); $('nx').textContent = L('←', '→'); $('pv').ariaLabel = L('السابق', 'Previous'); $('nx').ariaLabel = L('التالي', 'Next');
  $('wa').href = $('wf').href = wa(); cards(); pay(); };
new IntersectionObserver((q, o) => { if (q.some(x => x.isIntersecting)) { o.disconnect(); $('fc3').innerHTML = facadeSVG(TOUR['south-lotus'], 'lotus-night'); } }, { rootMargin: '700px' }).observe($('fc3'));
const lit = k => document.querySelectorAll('#fl3 [data-f]').forEach(g => g.classList.toggle('h', g.dataset.f === k));
$('fl3').onpointerover = e => lit(e.target.closest('[data-f]')?.dataset.f ?? null);
$('fl3').onclick = e => { const b = e.target.closest('[data-f]'); if (b) openP(PROJ.find(p => p.id === 'south-lotus'), b.dataset.f); };
$('ro').onclick = e => { const b = e.target.closest('button'); if (b) showRoom('south-lotus', b.dataset.r); };
$('rf').onclick = e => { const b = e.target.closest('button'); if (b) showRoom('diplomats-109', b.dataset.r, '1', 'r'); };
$('se').onsubmit = e => { e.preventDefault(); cards(); toHome('pj'); }; $('se').onchange = cards; $('unit').onchange = pay;
const slide = d => $('wg').scrollBy({ left: d * (LI ? 1 : -1) * 346, behavior: still ? 'auto' : 'smooth' });
$('pv').onclick = () => slide(-1); $('nx').onclick = () => slide(1); $('wg').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); slide(LI ? d : -d); } };
addEventListener('scroll', onHome, { passive: true });
words(); if (location.hash) route();
