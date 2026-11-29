'use strict';
/* المنة 2.4 — مواقيت الصلاة والأذان واتجاه القبلة، وواجهة حديثة بأيقونات وشريط تنقل سفلي.
   يُحمّل بعد x-v23.js ويستعمل ما في app.js وx-core.js وx-views.js. */
(function () {
  const $m = document.getElementById('main');
  const byId = (id) => document.getElementById(id);
  const P = (window.MennaEnv && window.MennaEnv.P) || {};
  const pr = () => (S.settings.prayer = S.settings.prayer || {});
  const V = window.V24 = {};

  // ================================================================ الأيقونات (SVG مخفية عن قارئ الشاشة)
  const IC = {
    home: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    ayah: 'M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0zM12 5.5V19',
    index: 'M5 6h14M5 12h14M5 18h9',
    mushaf: 'M6 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2zM9 8h6M9 12h6',
    hifz: 'M12 3a6 6 0 0 0-6 6c0 2.4 1.3 3.8 2.5 5 .8.8 1.5 1.6 1.5 3h4c0-1.4.7-2.2 1.5-3 1.2-1.2 2.5-2.6 2.5-5a6 6 0 0 0-6-6zM10 20h4',
    wird: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 13l2.5 2.5L16 11',
    notes: 'M7 3h10a1 1 0 0 1 1 1v17l-6-4-6 4V4a1 1 0 0 1 1-1z',
    tadabburi: 'M12 3v2M5.6 5.6 7 7M3 12h2M19 12h2M17 7l1.4-1.4M8 16a5 5 0 1 1 8 0c-.8.9-1 1.6-1 3H9c0-1.4-.2-2.1-1-3zM10 21h4',
    search: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 20 20',
    sources: 'M4 4h4v16H4zM10 4h4v16h-4zM16.5 4.5l3.5 1-4 15-3.5-1z',
    library: 'M4 4h4v16H4zM10 4h4v16h-4zM16.5 4.5l3.5 1-4 15-3.5-1z',
    update: 'M20 11a8 8 0 0 0-14.5-4.5M4 4v3h3M4 13a8 8 0 0 0 14.5 4.5M20 20v-3h-3',
    tools: 'M14.5 6.5a4 4 0 0 0 5 5L12 19a2 2 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2zM5 5l3 3',
    settings: 'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.1V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.9 11H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 0z',
    features: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
    help: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01',
    azkar: 'M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z',
    prayer: 'M12 2l1.5 3h-3zM6 21V11a6 6 0 0 1 12 0v10M3 21h18M10 21v-4a2 2 0 0 1 4 0v4M4 21V13M20 21V13',
    qibla: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM15.5 8.5 13 13l-4.5 2.5L11 11z',
    qiraat: 'M4 6h16M4 12h10M4 18h7M17 13v6M14 16h6',
    menu: 'M4 7h16M4 12h16M4 17h16',
    clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7v5l3 2',
    bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
    pin: 'M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11zM12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',
  };
  const icon = (k, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${IC[k] || IC.features}"/></svg>`;
  V.icon = icon;

  // ================================================================ حساب مواقيت الصلاة (طريقة PrayTimes الفلكية)
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const dsin = (d) => Math.sin(d * D2R), dcos = (d) => Math.cos(d * D2R), dtan = (d) => Math.tan(d * D2R);
  const darcsin = (x) => Math.asin(x) * R2D, darccos = (x) => Math.acos(x) * R2D, darctan2 = (y, x) => Math.atan2(y, x) * R2D, darccot = (x) => Math.atan(1 / x) * R2D;
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  const METHODS = {
    egypt: ['الهيئة المصرية العامة للمساحة', 19.5, 17.5], makkah: ['أم القرى (مكة المكرمة)', 18.5, '90'], mwl: ['رابطة العالم الإسلامي', 18, 17],
    karachi: ['جامعة العلوم الإسلامية بكراتشي', 18, 18], isna: ['الجمعية الإسلامية لأمريكا الشمالية', 15, 15], dubai: ['الإمارات (دبي)', 18.2, 18.2],
    kuwait: ['الكويت', 18, 17.5], qatar: ['قطر', 18, '90'], jordan: ['الأردن', 18, 18], algeria: ['الجزائر', 18, 17], morocco: ['المغرب', 19, 17],
    tunisia: ['تونس', 18, 18], turkey: ['تركيا (رئاسة الشؤون الدينية)', 18, 17], france: ['فرنسا (اتحاد المنظمات الإسلامية)', 12, 12],
  };
  function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
  function sunPos(jd) {
    const D = jd - 2451545.0, g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g), 360), e = 23.439 - 0.00000036 * D;
    const RA = fix(darctan2(dcos(e) * dsin(L), dcos(L)) / 15, 24);
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: q / 15 - RA };
  }
  function computeTimes(date, lat, lng, opt) {
    const y = date.getFullYear(), mo = date.getMonth() + 1, d = date.getDate();
    const jd = julian(y, mo, d) - lng / (15 * 24);
    const M = METHODS[opt.method] || METHODS.egypt;
    const asrF = opt.asr === 'hanafi' ? 2 : 1;
    const midDay = (t) => fix(12 - sunPos(jd + t).eqt, 24);
    const angleTime = (angle, t, ccw) => {
      const { decl } = sunPos(jd + t); const noon = midDay(t);
      const v = darccos((-dsin(angle) - dsin(decl) * dsin(lat)) / (dcos(decl) * dcos(lat))) / 15;
      return noon + (ccw ? -v : v);
    };
    const asrTime = (f, t) => { const { decl } = sunPos(jd + t); return angleTime(-darccot(f + dtan(Math.abs(lat - decl))), t); };
    let T = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, isha: 18 };
    for (let i = 0; i < 2; i++) {
      const p = (k) => T[k] / 24;
      T = { fajr: angleTime(M[1], p('fajr'), true), sunrise: angleTime(0.833, p('sunrise'), true), dhuhr: midDay(p('dhuhr')),
        asr: asrTime(asrF, p('asr')), sunset: angleTime(0.833, p('sunset')), isha: typeof M[2] === 'number' ? angleTime(M[2], p('isha')) : 18 };
    }
    T.maghrib = T.sunset;
    if (typeof M[2] !== 'number') T.isha = T.maghrib + (+M[2] + (opt.ramadan ? 30 : 0)) / 60;
    // خطوط العرض العالية: طريقة الزاوية
    const night = fix(T.sunrise - T.sunset, 24);
    const adj = (time, base, angle, ccw) => { const portion = angle / 60 * night; const diff = ccw ? fix(base - time, 24) : fix(time - base, 24); return (isNaN(time) || diff > portion) ? base + (ccw ? -portion : portion) : time; };
    T.fajr = adj(T.fajr, T.sunrise, M[1], true);
    if (typeof M[2] === 'number') T.isha = adj(T.isha, T.sunset, M[2]);
    const off = opt.offsets || {};
    const out = {};
    for (const k of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']) {
      let h = T[k] - lng / 15 + (k === 'dhuhr' ? (opt.dhuhrMin || 0) / 60 : 0) + (+off[k] || 0) / 60;
      out[k] = new Date(Date.UTC(y, mo - 1, d) + Math.round(h * 3600) * 1000);
    }
    out.midnight = new Date((out.maghrib.getTime() + (out.fajr.getTime() + 864e5)) / 2);
    out.lastThird = new Date(out.maghrib.getTime() + (out.fajr.getTime() + 864e5 - out.maghrib.getTime()) * 2 / 3);
    return out;
  }
  V.computeTimes = computeTimes;
  const PNAME = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  const FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const fmt = (d) => d.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
  const hijri = (d) => { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch { return ''; } };
  const greg = (d) => d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  // ================================================================ المدن والموقع
  const CITIES = [
    ['أسيوط', 27.1809, 31.1837], ['القاهرة', 30.0444, 31.2357], ['الجيزة', 30.0131, 31.2089], ['الإسكندرية', 31.2001, 29.9187], ['سوهاج', 26.5591, 31.6948],
    ['قنا', 26.1551, 32.716], ['الأقصر', 25.6872, 32.6396], ['أسوان', 24.0889, 32.8998], ['المنيا', 28.1099, 30.7503], ['بني سويف', 29.0661, 31.0994],
    ['الفيوم', 29.3084, 30.8428], ['طنطا', 30.7865, 31.0004], ['المنصورة', 31.0409, 31.3785], ['الزقازيق', 30.5877, 31.502], ['دمنهور', 31.0341, 30.4682],
    ['كفر الشيخ', 31.1107, 30.9388], ['شبين الكوم', 30.5503, 31.0106], ['بنها', 30.4591, 31.1786], ['دمياط', 31.4165, 31.8133], ['بورسعيد', 31.2653, 32.3019],
    ['الإسماعيلية', 30.5965, 32.2715], ['السويس', 29.9668, 32.5498], ['الغردقة', 27.2579, 33.8116], ['مرسى مطروح', 31.3543, 27.2373], ['العريش', 31.1316, 33.7984],
    ['الطور', 28.2364, 33.617], ['الخارجة', 25.439, 30.5586], ['مكة المكرمة', 21.4225, 39.8262], ['المدينة المنورة', 24.4672, 39.6111], ['الرياض', 24.7136, 46.6753],
    ['جدة', 21.4858, 39.1925], ['دبي', 25.2048, 55.2708], ['أبوظبي', 24.4539, 54.3773], ['الكويت', 29.3759, 47.9774], ['الدوحة', 25.2854, 51.531],
    ['المنامة', 26.2285, 50.586], ['مسقط', 23.588, 58.3829], ['عمّان', 31.9454, 35.9284], ['القدس', 31.7683, 35.2137], ['دمشق', 33.5138, 36.2765],
    ['بيروت', 33.8938, 35.5018], ['بغداد', 33.3152, 44.3661], ['الخرطوم', 15.5007, 32.5599], ['طرابلس', 32.8872, 13.1913], ['تونس', 36.8065, 10.1815],
    ['الجزائر', 36.7538, 3.0588], ['الرباط', 34.0209, -6.8416], ['إسطنبول', 41.0082, 28.9784], ['لندن', 51.5074, -0.1278],
  ];
  function loc() { const p = pr(); if (p.lat != null) return { name: p.city || 'موقعي', lat: +p.lat, lng: +p.lng }; return { name: 'أسيوط', lat: 27.1809, lng: 31.1837, def: true }; }
  async function locate() {
    let pos = null;
    try {
      if (P.Geolocation) {
        const perm = await P.Geolocation.requestPermissions().catch(() => null);
        if (perm && perm.location === 'denied') throw new Error('denied');
        pos = await P.Geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout: 20000, maximumAge: 600000 });
      } else {
        pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { timeout: 20000, maximumAge: 600000 }));
      }
    } catch (e) { return null; }
    const lat = pos.coords.latitude, lng = pos.coords.longitude;
    let near = CITIES[0], best = 1e9;
    for (const c of CITIES) { const dd = (c[1] - lat) ** 2 + ((c[2] - lng) * Math.cos(lat * D2R)) ** 2; if (dd < best) { best = dd; near = c; } }
    const km = Math.sqrt(best) * 111;
    return { lat, lng, city: km < 40 ? near[0] : `موقعي (قرب ${near[0]})` };
  }
  function opts() { const p = pr(); return { method: p.method || 'egypt', asr: p.asr || 'shafii', offsets: p.offsets || {}, ramadan: !!p.ramadan }; }
  function today(d) { const L = loc(); return computeTimes(d || new Date(), L.lat, L.lng, opts()); }
  V.today = today;
  function nextPrayer(now) {
    now = now || new Date();
    const t = today(now);
    for (const k of FIVE) if (t[k] > now) return { k, at: t[k], t };
    const tm = new Date(now.getTime() + 864e5);
    const t2 = today(tm); return { k: 'fajr', at: t2.fajr, t };
  }
  V.nextPrayer = nextPrayer;
  function left(ms) {
    const m = Math.max(0, Math.round(ms / 60000)); const h = Math.floor(m / 60), mm = m % 60;
    const hs = h ? (h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : `${ar(h)} ${h <= 10 ? 'ساعات' : 'ساعة'}`) : '';
    const ms2 = mm ? (mm === 1 ? 'دقيقة' : mm === 2 ? 'دقيقتان' : `${ar(mm)} ${mm <= 10 ? 'دقائق' : 'دقيقة'}`) : '';
    return [hs, ms2].filter(Boolean).join(' و') || 'أقل من دقيقة';
  }

  // ================================================================ الأذان: الإشعارات المجدولة
  const SOUNDS = { makkah: 'أذان مكة', madinah: 'أذان المدينة', classic: 'أذان بصوت آخر', fajr: 'أذان الفجر (الصلاة خير من النوم)', none: 'صوت الإشعار العادي' };
  async function ensureChannels(LN) {
    if (!LN.createChannel) return;
    for (const k of Object.keys(SOUNDS)) {
      const ch = { id: `adhan_${k}`, name: `المنة — ${SOUNDS[k]}`, description: 'تنبيه دخول وقت الصلاة', importance: 5, visibility: 1, vibration: true, lights: true };
      if (k !== 'none') ch.sound = `adhan_${k}.ogg`;
      await LN.createChannel(ch).catch(() => {});
    }
    await LN.createChannel({ id: 'adhan_pre', name: 'المنة — تنبيه قبل الصلاة', importance: 4, visibility: 1, vibration: true }).catch(() => {});
  }
  async function scheduleAdhan(interactive) {
    const LN = P.LocalNotifications;
    const p = pr();
    if (!LN) { if (interactive) alertMsg('الأذان والتنبيهات تعمل في تطبيق الهاتف فقط.'); return false; }
    try {
      const pend = await LN.getPending().catch(() => ({ notifications: [] }));
      const mine = (pend.notifications || []).filter((n) => n.id >= 8000 && n.id < 9000).map((n) => ({ id: n.id }));
      if (mine.length) await LN.cancel({ notifications: mine }).catch(() => {});
      if (!p.adhanOn) return true;
      if (interactive) { const perm = await LN.requestPermissions(); if (perm.display !== 'granted') { alertMsg('لم يُسمح بالإشعارات. اسمح بها من إعدادات الهاتف.'); return false; } }
      await ensureChannels(LN);
      const L = loc(); const now = Date.now(); const list = [];
      const on = p.on || {}; const pre = +p.pre || 0;
      for (let day = 0; day < 6; day++) {
        const t = today(new Date(now + day * 864e5));
        FIVE.forEach((k, i) => {
          if (on[k] === false) return;
          const at = t[k];
          if (at.getTime() > now + 5000) {
            const snd = k === 'fajr' && p.fajrSound !== 'same' ? 'fajr' : (p.sound || 'makkah');
            list.push({ id: 8000 + day * 10 + i, title: `حان الآن وقت صلاة ${PNAME[k]}`, body: `${fmt(at)} — ${L.name}. «حيّ على الصلاة، حيّ على الفلاح»`, channelId: `adhan_${snd}`, sound: snd === 'none' ? undefined : `adhan_${snd}.ogg`, schedule: { at, allowWhileIdle: true }, extra: { prayer: k } });
          }
          if (pre > 0 && at.getTime() - pre * 60000 > now + 5000) {
            list.push({ id: 8500 + day * 10 + i, title: `بقي ${left(pre * 60000)} على صلاة ${PNAME[k]}`, body: `تُقام صلاة ${PNAME[k]} الساعة ${fmt(at)}`, channelId: 'adhan_pre', schedule: { at: new Date(at.getTime() - pre * 60000), allowWhileIdle: true } });
          }
        });
      }
      if (list.length) await LN.schedule({ notifications: list });
      p.scheduledAt = now; save();
      return true;
    } catch (e) { if (interactive) alertMsg('تعذّر ضبط الأذان: ' + e.message); return false; }
  }
  V.scheduleAdhan = scheduleAdhan;
  // إعادة الجدولة كل يوم عند فتح التطبيق
  setTimeout(() => { const p = pr(); if (p.adhanOn && (!p.scheduledAt || Date.now() - p.scheduledAt > 12 * 3600e3)) scheduleAdhan(false); }, 4000);

  let preview = null;
  function playPreview(k, btn) {
    if (preview) { preview.pause(); preview = null; if (btn) btn.textContent = 'استمع'; return; }
    preview = new Audio(`adhan/adhan_${k}.ogg`); preview.play().catch(() => alertMsg('تعذّر التشغيل'));
    if (btn) { btn.textContent = 'إيقاف'; preview.onended = () => { btn.textContent = 'استمع'; preview = null; }; }
  }

  // ================================================================ شاشة مواقيت الصلاة
  VIEWS.prayer = async function () {
    const L = loc(); const now = new Date(); const t = today(now); const nx = nextPrayer(now); const p = pr();
    const M = METHODS[opts().method];
    const rows = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => `<li class="pt ${k === nx.k && nx.at.toDateString() === now.toDateString() ? 'next' : ''} ${t[k] < now ? 'past' : ''}">
        <span class="n">${PNAME[k]}</span><span class="v">${fmt(t[k])}</span>${FIVE.includes(k) ? `<button type="button" class="mini" data-v24="pt-on" data-k="${k}" aria-pressed="${(p.on || {})[k] !== false}" aria-label="الأذان لصلاة ${PNAME[k]}">${icon('bell')}<span>${(p.on || {})[k] !== false ? 'الأذان مفعّل' : 'الأذان متوقف'}</span></button>` : ''}</li>`).join('');
    $m.innerHTML = `<h2>مواقيت الصلاة</h2>
      <section class="hero prayer-hero" aria-labelledby="nx-h">
        <p class="hero-k">الصلاة القادمة</p>
        <h3 id="nx-h" tabindex="-1">${PNAME[nx.k]} — ${fmt(nx.at)}</h3>
        <p class="hero-left" id="pt-left" aria-live="off">بعد ${left(nx.at - now)}</p>
        <p class="hero-date">${esc(hijri(now))}<br>${esc(greg(now))}</p>
        <p class="hero-loc">${icon('pin')} ${esc(L.name)}${L.def ? ' (الافتراضي — اختر مدينتك)' : ''}</p>
      </section>
      <ul class="ptimes" aria-label="مواقيت اليوم">${rows}</ul>
      <p class="src">منتصف الليل: ${fmt(t.midnight)}، وبداية الثلث الأخير من الليل: ${fmt(t.lastThird)}. طريقة الحساب: ${esc(M[0])}، والعصر على ${opts().asr === 'hanafi' ? 'المذهب الحنفي' : 'مذهب الجمهور'}.</p>
      <div class="seg"><button type="button" data-v24="go-qibla">${icon('qibla')} اتجاه القبلة</button> <button type="button" data-v24="month">${icon('wird')} مواقيت الشهر</button> <button type="button" data-v24="az-after">${icon('azkar')} أذكار بعد الصلاة</button></div>
      <div id="pt-month"></div>

      <h2>الأذان والتنبيهات</h2>
      <fieldset class="v23-set"><legend>الأذان</legend>
        <label class="sw"><input type="checkbox" data-v24c="adhan-on"${p.adhanOn ? ' checked' : ''}> الأذان عند دخول وقت كل صلاة (يعمل والتطبيق مغلق)</label>
        <p><label for="pt-snd">صوت الأذان</label> <select id="pt-snd" data-v24c="sound">${['makkah', 'madinah', 'classic', 'none'].map((k) => `<option value="${k}"${(p.sound || 'makkah') === k ? ' selected' : ''}>${SOUNDS[k]}</option>`).join('')}</select>
          <button type="button" data-v24="preview" data-k="${p.sound && p.sound !== 'none' ? p.sound : 'makkah'}">استمع</button></p>
        <p><label for="pt-fs">أذان الفجر</label> <select id="pt-fs" data-v24c="fajrsound"><option value="fajr"${p.fajrSound !== 'same' ? ' selected' : ''}>أذان الفجر الخاص (الصلاة خير من النوم)</option><option value="same"${p.fajrSound === 'same' ? ' selected' : ''}>نفس صوت بقية الصلوات</option></select>
          <button type="button" data-v24="preview" data-k="fajr">استمع</button></p>
        <p><label for="pt-pre">تنبيه قبل الصلاة</label> <select id="pt-pre" data-v24c="pre">${[0, 5, 10, 15, 20, 30].map((n) => `<option value="${n}"${(+p.pre || 0) === n ? ' selected' : ''}>${n ? `قبلها بـ ${left(n * 60000)}` : 'بلا تنبيه'}</option>`).join('')}</select></p>
        <p class="src">يجدول التطبيق الأذان لستة أيام، ويعيد الجدولة كلما فتحته. إذا لم يُسمع الأذان فاسمح للتطبيق بالإشعارات والمنبهات الدقيقة من إعدادات الهاتف، واستثنه من توفير البطارية.</p>
      </fieldset>

      <h2>الموقع وطريقة الحساب</h2>
      <fieldset class="v23-set"><legend>الموقع</legend>
        <p><button type="button" class="primary" data-v24="locate">${icon('pin')} تحديد موقعي تلقائيًا</button></p>
        <p><label for="pt-city">أو اختر المدينة</label> <select id="pt-city" data-v24c="city"><option value="">— اختر —</option>${CITIES.map((c, i) => `<option value="${i}"${p.city === c[0] ? ' selected' : ''}>${c[0]}</option>`).join('')}</select></p>
        <p><label for="pt-method">طريقة الحساب</label> <select id="pt-method" data-v24c="method">${Object.entries(METHODS).map(([k, v]) => `<option value="${k}"${opts().method === k ? ' selected' : ''}>${esc(v[0])}</option>`).join('')}</select></p>
        <p><label for="pt-asr">صلاة العصر</label> <select id="pt-asr" data-v24c="asr"><option value="shafii"${opts().asr !== 'hanafi' ? ' selected' : ''}>مذهب الجمهور (ظل الشيء مثله)</option><option value="hanafi"${opts().asr === 'hanafi' ? ' selected' : ''}>المذهب الحنفي (ظل الشيء مثلاه)</option></select></p>
        <label class="sw"><input type="checkbox" data-v24c="ramadan"${p.ramadan ? ' checked' : ''}> رمضان: العشاء بعد المغرب بساعتين (لطريقتي أم القرى وقطر)</label>
        <details><summary>تعديل المواقيت بالدقائق</summary>${['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => `<p><label for="off-${k}">${PNAME[k]}</label> <input id="off-${k}" type="number" min="-30" max="30" step="1" value="${(p.offsets || {})[k] || 0}" data-v24c="off" data-k="${k}" size="4"> دقيقة</p>`).join('')}</details>
      </fieldset>`;
    clearInterval(V._tick);
    V._tick = setInterval(() => { const el = byId('pt-left'); if (!el) { clearInterval(V._tick); return; } const n2 = nextPrayer(); el.textContent = `بعد ${left(n2.at - new Date())}`; }, 30000);
  };
  function monthTable() {
    const now = new Date(); const y = now.getFullYear(), m = now.getMonth(); const days = new Date(y, m + 1, 0).getDate();
    let h = `<h3 id="mt-h" tabindex="-1">مواقيت شهر ${now.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' })}</h3><div class="tbl-wrap"><table class="mtable"><caption class="sr-only">مواقيت الصلاة لكل يوم</caption><thead><tr><th scope="col">اليوم</th>${['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => `<th scope="col">${PNAME[k]}</th>`).join('')}</tr></thead><tbody>`;
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d, 12); const t = today(dt);
      h += `<tr${d === now.getDate() ? ' class="today"' : ''}><th scope="row">${dt.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric' })}</th>${['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => `<td>${fmt(t[k])}</td>`).join('')}</tr>`;
    }
    return h + '</tbody></table></div>';
  }

  // ================================================================ اتجاه القبلة (مع توجيه صوتي واهتزاز لمن لا يرى الشاشة)
  const KAABA = [21.422487, 39.826206];
  function qiblaBearing(lat, lng) {
    const p1 = lat * D2R, p2 = KAABA[0] * D2R, dl = (KAABA[1] - lng) * D2R;
    return fix(Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) * R2D, 360);
  }
  function distKm(lat, lng) {
    const p1 = lat * D2R, p2 = KAABA[0] * D2R, dp = p2 - p1, dl = (KAABA[1] - lng) * D2R;
    const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  const DIRS = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
  const dirName = (b) => DIRS[Math.round(b / 45) % 8];
  let Q = null;
  function stopQibla() { if (!Q) return; window.removeEventListener('deviceorientationabsolute', Q.h, true); window.removeEventListener('deviceorientation', Q.h, true); clearInterval(Q.iv); if (Q.ctx) Q.ctx.close().catch(() => {}); Q = null; }
  V.stopQibla = stopQibla;
  VIEWS.qibla = async function () {
    stopQibla();
    const L = loc(); const qb = qiblaBearing(L.lat, L.lng);
    $m.innerHTML = `<h2>اتجاه القبلة</h2>
      <section class="hero qibla-hero">
        <div class="compass" aria-hidden="true"><div class="dial" id="q-dial"><span class="nN">ش</span><span class="nE">ق</span><span class="nS">ج</span><span class="nW">غ</span><div class="kaaba" id="q-kaaba" style="transform:rotate(${qb}deg)"><i></i></div></div><div class="needle"></div></div>
        <p class="hero-k">${icon('pin')} ${esc(L.name)}</p>
        <h3 id="q-h" tabindex="-1">القبلة على ${ar(Math.round(qb))} درجة من الشمال، جهة ${dirName(qb)}</h3>
        <p class="src">المسافة إلى الكعبة المشرفة نحو ${ar(Math.round(distKm(L.lat, L.lng)).toLocaleString('en'))} كم.</p>
        <p id="q-live" class="q-live" role="status" aria-live="polite">اضغط «ابدأ التوجيه»، ثم أمسك الهاتف أفقيًا أمامك.</p>
      </section>
      <p><button type="button" class="primary" data-v24="q-start">ابدأ التوجيه بالبوصلة</button> <button type="button" data-v24="q-stop">إيقاف</button>
        <label class="sw"><input type="checkbox" data-v24c="q-sound"${pr().qSound !== false ? ' checked' : ''}> نغمة تتسارع كلما اقتربت من القبلة</label></p>
      <p class="src">طريقة الاستعمال لقارئ الشاشة: ابدأ التوجيه ثم استدر ببطء، وسيخبرك التطبيق كل لحظات «استدر يمينًا» أو «يسارًا» وكم درجة بقيت، ويهتز الهاتف حين تكون في اتجاه القبلة. لدقة أكبر ابتعد عن المعادن والمغناطيس، وحرّك الهاتف على شكل رقم ٨ لمعايرة البوصلة.</p>
      <p><button type="button" data-v24="go-prayer">${icon('prayer')} تغيير الموقع من مواقيت الصلاة</button></p>`;
  };
  function startQibla() {
    stopQibla();
    const L = loc(); const qb = qiblaBearing(L.lat, L.lng);
    Q = { qb, heading: null, last: '', lastT: 0, aligned: false };
    Q.h = (e) => {
      let hd = null;
      if (typeof e.webkitCompassHeading === 'number') hd = e.webkitCompassHeading;
      else if (e.absolute || e.type === 'deviceorientationabsolute') { if (e.alpha != null) hd = fix(360 - e.alpha, 360); }
      if (hd == null) return;
      const so = (screen.orientation && screen.orientation.angle) || 0; Q.heading = fix(hd + so, 360);
      const dial = byId('q-dial'); if (dial) dial.style.transform = `rotate(${-Q.heading}deg)`;
    };
    window.addEventListener('deviceorientationabsolute', Q.h, true);
    window.addEventListener('deviceorientation', Q.h, true);
    if (pr().qSound !== false) { try { Q.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { Q.ctx = null; } }
    let beepAt = 0;
    Q.iv = setInterval(() => {
      const live = byId('q-live'); if (!live) { stopQibla(); return; }
      if (Q.heading == null) { if (Date.now() - (Q.t0 || (Q.t0 = Date.now())) > 4000 && !Q.warned) { Q.warned = true; live.textContent = 'لا تتوفر بوصلة في هذا الجهاز أو لم تُسمح. استعمل الدرجة المكتوبة مع بوصلة أخرى.'; } return; }
      const diff = fix(Q.qb - Q.heading + 540, 360) - 180;   // موجب: استدر يمينًا
      const ad = Math.abs(diff);
      let msg;
      if (ad <= 5) msg = 'أنت متجه إلى القبلة الآن';
      else if (ad <= 15) msg = diff > 0 ? `قريب، استدر قليلًا يمينًا ${ar(Math.round(ad))} درجات` : `قريب، استدر قليلًا يسارًا ${ar(Math.round(ad))} درجات`;
      else if (ad >= 165) msg = 'القبلة خلفك، استدر إلى الخلف';
      else msg = diff > 0 ? `استدر يمينًا ${ar(Math.round(ad / 5) * 5)} درجة` : `استدر يسارًا ${ar(Math.round(ad / 5) * 5)} درجة`;
      const now = Date.now();
      if (ad <= 5 && !Q.aligned) { Q.aligned = true; if (navigator.vibrate) navigator.vibrate([120, 60, 120]); if (P.Haptics) P.Haptics.vibrate({ duration: 200 }).catch(() => {}); }
      if (ad > 8) Q.aligned = false;
      if (msg !== Q.last && now - Q.lastT > 2200) { live.textContent = msg; Q.last = msg; Q.lastT = now; }
      if (Q.ctx && now - beepAt > (ad <= 5 ? 250 : 250 + ad * 8)) {
        beepAt = now;
        const o = Q.ctx.createOscillator(), g = Q.ctx.createGain(); o.frequency.value = ad <= 5 ? 880 : 440 + (180 - ad) * 2; g.gain.value = 0.08;
        o.connect(g); g.connect(Q.ctx.destination); o.start(); o.stop(Q.ctx.currentTime + 0.07);
      }
    }, 200);
  }

  // ================================================================ الواجهة الحديثة: أيقونات القائمة، والرئيسية، والشريط السفلي
  if (typeof MENU !== 'undefined') {
    const i = MENU.findIndex((x) => x[0] === 'azkar');
    MENU.splice(i >= 0 ? i : 3, 0, ['prayer', 'مواقيت الصلاة والأذان'], ['qibla', 'اتجاه القبلة']);
  }
  window.applyMenu = applyMenu = function () {   // eslint-disable-line no-global-assign
    const simpleUi = st().simpleUi;
    byId('tabs').innerHTML = MENU.filter(([v]) => !simpleUi || !SIMPLE_HIDE.includes(v)).map(([v, l]) => `<li><button type="button" data-view="${v}" aria-current="${S.view === v ? 'page' : 'false'}">${icon(v)}<span>${l}</span></button></li>`).join('');
  };
  // الشريط السفلي
  const NAV = [['home', 'الرئيسية'], ['ayah', 'الآية'], ['prayer', 'الصلاة'], ['azkar', 'الأذكار'], ['menu', 'المزيد']];
  function buildNav() {
    if (byId('bnav')) return;
    const nav = document.createElement('nav'); nav.id = 'bnav'; nav.className = 'bnav'; nav.setAttribute('aria-label', 'التنقل السريع');
    nav.innerHTML = NAV.map(([v, l]) => `<button type="button" data-nav="${v}" aria-current="false">${icon(v)}<span>${l}</span></button>`).join('');
    document.body.appendChild(nav);
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('[data-nav]'); if (!b) return;
      const v = b.dataset.nav;
      if (v === 'menu') { const bm = byId('btn-menu'); if (bm) bm.click(); return; }
      closeMenu(true); go(v);
    });
  }
  function markNav(view) { document.querySelectorAll('#bnav [data-nav]').forEach((b) => b.setAttribute('aria-current', b.dataset.nav === view ? 'page' : 'false')); }
  const _after = H.afterView;
  H.afterView = function (view) {
    if (_after) _after(view);
    markNav(view);
    if (view !== 'qibla') stopQibla();
    if (view !== 'prayer') clearInterval(V._tick);
  };
  const _ready = H.ready;
  H.ready = async () => { if (_ready) await _ready(); buildNav(); markNav(S.view); applyMenu(); };
  // أيقونات أزرار الشريط العلوي
  document.addEventListener('DOMContentLoaded', () => {});
  (function topIcons() {
    const set = (id, k) => { const b = byId(id); if (b && !b.querySelector('svg')) b.insertAdjacentHTML('afterbegin', icon(k)); };
    set('btn-menu', 'menu'); set('btn-where', 'pin'); set('btn-heads', 'index'); set('btn-focus', 'clock');
  })();

  // الرئيسية: بطاقة الصلاة القادمة والتاريخ، ومربعات بأيقونات
  const _home = VIEWS.home;
  VIEWS.home = async function () {
    await _home();
    const old = $m.querySelector('nav.tiles'); if (old) old.remove();
    const now = new Date(); const nx = nextPrayer(now); const L = loc();
    const tiles = [['ayah', 'الآية وتفسيرها', 'السنة والمفسرون'], ['qiraat', 'القراءات', 'الروايات والاستماع'], ['prayer', 'مواقيت الصلاة', 'والأذان'],
      ['qibla', 'القبلة', 'بالبوصلة والصوت'], ['azkar', 'الأذكار', 'حصن المسلم'], ['library', 'المكتبة', 'مصادر المأثور'], ['mushaf', 'القراءة المتصلة', 'تلاوة واستماع'], ['search', 'البحث', 'آيات وأحاديث']];
    const html = `<section class="hero home-hero" aria-label="اليوم">
        <p class="hero-date">${esc(hijri(now))}</p>
        <button type="button" class="hero-next" data-v24="go-prayer">${icon('prayer')}<span><strong>${PNAME[nx.k]} ${fmt(nx.at)}</strong><small>بعد ${left(nx.at - now)} — ${esc(L.name)}</small></span></button>
      </section>
      <nav class="tiles" aria-label="الوصول السريع">${tiles.map(([v, t, d]) => `<button type="button" class="tile" data-v23="tile" data-v="${v}">${icon(v)}<strong>${t}</strong><span>${d}</span></button>`).join('')}</nav>`;
    const h = $m.querySelector('h2');
    if (h) h.insertAdjacentHTML('afterend', html); else $m.insertAdjacentHTML('afterbegin', html);
  };

  // ================================================================ الأحداث
  $m.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-v24]'); if (!b) return;
    const d = b.dataset; const p = pr();
    try {
      switch (d.v24) {
        case 'go-qibla': await go('qibla'); break;
        case 'go-prayer': await go('prayer'); break;
        case 'az-after': S.settings.azTab = 'sunnah'; S.settings.azCat = 'salah'; save(); await go('azkar'); break;
        case 'month': { const box = byId('pt-month'); if (box.innerHTML) { box.innerHTML = ''; break; } box.innerHTML = monthTable(); focusId('mt-h'); break; }
        case 'pt-on': { p.on = p.on || {}; p.on[d.k] = p.on[d.k] === false; save(); b.setAttribute('aria-pressed', String(p.on[d.k])); b.querySelector('span').textContent = p.on[d.k] ? 'الأذان مفعّل' : 'الأذان متوقف'; announce(`أذان ${PNAME[d.k]} ${p.on[d.k] ? 'مفعّل' : 'متوقف'}`); await scheduleAdhan(false); break; }
        case 'preview': playPreview(d.k, b); break;
        case 'locate': {
          b.disabled = true; announce('جاري تحديد موقعك…');
          const r = await locate(); b.disabled = false;
          if (!r) { alertMsg('تعذّر تحديد الموقع. شغّل خدمة الموقع واسمح للتطبيق بها، أو اختر مدينتك من القائمة.'); break; }
          Object.assign(p, { lat: r.lat, lng: r.lng, city: r.city }); save(); await scheduleAdhan(false); await VIEWS.prayer(); focusId('nx-h'); announce(`تم تحديد الموقع: ${r.city}`); break;
        }
        case 'q-start': startQibla(); announce('بدأ التوجيه'); break;
        case 'q-stop': stopQibla(); { const l = byId('q-live'); if (l) l.textContent = 'أُوقف التوجيه.'; } break;
        default: break;
      }
    } catch (err) { alertMsg('حدث خطأ: ' + err.message); }
  });
  $m.addEventListener('change', async (e) => {
    const t = e.target; const c = t.dataset.v24c; if (!c) return; const p = pr();
    if (c === 'adhan-on') { p.adhanOn = t.checked; save(); const ok = await scheduleAdhan(true); if (!ok && t.checked) { p.adhanOn = false; save(); t.checked = false; } else announce(t.checked ? 'تم تفعيل الأذان' : 'أوقف الأذان'); return; }
    if (c === 'sound') { p.sound = t.value; save(); const pb = t.parentElement.querySelector('[data-v24="preview"]'); if (pb) pb.dataset.k = t.value === 'none' ? 'makkah' : t.value; }
    if (c === 'fajrsound') { p.fajrSound = t.value; save(); }
    if (c === 'pre') { p.pre = +t.value; save(); }
    if (c === 'city') { const ct = CITIES[+t.value]; if (!ct) return; Object.assign(p, { city: ct[0], lat: ct[1], lng: ct[2] }); save(); await scheduleAdhan(false); await VIEWS.prayer(); focusId('pt-city'); announce('تم اختيار ' + ct[0]); return; }
    if (c === 'method') { p.method = t.value; save(); }
    if (c === 'asr') { p.asr = t.value; save(); }
    if (c === 'ramadan') { p.ramadan = t.checked; save(); }
    if (c === 'off') { p.offsets = Object.assign({}, p.offsets, { [t.dataset.k]: +t.value || 0 }); save(); }
    if (c === 'q-sound') { p.qSound = t.checked; save(); return; }
    if (['method', 'asr', 'ramadan', 'off'].includes(c)) { await scheduleAdhan(false); const id = t.id; await VIEWS.prayer(); if (id) focusId(id); announce('تم التحديث'); }
    else if (['sound', 'fajrsound', 'pre'].includes(c)) { await scheduleAdhan(false); announce('تم الحفظ'); }
  });
})();
