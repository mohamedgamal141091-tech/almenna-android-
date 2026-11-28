'use strict';
/* المنة 2.3.0 — الإضافات الجديدة:
   ١) الربط المباشر بالسنة: لا يُعرض إلا حديث من الكتب التسعة ذكره مفسر عند الآية (مع إمكان إظهار الكل من الإعدادات)، وأُضيف عشرون تفسيرًا جديدًا إلى الربط.
   ٢) القراءات: عند الضغط على الآية تظهر كل القراءات في كلماتها من المصاحف الثمانية بالروايات، والنشر، وشروح الشاطبية والطيبة وكتب القراءات.
   ٣) الأذكار: حصن المسلم كاملًا، وأذكار الكتب التسعة مرتبة على الأبواب، وكتب الأذكار.
   ٤) المكتبة: مصادر موسوعة التفسير المأثور وكتب القراءات والأذكار كاملة داخل التطبيق، مع البحث والفهرس.
   يعتمد على app.js وx-core.js وx-views.js لأنه يُحمّل بعدها. */
(function () {
  const $m = document.getElementById('main');
  const V = window.V23 = {};
  const byId = (id) => document.getElementById(id);
  const cache = {};
  async function data(rel) {
    if (cache[rel] !== undefined) return cache[rel];
    let v = null;
    try { const t = await window.api.data(rel); v = t ? JSON.parse(t) : null; } catch { v = null; }
    cache[rel] = v; return v;
  }
  V.data = data;
  const RW = {
    hafs: ['حفص عن عاصم', 'عاصم', 'hafs'], shouba: ['شعبة عن عاصم', 'عاصم', 'shouba'],
    qaloon: ['قالون عن نافع', 'نافع', 'qaloon'], warsh: ['ورش عن نافع', 'نافع', 'warsh'],
    bazzi: ['البزي عن ابن كثير', 'ابن كثير', 'bazzi'], qumbul: ['قنبل عن ابن كثير', 'ابن كثير', 'qumbul'],
    doori: ['الدوري عن أبي عمرو', 'أبو عمرو', 'doori'], soosi: ['السوسي عن أبي عمرو', 'أبو عمرو', 'soosi'],
  };
  const RW_ORDER = ['qaloon', 'warsh', 'bazzi', 'qumbul', 'doori', 'soosi', 'shouba'];
  const TEN = 'نافع المدني، وابن كثير المكي، وأبو عمرو البصري، وابن عامر الشامي، وعاصم وحمزة والكسائي الكوفيون، وأبو جعفر المدني، ويعقوب البصري، وخلف العاشر';

  // ---------------------------------------------------------------- خطوط مصاحف الروايات
  (function fonts() {
    const css = Object.values(RW).map(([, , k]) => `@font-face{font-family:"kfg-${k}";src:url("fonts/${k}.woff2") format("woff2");font-display:swap}`).join('');
    const st = document.createElement('style'); st.textContent = css + '.rw-hafs,.ayah-text,.x-ayah,ul.qw .w{font-family:"kfg-hafs","Amiri","Noto Naskh Arabic",serif}' +
      Object.values(RW).map(([, , k]) => `.rw-${k}{font-family:"kfg-${k}","Noto Naskh Arabic",serif}`).join('');
    document.head.appendChild(st);
  })();

  // ---------------------------------------------------------------- ١) الربط المباشر بالسنة
  const NINE = new Set(['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'malik', 'ahmad', 'darimi']);
  const _entries = window.entriesFor;
  window.entriesFor = entriesFor = async function (s, a) {   // eslint-disable-line no-global-assign
    const list = await _entries(s, a);
    S.linkHidden = 0;
    if (S.settings.strictLinks === false) return list;
    const out = list.filter((e) => e.manual || (e.r && e.r.length && e.h.every((id) => NINE.has(id.split(':')[0]))));
    S.linkHidden = list.length - out.length;
    return out;
  };
  const _hart = window.hadithArticle;
  window.hadithArticle = hadithArticle = async function (e, num) {   // eslint-disable-line no-global-assign
    let h = await _hart(e, num);
    if (e.r && e.r.length) {
      const names = [...new Set(e.r.map((r) => SRC_NAME(r[0])))];
      h = h.replace('</h3>', `</h3><p class="mufs"><span class="lbl">ربط مباشر: ذكره عند هذه الآية ${names.length > 1 ? `${ar(names.length)} من المفسرين` : 'من المفسرين'}:</span> ${esc(names.join('، '))}</p>`);
    }
    return h;
  };
  const _sun = TYPE_VIEWS.sunnah;
  TYPE_VIEWS.sunnah = async function () {
    let h = await _sun();
    const strict = S.settings.strictLinks !== false;
    const note = strict
      ? `<p class="note strict">منهج الربط: لا يُعرض هنا إلا حديث من الكتب التسعة ذكره أحد المفسرين عند هذه الآية بعينها، ومعه كلام المفسر بنصه.${S.linkHidden ? ` واستُبعد ${ar(S.linkHidden)} من الأحاديث لم يذكرها مفسر عند الآية.` : ''}
        <button type="button" data-v23="strict-off">إظهار كل الأحاديث المرتبطة</button></p>`
      : `<p class="note">تعرض الآن كل الأحاديث المرتبطة بالآية، ومنها ما لم يذكره مفسر. <button type="button" data-v23="strict-on">الاقتصار على ما ذكره المفسرون</button></p>`;
    return h.replace('</h2>', '</h2>' + note);
  };

  // آثار الصحابة والتابعين: زر يفتح الأثر في مصدره من مكتبة التطبيق
  const SRCMAP = [
    [/عبد الرزاق[^،.]*(?:مصنف|المصنف)/, 'oi_cabdrazzaqsancanimusannaf'], [/عبد الرزاق/, 'oi_cabdrazzaqsancanitafsir'],
    [/ابن أبي شيبة/, 'oi_ibnabishaybamusannaf'], [/ابن المنذر/, 'oi_ibnmundhirnaysaburitafsirquran'],
    [/سعيد بن منصور/, 'oi_ibnmansurkhurasanitafsirminsunansacid'], [/الحاكم/, 'oi_hakimnaysaburimustadrak'],
    [/يحيى بن سل[اّ]م/, 'oi_yahyaibnsallamtafsir'], [/الطبراني في الأوسط/, 'oi_tabaranimucjamawsat'], [/الطبراني/, 'oi_tabaranimucjamkabir'],
    [/البيهقي في (?:شعب|الشعب)/, 'oi_bayhaqishucabiman'], [/البيهقي في (?:دلائل|الدلائل)/, 'oi_bayhaqidalailnubuwwa'],
    [/الأسماء والصفات/, 'oi_bayhaqiasmawasifat'], [/البيهقي في البعث/, 'oi_bayhaqibacthwanushur'], [/البيهقي/, 'oi_bayhaqisunankubra'],
    [/أبو الشيخ/, 'oi_abushaykhisbahanicuzma'], [/مجاهد/, 'oi_mujahidibnjabrtafsir'], [/الثوري/, 'oi_sufyanthawritafsir'],
    [/ابن وهب/, 'oi_ibnwahbqurashitafsirquran'], [/أبو نعيم/, 'oi_abunucaymisbahanihilyatawliya'], [/ابن سعد/, 'oi_ibnsacdtabaqatkubra'],
    [/هناد/, 'oi_hannadibnsarizuhd'], [/أحمد في الزهد/, 'oi_ibnhanbalzuhd'], [/ابن المبارك/, 'oi_ibnmubarakzuhd'], [/ابن خزيمة/, 'oi_ibnkhuzaymanaysaburisahih'],
    [/البزار/, 'oi_abubakrbazzarbahrzakhkhar'], [/أبو يعلى/, 'oi_abuyaclamawsilimusnad'], [/الدارقطني/, 'oi_daraqutnisunan'], [/ابن الضريس/, 'oi_ibnduraysfadailquran'],
    [/المصاحف/, 'oi_ibnabidawudsijistanimasahif'], [/النحاس/, 'oi_abujacfarnahhasnasikhwamansukh'], [/الواحدي/, 'oi_ibnahmadwahidinaysaburiasbabnuzul'],
    [/مقاتل/, 'oi_muqatilibnsulaymantafsirmuqatil'],
  ];
  function athQuery(t) {
    let x = String(t || '').replace(/-[^-]{0,120}-/g, ' ').replace(/^\s*(?:و?عن|وعن)\s+[^،:]{0,60}[،:]?/, ' ').replace(/^[^:]{0,80}?قال[^:]{0,30}:/, ' ');
    x = x.replace(/﴿[^﴾]*﴾/g, ' ').replace(/[«»"“”().\[\]،:؛!؟=-]/g, ' ');
    const w = norm(x).split(' ').filter((q) => q.length >= 3 && !['مثله', 'نحوه', 'قوله', 'قال', 'قالوا'].includes(q));
    if (w.length < 3) return '';
    const mid = Math.max(0, Math.floor(w.length / 2) - 2);
    return w.slice(mid, mid + 4).join(' ');
  }
  const TAFSRC = [[/ابن جرير/, 'tabari'], [/ابن أبي حاتم/, 'ibnabihatim'], [/تفسير البغوي|البغوي/, 'baghawi'], [/الثعلبي/, 'tha3labi']];
  const _ath = window.atharArticle;
  window.atharArticle = atharArticle = function (x, i) {   // eslint-disable-line no-global-assign
    let h = _ath(x, i);
    const src = String(x.x || '').split(/وعزاه|عزاه/)[0];
    const found = [];
    for (const [re, key] of SRCMAP) { const m = src.match(re); if (m && !found.some((f) => f[1] === key)) found.push([m.index, key]); }
    const seen = new Set(); const books = found.sort((p, q) => p[0] - q[0]).map((f) => f[1]).filter((k) => { const t = (LIBMETA[k] || {}).title || k; if (seen.has(t)) return false; seen.add(t); return true; });
    const tafs = TAFSRC.filter(([re]) => re.test(src)).map(([, k]) => k).filter((k) => taf(k));
    const q = athQuery(x.t);
    const btns = tafs.map((k) => `<button type="button" data-v23="taf-at" data-key="${k}">افتح الموضع في ${esc(taf(k).short)}</button>`)
      .concat(q ? books.slice(0, 2).map((k) => `<button type="button" data-v23="ath-src" data-key="${k}" data-q="${esc(q)}">ابحث عن الأثر في «${esc((LIBMETA[k] || {}).title || k)}»</button>`) : []);
    if (btns.length) h = h.replace(/<\/article>$/, `<p class="actions">${btns.join(' ')}</p></article>`);
    return h;
  };

  // ---------------------------------------------------------------- المكتبة
  let LIB = [];
  const LIBMETA = {};
  const LIBCAT = { mathur: 'مصادر موسوعة التفسير المأثور', qiraat: 'كتب القراءات: الشاطبية والطيبة وشروحهما وأمهات كتب القراءات', adhkar: 'كتب الأذكار' };
  async function loadLib() {
    if (LIB.length) return LIB;
    LIB = (await data('src/library.json')) || [];
    LIB.forEach((b) => { LIBMETA[b.key] = b; });
    return LIB;
  }
  V.loadLib = loadLib;
  loadLib();
  function pageMarks(t) {
    return esc(t).replace(/\(ج(\d+)ص(\d+)\)/g, (_m, v, p) => `<span class="page">[${+v > 1 ? 'ج' + ar(v) + ' ' : ''}ص ${ar(p)}]</span>`)
      .replace(/﴿([^﴾]*)﴾/g, '<span class="q">﴿$1﴾</span>');
  }
  V.pageMarks = pageMarks;
  async function bookIndex(key) { return data(`src/${key}/index.json`); }
  async function bookPart(key, p) { return data(`src/${key}/${p}.json`); }
  function libRow(b) {
    const size = b.words > 1e6 ? `${ar((b.words / 1e6).toFixed(1))} مليون كلمة` : `${ar(Math.round(b.words / 1000))} ألف كلمة`;
    return `<div class="book-row"><div class="t"><strong>${esc(b.title)}</strong> — ${esc(b.author)}<br><span class="muted">موجود في التطبيق، نحو ${size}.</span></div>
      <button type="button" data-v23="lib-open" data-key="${b.key}">قراءة</button> <button type="button" data-v23="lib-search-in" data-key="${b.key}">بحث فيه</button></div>`;
  }
  VIEWS.library = async function () {
    await loadLib();
    let h = `<h2>المكتبة</h2><p class="summary">كتب كاملة داخل التطبيق تعمل بلا إنترنت: المصادر التي أخذت منها «موسوعة التفسير المأثور» أقوال الصحابة والتابعين، وكتب القراءات وشروح الشاطبية وطيبة النشر، وكتب الأذكار. نصوصها من مشروع OpenITI المفتوح المأخوذ من المكتبة الشاملة.</p>
      <form data-v23f="lib-search" class="search-row"><label for="lib-q">ابحث في كل كتب المكتبة</label> <input id="lib-q" type="search" size="24">
      <select id="lib-cat" aria-label="القسم"><option value="">كل الأقسام</option>${Object.entries(LIBCAT).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select>
      <button type="submit" class="primary">بحث</button></form><div id="lib-res" aria-live="polite"></div>`;
    for (const [c, name] of Object.entries(LIBCAT)) {
      const list = LIB.filter((b) => b.cat === c);
      h += `<h2>${esc(name)} (${ar(list.length)})</h2>${list.map(libRow).join('')}`;
    }
    h += `<p class="note">تفسيرا الطبري وابن أبي حاتم والدر المنثور وتفسير البغوي والثعلبي — وهي من أكبر مصادر الموسوعة — تجدها في «المصادر والمراجع» مع كتب التفسير، وتُحمّل سورةً سورة. وكتب الحديث التسعة موجودة في التطبيق أصلًا.</p>`;
    $m.innerHTML = h;
  };
  async function openBook(key, part, sec, para, query) {
    const back = S.view === 'libbook' ? S.libBack : { view: S.view, focus: document.activeElement && document.activeElement.id };
    S.libState = { key, part: +part || 0, sec: +sec || 0, para: para == null ? null : +para, q: query || '' };
    S.libBack = back;
    await go('libbook');
  }
  V.openBook = openBook;
  VIEWS.libbook = async function () {
    const R = S.libState; const m = await bookIndex(R.key);
    if (!m) { $m.innerHTML = '<p class="bad">تعذّر فتح الكتاب.</p>'; return; }
    const P = await bookPart(R.key, R.part) || [];
    R.sec = Math.min(Math.max(0, R.sec), P.length - 1);
    const s = P[R.sec] || { h: '', p: [] };
    const tocI = m.toc.findIndex((t) => t[2] === R.part && t[3] === R.sec);
    const opts = m.toc.length <= 1500 ? m.toc.map((t, i) => `<option value="${i}"${i === tocI ? ' selected' : ''}>${'— '.repeat(Math.max(0, t[1] - 1))}${esc(t[0].slice(0, 80))}</option>`).join('') : '';
    let h = `<button type="button" data-v23="lib-back">رجوع</button>
      <h2>${esc(m.title)}</h2><p class="src">${esc(m.author)}</p>
      <div class="nav-ayah" role="group" aria-label="التنقل في الكتاب">
        ${opts ? `<label for="lib-toc">الفهرس</label> <select id="lib-toc" data-v23c="lib-toc">${opts}</select>` : ''}
        <form data-v23f="lib-in" class="inline"><label for="lib-inq">بحث في الكتاب</label> <input id="lib-inq" type="search" size="14" value="${esc(R.q || '')}"> <button type="submit">بحث</button></form>
        <form data-v23f="lib-page" class="inline"><label for="lib-pg">الصفحة</label> <input id="lib-pg" type="text" inputmode="numeric" size="5" placeholder="ج:ص"> <button type="submit">انتقال</button></form>
      </div><div id="lib-inres" aria-live="polite"></div>
      <h3 id="lib-h" tabindex="-1">${esc(s.h)}</h3><p class="src">الموضع ${ar(tocI + 1)} من ${ar(m.toc.length)}</p><div class="reader">`;
    s.p.forEach((p, i) => {
      const hit = R.para === i;
      h += `<p id="lp-${i}"${hit ? ' class="hl" tabindex="-1"' : ''}>${hit ? '<span class="sr-only">الموضع المطلوب: </span>' : ''}${pageMarks(p)}</p>`;
    });
    h += `</div><p><button type="button" data-v23="lib-step" data-d="-1"${tocI <= 0 ? ' disabled' : ''}>الموضع السابق</button>
      <button type="button" data-v23="lib-step" data-d="1"${tocI >= m.toc.length - 1 ? ' disabled' : ''}>الموضع التالي</button>
      <button type="button" data-v23="lib-copy">نسخ هذا الموضع</button> <button type="button" data-v23="lib-back">رجوع</button></p>`;
    $m.innerHTML = h;
    const tgt = R.para != null && byId('lp-' + R.para);
    setTimeout(() => { const el = tgt || byId('lib-h'); el.focus(); el.scrollIntoView({ block: 'center' }); }, 60);
    if (R.q && R.autoSearch) { R.autoSearch = false; searchBooks([R.key], R.q, byId('lib-inres'), 40); }
  };
  async function searchBooks(keys, q, box, limit) {
    const terms = norm(q).split(' ').filter(Boolean);
    if (!terms.length) { box.innerHTML = '<p class="bad">اكتب كلمة للبحث.</p>'; return; }
    box.innerHTML = '<p class="loading" tabindex="-1">جاري البحث…</p>';
    const res = []; let scanned = 0;
    for (const key of keys) {
      const m = await bookIndex(key); if (!m) continue;
      for (let p = 0; p < m.parts && res.length < limit; p++) {
        const P = await bookPart(key, p) || [];
        P.forEach((s, si) => s.p.forEach((t, qi) => {
          if (res.length >= limit) return;
          const nt = norm(t);
          if (terms.every((x) => nt.includes(x))) res.push([key, p, si, qi, s.h, t]);
        }));
        scanned++;
        if (scanned % 6 === 0) { box.firstChild && (box.firstChild.textContent = `جاري البحث… وُجد ${ar(res.length)}`); await new Promise((r) => setTimeout(r, 0)); }
      }
      if (res.length >= limit) break;
    }
    const first = terms[0];
    box.innerHTML = `<p tabindex="-1">${res.length ? `وُجد ${ar(res.length)}${res.length >= limit ? ' (أول النتائج)' : ''}` : 'لا توجد نتائج. جرّب كلمات أقل.'}</p>
      <ol class="results">${res.map(([k, p, si, qi, hd, t]) => {
        const i = norm(t).indexOf(first); const raw = t.replace(/\(ج\d+ص\d+\)/g, '');
        const cut = raw.slice(Math.max(0, Math.floor(i * raw.length / Math.max(1, norm(t).length)) - 60), 260 + Math.max(0, i));
        return `<li><strong>${esc((LIBMETA[k] || {}).title || '')}</strong> — ${esc(hd.slice(0, 60))}<br>${esc(cut.slice(0, 260))}…
          <br><button type="button" data-v23="lib-goto" data-key="${k}" data-p="${p}" data-s="${si}" data-q="${qi}">افتح الموضع</button></li>`;
      }).join('')}</ol>`;
    const f = box.querySelector('p'); if (f) f.focus();
    announce(res.length ? `${res.length} نتيجة` : 'لا توجد نتائج');
  }
  V.searchBooks = searchBooks;

  // ---------------------------------------------------------------- الاستماع إلى الآية بالرواية المختارة
  // التلاوات من mp3quran.net مع توقيت كل آية، والترقيم فيها ترقيم الرواية نفسها، فنحوّل رقم آية حفص إلى رقمها في الرواية
  const RREC = {
    hafs: [['h', 'محمود خليل الحصري', 'everyayah:Husary_128kbps']],
    qaloon: [[270, 'محمود خليل الحصري', 'mahmoud-husary/r5'], [75, 'علي بن عبد الرحمن الحذيفي', 'ali-hudhaifi/r2'], [208, 'الدوكالي محمد العالم', 'dokali-alim/r1']],
    warsh: [[120, 'محمود خليل الحصري', 'mahmoud-husary/r3'], [14, 'ياسين الجزائري', 'yassen-jazairi/r1'], [80, 'عمر القزابري', 'omar-kazabri/r1'], [16, 'العيون الكوشي', 'laayoun-kouchi/r1'], [134, 'محمد سايد', 'muhammad-saayed/r1']],
    bazzi: [[296, 'عكاشة كميني', 'okasha-kameny/r2']], qumbul: [],
    doori: [[269, 'محمود خليل الحصري', 'mahmoud-husary/r4']], soosi: [[65, 'عبد الرشيد صوفي', 'abdulrasheed-sufi/r2']],
    shouba: [[305, 'علي بن عبد الرحمن الحذيفي', 'ali-hudhaifi/r3']],
  };
  V.RREC = RREC;
  const pad3 = (n) => String(n).padStart(3, '0');
  function recOf(r) { const L = RREC[r] || []; const want = (S.settings.rwRec || {})[r]; return L.find((x) => String(x[0]) === String(want)) || L[0]; }
  async function timings(id, s) {
    const k = `almenna.rwt.${id}.${s}`;
    try { const c = localStorage.getItem(k); if (c) return JSON.parse(c); } catch { /* none */ }
    const t = JSON.parse(await window.MennaNet.withMirrors([`https://mp3quran.net/api/v3/ayat_timing?surah=${s}&read=${id}`], 30000));
    const out = (Array.isArray(t) ? t : []).map((x) => [+x.ayah, +x.start_time, +x.end_time]);
    try { localStorage.setItem(k, JSON.stringify(out)); } catch { /* full */ }
    return out;
  }
  let rwAudio = null, rwStop = null;
  function stopRw() { if (rwAudio) { rwAudio.pause(); rwAudio.src = ''; } rwAudio = null; if (rwStop) rwStop(); rwStop = null; }
  V.stopRw = stopRw;
  async function playRw(r, s, a, btn) {
    stopRw();
    const rec = recOf(r);
    if (!rec) { alertMsg(`لا توجد تلاوة مسجلة بتوقيت الآيات لرواية ${RW[r][0]} حتى الآن.`); return; }
    const label = btn ? btn.textContent : '';
    const setBtn = (t) => { if (btn) btn.textContent = t; };
    setBtn('جاري التحميل…'); announce(`جاري تحميل الآية برواية ${RW[r][0]} بصوت ${rec[1]}`);
    let src, from = 0, to = null;
    try {
      if (r === 'hafs') {
        src = `https://everyayah.com/data/Husary_128kbps/${pad3(s)}${pad3(a)}.mp3`;
      } else {
        const R = await data(`qiraat/riwayat/${s}.json`);
        const m = R && R[String(a)] && R[String(a)].m && R[String(a)].m[r];
        const T = await timings(rec[0], s);
        if (!T.length) throw new Error('no timing');
        const find = (n) => T.find((x) => x[0] === n);
        if (m) { const x1 = find(m[0]), x2 = find(m[1]); if (!x1 || !x2) throw new Error('no ayah'); from = x1[1]; to = x2[2]; }
        else if (a === 1) { const x1 = find(1); to = x1 ? x1[1] : null; }   // البسملة في الفاتحة ليست آية في هذه الرواية
        else throw new Error('no map');
        src = `https://server.mp3quran.net/${rec[2]}/${pad3(s)}.mp3`.replace('server.mp3quran.net', 'cdn.mp3quran.net/audio');
      }
    } catch (e) { setBtn(label); alertMsg('تعذّر تحميل التلاوة. تحقق من الإنترنت.'); return; }
    const au = new Audio(); rwAudio = au; au.preload = 'auto'; au.src = src;
    rwStop = () => setBtn(label);
    au.addEventListener('loadedmetadata', () => { if (from) au.currentTime = from / 1000; au.play().catch(() => { setBtn(label); alertMsg('تعذّر تشغيل الصوت.'); }); }, { once: true });
    au.addEventListener('playing', () => { setBtn('إيقاف الاستماع'); }, { once: true });
    au.addEventListener('timeupdate', () => { if (to && au.currentTime * 1000 >= to) { stopRw(); announce('انتهت الآية'); } });
    au.addEventListener('ended', () => stopRw());
    au.addEventListener('error', () => { setBtn(label); alertMsg('تعذّر تشغيل التلاوة. تحقق من الإنترنت.'); });
  }
  V.playRw = playRw;
  function listenBtn(r, short) {
    const rec = recOf(r);
    if (!rec) return `<span class="muted">لا توجد تلاوة لرواية ${RW[r][0].split(' عن ')[0]} بتوقيت الآيات بعد.</span>`;
    return `<button type="button" data-v23="rw-play" data-r="${r}">استمع${short ? ` (${RW[r][0].split(' عن ')[0]})` : ` برواية ${RW[r][0]} — ${rec[1]}`}</button>`;
  }

  // ---------------------------------------------------------------- ٢) القراءات
  function groupRw(dif) {
    const g = new Map();
    for (const r of RW_ORDER) {
      if (!dif[r]) continue;
      const [kind, w] = dif[r];
      const k = kind + '|' + w.replace(/[\u06d6-\u06dc\u06de\u06e9\s]/g, '');
      if (!g.has(k)) g.set(k, { kind, w, rs: [] });
      g.get(k).rs.push(r);
    }
    return [...g.values()];
  }
  function whoRead(rs) {
    const byQ = {};
    rs.forEach((r) => { (byQ[RW[r][1]] = byQ[RW[r][1]] || []).push(RW[r][0].split(' عن ')[0]); });
    return Object.entries(byQ).map(([q, list]) => {
      const all = { 'نافع': 2, 'ابن كثير': 2, 'أبو عمرو': 2, 'عاصم': 1 }[q];
      return list.length >= all ? `${q} (${list.join(' و')})` : `${list.join(' و')} عن ${q === 'أبو عمرو' ? 'أبي عمرو' : q}`;
    }).join('، و');
  }
  async function riwayatHtml(s, a) {
    const R = await data(`qiraat/riwayat/${s}.json`);
    const e = R && R[String(a)];
    if (!e) return '<p class="note">تعذّر تحميل بيانات الروايات.</p>';
    const words = e.w || [];
    const farsh = [], usul = [];
    for (const [, hw, dif] of words) {
      for (const g of groupRw(dif)) (g.kind === 'f' ? farsh : usul).push([hw, g]);
    }
    const line = ([hw, g]) => `<li><span class="w">﴿${esc(hw.replace(/[ۖۗۚۛۙۘ۞]/g, ''))}﴾</span> قرأها ${esc(whoRead(g.rs))}: <span class="rwd rw-${g.rs[0]}">«${esc(g.w.replace(/[ۖۗۚۛۙۘ۞]/g, ''))}»</span>، وبقية الروايات كرواية حفص.<br><span class="rw-listen">${g.rs.map((r) => listenBtn(r, true)).join(' ')} ${listenBtn('hafs', true)}</span></li>`;
    let h = `<h3>القراءات في كلمات الآية من مصاحف الروايات</h3>
      <p class="summary">مقارنة الآية بقراءة حفص بنصها في سبعة مصاحف أخرى طبعها مجمع الملك فهد بالروايات: قالون وورش عن نافع، والبزي وقنبل عن ابن كثير، والدوري والسوسي عن أبي عمرو، وشعبة عن عاصم.</p>`;
    if (!farsh.length && !usul.length) h += '<p>لا خلاف بين هذه الروايات الثمان في كلمات هذه الآية.</p>';
    if (farsh.length) h += `<h4>اختلاف في حروف الكلمات أو حركاتها (فرش الحروف) — ${ar(farsh.length)}</h4><ul class="qw">${farsh.map(line).join('')}</ul>`;
    if (usul.length) h += `<details><summary>اختلافات الأداء والأصول (صلة الميم وهاء الكناية، والإمالة، وتخفيف الهمز، والنقل) — ${ar(usul.length)}</summary><ul class="qw">${usul.map(line).join('')}</ul></details>`;
    h += `<details class="rw-box" open><summary>الآية في مصاحف الروايات الثمان، مع الاستماع إلى كل رواية</summary><dl class="rw-list">${['hafs'].concat(RW_ORDER).map((r) => `<dt>رواية ${RW[r][0]}</dt><dd class="rw-${r}" lang="ar">${esc((e.t || {})[r] || '')}</dd>
        <dd class="rw-ctl">${listenBtn(r)}${(RREC[r] || []).length > 1 ? ` <label>القارئ <select data-v23c="rw-rec" data-r="${r}">${RREC[r].map((x) => `<option value="${x[0]}"${String(x[0]) === String((recOf(r) || [])[0]) ? ' selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>` : ''}</dd>`).join('')}</dl></details>
      <p class="src">وبقية القراء العشرة (ابن عامر، وحمزة، والكسائي، وأبو جعفر، ويعقوب، وخلف) تجد قراءاتهم في «النشر» و«الموسوعة القرآنية» وشروح الطيبة أدناه.</p>`;
    return h;
  }
  function tafGroupsHtml(list, a, title, author, intro) {
    const gs = groups(list || []);
    const gi = groupForAyah(gs, a);
    let h = `<section class="book"><h3>${esc(title)}</h3><p class="src">${esc(author)}</p>`;
    if (gi < 0 || !gs[gi][2].trim()) h += `<p class="summary">${intro}</p>`;
    else {
      const [a1, a2, text] = gs[gi];
      if (a1 !== a2) h += `<p class="src">الكلام عن الآيات ${ar(a1)} إلى ${ar(a2)}</p>`;
      h += `<div class="reader">${paragraphs(text).map(([, p]) => `<p>${richText(p)}</p>`).join('')}</div>`;
    }
    return h + '</section>';
  }
  async function qbooksHtml(s, a) {
    await loadLib();
    const I = await data(`qiraat/idx/${s}.json`);
    const refs = (I && I[String(a)]) || [];
    if (!refs.length) return `<h3>في شروح الشاطبية والطيبة وكتب القراءات</h3><p class="summary">لم يُعثر على كلام في كتب القراءات عند هذه الآية بعينها؛ فقد يكون الخلاف فيها من الأصول المذكورة في أبوابها العامة، أو لا خلاف فيها. افتح الكتاب من «المكتبة» للقراءة.</p>`;
    const order = LIB.filter((b) => b.cat === 'qiraat').map((b) => b.key);
    refs.sort((x, y) => order.indexOf(x[0]) - order.indexOf(y[0]));
    let h = `<h3>في الشاطبية وطيبة النشر وشروحهما وكتب القراءات — ${ar(refs.length)} من الكتب</h3>
      <p class="summary">مواضع ذكرت كلمات هذه الآية في كتب القراءات، مرتبطة بسورتها، وكل موضع يُفتح في كتابه.</p>`;
    for (const [key, ...locs] of refs) {
      const b = LIBMETA[key] || { title: key, author: '' };
      h += `<section class="book"><h4>${esc(b.title)}</h4><p class="src">${esc(b.author)}</p>`;
      for (const [p, si, qi] of locs.slice(0, 3)) {
        const P = await bookPart(key, p);
        const t = P && P[si] && P[si].p[qi];
        if (!t) continue;
        h += `<div class="reader"><p>${pageMarks(t.length > 900 ? t.slice(0, 900) + ' …' : t)}</p></div>
          <button type="button" data-v23="lib-goto" data-key="${key}" data-p="${p}" data-s="${si}" data-q="${qi}">افتح الموضع في الكتاب</button>`;
      }
      h += '</section>';
    }
    return h;
  }
  TYPE_VIEWS.qiraat = async function () {
    const s = S.settings.surah, a = S.settings.ayah;
    const [rw, nashr, maws, books] = await Promise.all([riwayatHtml(s, a), data(`qiraat/nashr/${s}.json`), data(`qiraat/mawsoa/${s}.json`), qbooksHtml(s, a)]);
    const ms = extra('durrmasun');
    return `<h2 id="type-h">القراءات القرآنية في الآية</h2>
      <p class="summary">القراء العشرة: ${TEN}. يجمع هذا القسم ما في الآية من القراءات من المصاحف المطبوعة بالروايات، ثم كلام ابن الجزري في «النشر»، ثم شروح الشاطبية والطيبة وأمهات كتب القراءات.</p>
      <nav class="jump" aria-label="أقسام القراءات"><button type="button" data-v23="jump" data-t="q-rw">الروايات</button> <button type="button" data-v23="jump" data-t="q-nashr">النشر</button> <button type="button" data-v23="jump" data-t="q-maws">الموسوعة القرآنية</button> <button type="button" data-v23="jump" data-t="q-books">الشاطبية والطيبة وكتب القراءات</button></nav>
      <div id="q-rw">${rw}</div>
      <div id="q-nashr">${tafGroupsHtml(nashr, a, 'النشر في القراءات العشر', 'الإمام شمس الدين ابن الجزري (ت 833 هـ)', 'لم يذكر ابن الجزري في «النشر» خلافًا عند هذه الآية بعينها في فرش الحروف؛ وأحكام الأصول (المد والإمالة والهمز وغيرها) في أبوابها من الكتاب.')}</div>
      <div id="q-maws">${tafGroupsHtml(maws, a, 'القراءات في الموسوعة القرآنية', 'من الموسوعة القرآنية (تجمع المتواتر والشاذ)', 'لم تذكر الموسوعة قراءة في هذه الآية.')}</div>
      <div id="q-books">${books}</div>
      ${ms ? `<div id="q-durr"><button type="button" data-v23="durr">عرض «الدر المصون» للسمين الحلبي عند الآية (يُحمّل من الإنترنت أول مرة)</button></div>` : ''}`;
  };
  TYPES.forEach((t) => { if (t[0] === 'qiraat') t[1] = 'القراءات القرآنية والروايات (اضغط على الآية)'; });
  TYPE_NAME.qiraat = 'القراءات القرآنية والروايات';

  // الضغط على الآية يعرض قراءاتها
  $m.addEventListener('click', (e) => {
    const t = e.target.closest('#ayah-text');
    if (t && S.view === 'ayah' && S.settings.ttype !== 'qiraat') { setType('qiraat'); }
  });
  const _ayahView = VIEWS.ayah;
  VIEWS.ayah = async function () {
    stopRw();
    await _ayahView();
    const box = $m.querySelector('.ayah-box');
    if (box && !box.querySelector('[data-v23="show-qiraat"]')) {
      const at = byId('ayah-text');
      if (at) { at.setAttribute('role', 'button'); at.tabIndex = 0; at.title = 'اضغط لعرض القراءات في هذه الآية'; at.classList.toggle('uth', S.settings.script === 'uthmani'); }
      box.insertAdjacentHTML('beforeend', `<p class="ayah-acts"><button type="button" data-v23="show-qiraat">القراءات في هذه الآية</button> <button type="button" data-v23="show-sunnah">تفسيرها بالسنة</button></p>`);
    }
  };
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.id === 'ayah-text') { e.preventDefault(); setType('qiraat'); }
  });

  // ---------------------------------------------------------------- ٣) الأذكار
  VIEWS.azkar = async function () {
    const tab = S.settings.azTab || 'hisn';
    const tabs = [['hisn', 'حصن المسلم'], ['sunnah', 'أذكار الكتب التسعة'], ['books', 'كتب الأذكار']];
    let h = `<h2>الأذكار</h2><div class="seg" role="group" aria-label="أقسام الأذكار">${tabs.map(([k, l]) => `<button type="button" data-v23="az-tab" data-t="${k}" aria-pressed="${k === tab}">${l}</button>`).join('')}</div>`;
    if (tab === 'hisn') {
      const H = await data('azkar/hisn.json') || {};
      const names = Object.keys(H);
      const ch = S.settings.azHisn;
      if (ch && H[ch]) {
        const c = H[ch];
        h += `<button type="button" data-v23="az-hisn" data-c="">رجوع إلى أبواب حصن المسلم</button><h3 id="az-h" tabindex="-1">${esc(ch)}</h3>
          ${(c.text || []).map((t, i) => `<article class="item zikr"><p class="matn">${esc(t)}</p>${c.footnote && c.footnote[i] ? `<p class="src">التخريج: ${esc(c.footnote[i])}</p>` : ''}
          <button type="button" data-v23="az-count" data-i="${i}" aria-live="polite">العدّاد: ${ar((S.azCount || {})[ch + i] || 0)}</button></article>`).join('')}
          ${(c.footnote || []).length > (c.text || []).length ? `<h4>التخريج والحواشي</h4><ol>${c.footnote.slice((c.text || []).length).map((f) => `<li>${esc(f)}</li>`).join('')}</ol>` : ''}
          <p><button type="button" data-v23="az-hisn-step" data-d="-1">الباب السابق</button> <button type="button" data-v23="az-hisn-step" data-d="1">الباب التالي</button></p>`;
      } else {
        h += `<p class="summary">«حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني، كاملًا بأبوابه (${ar(names.length)} بابًا) وتخريجه.</p>
          <p><label for="az-f">تصفية الأبواب</label> <input id="az-f" type="search" data-v23i="az-filter" size="18"></p>
          <ol class="az-list" id="az-list">${names.map((n) => `<li><button type="button" data-v23="az-hisn" data-c="${esc(n)}">${esc(n)}</button></li>`).join('')}</ol>`;
      }
    } else if (tab === 'sunnah') {
      const D = await data('azkar/sunnah.json') || { cats: [], items: [] };
      const c = S.settings.azCat || D.cats[0][0];
      const items = D.items.filter((x) => x.c === c);
      const BN = Object.fromEntries(S.meta.books.map((b) => [b.code, b.title]));
      h += `<p class="summary">أحاديث الأذكار والأدعية من الكتب التسعة: من كتاب الدعوات في صحيح البخاري، وكتاب الذكر والدعاء في صحيح مسلم، وكتاب الدعوات في الترمذي، والاستعاذة في النسائي، وأبواب الدعاء في أبي داود وابن ماجه، وما في الموطأ ومسند أحمد وسنن الدارمي من الأذكار. مجموعها ${ar(D.items.length)} حديثًا، مرتبة على الأبواب.</p>
        <p><label for="az-cat">الباب</label> <select id="az-cat" data-v23c="az-cat">${D.cats.map(([k, n]) => `<option value="${k}"${k === c ? ' selected' : ''}>${esc(n)} (${ar(D.items.filter((x) => x.c === k).length)})</option>`).join('')}</select></p>
        <h3 id="az-h" tabindex="-1">${esc((D.cats.find((x) => x[0] === c) || [, ''])[1])} (${ar(items.length)})</h3>
        ${items.map((x, i) => `<article class="item zikr"><h4>${ar(i + 1)}. ${esc(BN[x.b] || x.b)}، رقم ${ar(x.n)} <span class="grade ${x.s}">${{ S: 'صحيح أو حسن', U: 'لم يُحكم عليه', W: 'ضعيف' }[x.s] || ''}</span></h4>
          <p class="matn">${esc(x.t)}</p>${x.gl ? `<p class="src">الحكم: ${esc(x.gl)}</p>` : ''}
          <button type="button" data-act="open-hadith" data-id="${esc(x.id)}">افتح الحديث في كتابه</button></article>`).join('')}`;
    } else {
      await loadLib();
      h += `<p class="summary">كتب الأذكار كاملة داخل التطبيق.</p>${LIB.filter((b) => b.cat === 'adhkar').map(libRow).join('')}`;
    }
    $m.innerHTML = h;
  };

  // ---------------------------------------------------------------- إضافة المكتبة إلى المصادر والمراجع، والإعدادات، والرئيسية، والقائمة
  const _sources = VIEWS.sources;
  VIEWS.sources = async function () {
    await _sources(); await loadLib();
    const main = S.meta.tafsirs.filter((t) => t.role === 'new');
    const h2 = [...$m.querySelectorAll('h2')].find((x) => x.textContent.startsWith('كتب مساعدة'));
    if (h2 && main.length) h2.insertAdjacentHTML('beforebegin', `<h2>كتب التفسير المضافة في الإصدار ٢٫٣ (${ar(main.length)})</h2><p class="summary">عشرون تفسيرًا (ومعها تفسيران معاصران مختصران) دخلت في الربط بين الآيات والأحاديث، وتُقرأ كاملة بعد تحميلها.</p>${main.map(tafRow).join('')}`);
    $m.insertAdjacentHTML('beforeend', `<h2>المكتبة: مصادر التفسير المأثور وكتب القراءات والأذكار (${ar(LIB.length)} كتابًا)</h2>
      <p class="summary">موجودة كاملة في التطبيق. <button type="button" data-view-go="library" class="primary">فتح المكتبة</button></p>`);
  };
  const _settings = VIEWS.settings;
  VIEWS.settings = async function () {
    await _settings();
    $m.insertAdjacentHTML('afterbegin', `<fieldset class="v23-set"><legend>منهج الربط بالسنة</legend>
      <label><input type="checkbox" data-v23c="strict"${S.settings.strictLinks !== false ? ' checked' : ''}> لا أعرض إلا حديثًا من الكتب التسعة ذكره مفسر عند الآية بعينها (موصى به)</label></fieldset>`);
  };
  const _home = VIEWS.home;
  VIEWS.home = async function () {
    await _home();
    const tiles = [['ayah', 'الآية وتفسيرها', 'التفسير بالسنة والمفسرين'], ['qiraat', 'القراءات', 'كل القراءات في الآية'], ['azkar', 'الأذكار', 'حصن المسلم وأذكار السنة'],
      ['library', 'المكتبة', 'مصادر المأثور والقراءات'], ['mushaf', 'القراءة المتصلة', 'تلاوة واستماع'], ['search', 'البحث', 'في الآيات والأحاديث']];
    const h = $m.querySelector('h2');
    const html = `<nav class="tiles" aria-label="الوصول السريع">${tiles.map(([v, t, d]) => `<button type="button" class="tile" data-v23="tile" data-v="${v}"><strong>${t}</strong><span>${d}</span></button>`).join('')}</nav>`;
    if (h) h.insertAdjacentHTML('afterend', html); else $m.insertAdjacentHTML('afterbegin', html);
  };
  if (typeof MENU !== 'undefined') {
    const i = MENU.findIndex((x) => x[0] === 'mushaf');
    MENU.splice(i + 1, 0, ['azkar', 'الأذكار وحصن المسلم'], ['library', 'المكتبة: مصادر المأثور والقراءات']);
    if (typeof applyMenu === 'function') try { applyMenu(); } catch { /* not ready */ }
  }

  // ---------------------------------------------------------------- الأحداث
  $m.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-v23]'); if (!b) return;
    const d = b.dataset; const act = d.v23;
    try {
      switch (act) {
        case 'strict-off': S.settings.strictLinks = false; save(); await VIEWS.ayah(); focusId('type-h'); announce('تعرض الآن كل الأحاديث'); break;
        case 'strict-on': S.settings.strictLinks = true; save(); await VIEWS.ayah(); focusId('type-h'); announce('يعرض ما ذكره المفسرون فقط'); break;
        case 'show-qiraat': setType('qiraat'); break;
        case 'rw-play': if (rwAudio && b.textContent === 'إيقاف الاستماع') { stopRw(); announce('أُوقف'); } else await playRw(d.r, S.settings.surah, S.settings.ayah, b); break;
        case 'show-sunnah': setType('sunnah'); break;
        case 'jump': focusId(d.t); { const el = byId(d.t); const hh = el && el.querySelector('h3'); if (hh) { hh.tabIndex = -1; hh.focus(); } } break;
        case 'durr': { const box = byId('q-durr'); box.innerHTML = '<p class="loading">جاري التحميل…</p>'; box.innerHTML = await bookAtAyah(extra('durrmasun'), S.settings.surah, S.settings.ayah); const hh = box.querySelector('h3'); if (hh) { hh.tabIndex = -1; hh.focus(); } break; }
        case 'taf-at': {
          const t = taf(d.key); const s = S.settings.surah, a = S.settings.ayah;
          announce('جاري فتح ' + t.short);
          const gs = await ensurePart(t, s);
          if (!gs) { alertMsg('تعذّر تحميل الكتاب. تحقق من الإنترنت.'); break; }
          const gi = Math.max(0, groupForAyah(gs, a)); await openSource(d.key, s, gi, 0); break;
        }
        case 'tile': if (d.v === 'qiraat') { S.settings.ttype = 'qiraat'; save(); await go('ayah'); } else await go(d.v); break;
        case 'lib-open': await openBook(d.key, 0, 0, null); break;
        case 'lib-search-in': S.libState = { key: d.key, part: 0, sec: 0, para: null, q: '' }; S.libBack = { view: S.view }; await go('libbook'); focusId('lib-inq'); break;
        case 'lib-goto': await openBook(d.key, d.p, d.s, d.q, S.libState && S.view === 'libbook' ? S.libState.q : ''); break;
        case 'lib-back': { const bk = S.libBack || { view: 'library' }; await go(bk.view || 'library'); if (bk.focus) focusId(bk.focus); break; }
        case 'lib-step': {
          const R = S.libState; const m = await bookIndex(R.key);
          const i = m.toc.findIndex((t) => t[2] === R.part && t[3] === R.sec) + (+d.d);
          if (m.toc[i]) { R.part = m.toc[i][2]; R.sec = m.toc[i][3]; R.para = null; await VIEWS.libbook(); }
          break;
        }
        case 'lib-copy': { const t = [...$m.querySelectorAll('.reader p')].map((p) => p.textContent).join('\n'); try { await navigator.clipboard.writeText(t); announce('نُسخ النص'); } catch { alertMsg('تعذّر النسخ'); } break; }
        case 'ath-src': S.libState = { key: d.key, part: 0, sec: 0, para: null, q: d.q, autoSearch: true }; S.libBack = { view: S.view, focus: '' }; await go('libbook'); break;
        case 'az-tab': S.settings.azTab = d.t; save(); await VIEWS.azkar(); focusId('main'); { const x = $m.querySelector(`[data-t="${d.t}"]`); if (x) x.focus(); } break;
        case 'az-hisn': S.settings.azHisn = d.c; save(); await VIEWS.azkar(); focusId(d.c ? 'az-h' : 'az-list'); break;
        case 'az-hisn-step': {
          const H = await data('azkar/hisn.json'); const names = Object.keys(H); const i = names.indexOf(S.settings.azHisn) + (+d.d);
          if (names[i]) { S.settings.azHisn = names[i]; save(); await VIEWS.azkar(); focusId('az-h'); }
          break;
        }
        case 'az-count': { S.azCount = S.azCount || {}; const k = S.settings.azHisn + d.i; S.azCount[k] = (S.azCount[k] || 0) + 1; b.textContent = `العدّاد: ${ar(S.azCount[k])}`; if (navigator.vibrate) navigator.vibrate(15); break; }
        default: break;
      }
    } catch (err) { alertMsg('حدث خطأ: ' + err.message); }
  });
  $m.addEventListener('change', async (e) => {
    const t = e.target; const c = t.dataset.v23c; if (!c) return;
    if (c === 'rw-rec') { S.settings.rwRec = Object.assign({}, S.settings.rwRec, { [t.dataset.r]: t.value }); save(); stopRw(); const bt = t.closest('dd').querySelector('[data-v23="rw-play"]'); if (bt) bt.outerHTML = listenBtn(t.dataset.r); announce('تم اختيار القارئ'); }
    if (c === 'strict') { S.settings.strictLinks = t.checked; save(); announce(t.checked ? 'يعرض ما ذكره المفسرون فقط' : 'يعرض كل الأحاديث'); }
    if (c === 'az-cat') { S.settings.azCat = t.value; save(); await VIEWS.azkar(); focusId('az-cat'); }
    if (c === 'lib-toc') { const m = await bookIndex(S.libState.key); const x = m.toc[+t.value]; if (x) { S.libState.part = x[2]; S.libState.sec = x[3]; S.libState.para = null; await VIEWS.libbook(); } }
  });
  $m.addEventListener('input', (e) => {
    if (e.target.dataset.v23i === 'az-filter') {
      const q = norm(e.target.value);
      $m.querySelectorAll('#az-list li').forEach((li) => { li.hidden = q && !norm(li.textContent).includes(q); });
    }
  });
  $m.addEventListener('submit', async (e) => {
    const f = e.target.dataset.v23f; if (!f) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (f === 'lib-search') {
      await loadLib(); const cat = byId('lib-cat').value;
      await searchBooks(LIB.filter((b) => !cat || b.cat === cat).map((b) => b.key), byId('lib-q').value, byId('lib-res'), 60);
    } else if (f === 'lib-in') {
      S.libState.q = byId('lib-inq').value;
      await searchBooks([S.libState.key], S.libState.q, byId('lib-inres'), 60);
    } else if (f === 'lib-page') {
      const v = byId('lib-pg').value.replace(/[٠-٩]/g, (x) => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).split(/[:/ ]+/).map(Number).filter((x) => x > 0);
      const [vol, pg] = v.length >= 2 ? v : [1, v[0]];
      const m = await bookIndex(S.libState.key);
      let best = null;
      for (const t of m.toc) { if (t.length >= 6 && (t[4] < vol || (t[4] === vol && t[5] <= pg))) best = t; }
      if (best) { S.libState.part = best[2]; S.libState.sec = best[3]; S.libState.para = null; await VIEWS.libbook(); } else alertMsg('لم أجد هذه الصفحة');
    }
  }, true);
})();
