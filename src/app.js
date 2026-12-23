/* FishBite: a fishing app. Bite forecast from the weather, sun and moon; a map of spots; a catch log with
   photos and statistics; fish, knots and a gear list. Everything stays on the phone or computer. */
'use strict';

const VERSION = window.KIBIMAS_VERSION || '1.1.0';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- words ----------
const T = {
  lt: {
    today: 'Šiandien', map: 'Žemėlapis', catches: 'Laimikiai', fish: 'Žuvys', more: 'Daugiau',
    bite: 'Kibimo indeksas', excellent: 'Puikiai kimba', good: 'Gerai kimba', fair: 'Vidutiniškai', poor: 'Silpnai kimba',
    best: 'Geriausias laikas', hourly: 'Kibimas per parą', week: '7 dienos', why: 'Kodėl taip',
    pressure: 'Slėgis', wind: 'Vėjas', temp: 'Oras', rain: 'Krituliai', clouds: 'Debesuotumas', sun: 'Saulė', moon: 'Mėnulis',
    sunrise: 'Patekėjimas', sunset: 'Nusileidimas', ms: 'm/s', mm: 'mm', hpa: 'hPa',
    rising: 'kyla', falling: 'krenta', stable: 'stabilus', fastRise: 'greitai kyla', fastFall: 'greitai krenta',
    major: 'Didysis periodas', minor: 'Mažasis periodas', dawn: 'Aušra / sutemos',
    phases: ['Jaunatis', 'Jaunas mėnulis', 'Priešpilnis', 'Didėjantis', 'Pilnatis', 'Delčia', 'Paskutinis ketvirtis', 'Senas mėnulis'],
    usePos: 'Mano vieta', search: 'Ieškoti vietos…', searchBtn: 'Ieškoti', changePlace: 'Keisti vietą', noPlace: 'Pasirink vietą, kur žvejosi',
    loading: 'Kraunama…', offline: 'Nepavyko gauti orų. Patikrink internetą.', retry: 'Bandyti dar', updatedAt: 'Atnaujinta',
    estimate: 'Tai tik spėjimas pagal orus, saulę ir mėnulį. Žuvys ne visada skaito prognozes!',
    spots: 'Mano vietos', addSpot: 'Pridėti vietą', addSpotHint: 'Paspausk žemėlapyje, kur nori pažymėti vietą.', spotName: 'Vietos pavadinimas', save: 'Išsaugoti', cancel: 'Atšaukti', del: 'Ištrinti',
    forecastHere: 'Prognozė čia', navigate: 'Nuvesti', noSpots: 'Dar nėra pažymėtų vietų.', showCatches: 'Rodyti laimikius',
    addCatch: 'Naujas laimikis', species: 'Žuvis', weight: 'Svoris (kg)', length: 'Ilgis (cm)', bait: 'Masalas', method: 'Būdas', released: 'Paleista atgal', notes: 'Pastabos', photo: 'Nuotrauka', takePhoto: 'Pridėti nuotrauką', spot: 'Vieta', when: 'Kada',
    methods: { float: 'Plūdinė', feeder: 'Dugninė / fyderis', spin: 'Spiningas', fly: 'Musinė', ice: 'Poledinė', other: 'Kita' },
    noCatches: 'Dar nėra laimikių. Paspausk +, kai ką nors pagausi!', stats: 'Statistika', total: 'Iš viso', totalKg: 'Kg iš viso', biggest: 'Didžiausia', records: 'Mano rekordai', bySpecies: 'Pagal žuvis', bestBaits: 'Geriausi masalai', bestHours: 'Geriausios valandos', sessions: 'Žvejybos',
    all: 'Visos', filter: 'Rodyti', search2: 'Paieška', thisYear: 'Šiais metais',
    guide: 'Žuvų vadovas', bestMonths: 'Geriausi mėnesiai', baits: 'Masalai', lives: 'Kur gyvena', inSeason: 'Dabar sezonas', months: ['Sau', 'Vas', 'Kov', 'Bal', 'Geg', 'Bir', 'Lie', 'Rgp', 'Rgs', 'Spa', 'Lap', 'Grd'],
    knots: 'Mazgai', gear: 'Ką pasiimti', session: 'Žvejybos sesija', start: 'Pradėti', stop: 'Baigti', quickCatch: '+ Pagavau', inSession: 'Šioje sesijoje',
    data: 'Duomenys', export: 'Eksportuoti (JSON)', exportCsv: 'Eksportuoti (CSV)', import: 'Importuoti', imported: 'Importuota', clearAll: 'Ištrinti viską', sure: 'Tikrai ištrinti? To atšaukti negalima.',
    about: 'Apie', aboutText: 'FishBite – nemokama atviro kodo programa žvejams. Duomenys lieka tavo įrenginyje. Orai: Open-Meteo. Žemėlapis: OpenStreetMap.',
    rules: 'Žvejybos taisyklės (draudimai, mažiausi dydžiai, leidimai) keičiasi. Prieš žvejodamas pasitikrink galiojančias taisykles Aplinkos ministerijos svetainėje am.lrv.lt.',
    saved: 'Išsaugota', deleted: 'Ištrinta', locErr: 'Nepavyko nustatyti vietos', resetGear: 'Iš naujo',
    weatherAt: 'Orai pagavus', moonIllum: 'apšviesta', hours: 'val.', min: 'min.', tipOfDay: 'Šiandien verta gaudyti',
    good_p: 'Stabilus ar lėtai krentantis slėgis', bad_p: 'Slėgis greitai keičiasi', good_w: 'Silpnas vėjas raibina vandenį', bad_w: 'Per stiprus vėjas', calm: 'Visiškas bevėjis', rain_b: 'Smarkiai lyja', clouds_g: 'Debesuota – žuvys drąsesnės', clear_b: 'Ryški saulė vidury dienos', hot: 'Per karšta', cold: 'Labai šalta', moon_g: 'Jaunatis ar pilnatis', solunar_g: 'Mėnulio periodas', dawn_g: 'Aušra ar sutemos',
    share: 'Dalintis', perPage: 'kg', theme: 'Tema',
  },
  en: {
    today: 'Today', map: 'Map', catches: 'Catches', fish: 'Fish', more: 'More',
    bite: 'Bite index', excellent: 'Excellent bite', good: 'Good bite', fair: 'Fair', poor: 'Poor bite',
    best: 'Best time', hourly: 'Bite through the day', week: '7 days', why: 'Why',
    pressure: 'Pressure', wind: 'Wind', temp: 'Air', rain: 'Rain', clouds: 'Clouds', sun: 'Sun', moon: 'Moon',
    sunrise: 'Sunrise', sunset: 'Sunset', ms: 'm/s', mm: 'mm', hpa: 'hPa',
    rising: 'rising', falling: 'falling', stable: 'stable', fastRise: 'rising fast', fastFall: 'falling fast',
    major: 'Major period', minor: 'Minor period', dawn: 'Dawn / dusk',
    phases: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
    usePos: 'My location', search: 'Search a place…', searchBtn: 'Search', changePlace: 'Change place', noPlace: 'Choose where you will fish',
    loading: 'Loading…', offline: 'Could not get the weather. Check the internet.', retry: 'Try again', updatedAt: 'Updated',
    estimate: 'This is only a guess from the weather, sun and moon. Fish do not always read forecasts!',
    spots: 'My spots', addSpot: 'Add a spot', addSpotHint: 'Tap the map where you want to mark a spot.', spotName: 'Spot name', save: 'Save', cancel: 'Cancel', del: 'Delete',
    forecastHere: 'Forecast here', navigate: 'Directions', noSpots: 'No spots marked yet.', showCatches: 'Show catches',
    addCatch: 'New catch', species: 'Fish', weight: 'Weight (kg)', length: 'Length (cm)', bait: 'Bait', method: 'Method', released: 'Released', notes: 'Notes', photo: 'Photo', takePhoto: 'Add a photo', spot: 'Spot', when: 'When',
    methods: { float: 'Float', feeder: 'Bottom / feeder', spin: 'Spinning', fly: 'Fly', ice: 'Ice', other: 'Other' },
    noCatches: 'No catches yet. Tap + when you catch something!', stats: 'Statistics', total: 'Total', totalKg: 'Total kg', biggest: 'Biggest', records: 'My records', bySpecies: 'By fish', bestBaits: 'Best baits', bestHours: 'Best hours', sessions: 'Trips',
    all: 'All', filter: 'Show', search2: 'Search', thisYear: 'This year',
    guide: 'Fish guide', bestMonths: 'Best months', baits: 'Baits', lives: 'Where it lives', inSeason: 'In season now', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    knots: 'Knots', gear: 'What to bring', session: 'Fishing session', start: 'Start', stop: 'Finish', quickCatch: '+ Caught one', inSession: 'This session',
    data: 'Data', export: 'Export (JSON)', exportCsv: 'Export (CSV)', import: 'Import', imported: 'Imported', clearAll: 'Delete everything', sure: 'Really delete? This cannot be undone.',
    about: 'About', aboutText: 'FishBite is a free, open-source app for anglers. Your data stays on your device. Weather: Open-Meteo. Map: OpenStreetMap.',
    rules: 'Fishing rules (closed seasons, minimum sizes, licences) change. Before fishing, check the rules in force with your local authority (in Lithuania: am.lrv.lt).',
    saved: 'Saved', deleted: 'Deleted', locErr: 'Could not find your location', resetGear: 'Reset',
    weatherAt: 'Weather at catch', moonIllum: 'lit', hours: 'h', min: 'min', tipOfDay: 'Worth fishing for today',
    good_p: 'Stable or slowly falling pressure', bad_p: 'Pressure changing fast', good_w: 'Light wind ripples the water', bad_w: 'Wind too strong', calm: 'Dead calm', rain_b: 'Heavy rain', clouds_g: 'Cloudy: fish are bolder', clear_b: 'Bright midday sun', hot: 'Too hot', cold: 'Very cold', moon_g: 'New or full moon', solunar_g: 'Moon period', dawn_g: 'Dawn or dusk',
    share: 'Share', perPage: 'kg', theme: 'Theme',
  },
  ru: {
    today: 'Сегодня', map: 'Карта', catches: 'Улов', fish: 'Рыбы', more: 'Ещё',
    bite: 'Индекс клёва', excellent: 'Отличный клёв', good: 'Хороший клёв', fair: 'Средний', poor: 'Слабый клёв',
    best: 'Лучшее время', hourly: 'Клёв за сутки', week: '7 дней', why: 'Почему',
    pressure: 'Давление', wind: 'Ветер', temp: 'Воздух', rain: 'Осадки', clouds: 'Облачность', sun: 'Солнце', moon: 'Луна',
    sunrise: 'Восход', sunset: 'Закат', ms: 'м/с', mm: 'мм', hpa: 'гПа',
    rising: 'растёт', falling: 'падает', stable: 'стабильное', fastRise: 'быстро растёт', fastFall: 'быстро падает',
    major: 'Большой период', minor: 'Малый период', dawn: 'Рассвет / сумерки',
    phases: ['Новолуние', 'Молодая луна', 'Первая четверть', 'Растущая луна', 'Полнолуние', 'Убывающая луна', 'Последняя четверть', 'Старая луна'],
    usePos: 'Моё место', search: 'Найти место…', searchBtn: 'Найти', changePlace: 'Сменить место', noPlace: 'Выбери, где будешь рыбачить',
    loading: 'Загрузка…', offline: 'Не удалось получить погоду. Проверь интернет.', retry: 'Ещё раз', updatedAt: 'Обновлено',
    estimate: 'Это только прогноз по погоде, солнцу и луне. Рыба не всегда читает прогнозы!',
    spots: 'Мои места', addSpot: 'Добавить место', addSpotHint: 'Нажми на карте, где хочешь отметить место.', spotName: 'Название места', save: 'Сохранить', cancel: 'Отмена', del: 'Удалить',
    forecastHere: 'Прогноз здесь', navigate: 'Маршрут', noSpots: 'Мест пока нет.', showCatches: 'Показать улов',
    addCatch: 'Новый улов', species: 'Рыба', weight: 'Вес (кг)', length: 'Длина (см)', bait: 'Наживка', method: 'Способ', released: 'Отпущена', notes: 'Заметки', photo: 'Фото', takePhoto: 'Добавить фото', spot: 'Место', when: 'Когда',
    methods: { float: 'Поплавок', feeder: 'Донка / фидер', spin: 'Спиннинг', fly: 'Нахлыст', ice: 'Со льда', other: 'Другое' },
    noCatches: 'Улова пока нет. Нажми +, когда что-нибудь поймаешь!', stats: 'Статистика', total: 'Всего', totalKg: 'Всего кг', biggest: 'Самая большая', records: 'Мои рекорды', bySpecies: 'По рыбам', bestBaits: 'Лучшие наживки', bestHours: 'Лучшие часы', sessions: 'Рыбалки',
    all: 'Все', filter: 'Показать', search2: 'Поиск', thisYear: 'В этом году',
    guide: 'Справочник рыб', bestMonths: 'Лучшие месяцы', baits: 'Наживки', lives: 'Где живёт', inSeason: 'Сейчас сезон', months: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    knots: 'Узлы', gear: 'Что взять', session: 'Рыбалка', start: 'Начать', stop: 'Закончить', quickCatch: '+ Поймал', inSession: 'За эту рыбалку',
    data: 'Данные', export: 'Экспорт (JSON)', exportCsv: 'Экспорт (CSV)', import: 'Импорт', imported: 'Импортировано', clearAll: 'Удалить всё', sure: 'Точно удалить? Отменить нельзя.',
    about: 'О программе', aboutText: 'FishBite — бесплатное приложение с открытым кодом для рыбаков. Данные остаются на твоём устройстве. Погода: Open-Meteo. Карта: OpenStreetMap.',
    rules: 'Правила рыбалки (запреты, минимальные размеры, разрешения) меняются. Перед рыбалкой проверь действующие правила (в Литве: am.lrv.lt).',
    saved: 'Сохранено', deleted: 'Удалено', locErr: 'Не удалось определить место', resetGear: 'Сбросить',
    weatherAt: 'Погода при поимке', moonIllum: 'освещено', hours: 'ч', min: 'мин', tipOfDay: 'Сегодня стоит ловить',
    good_p: 'Стабильное или медленно падающее давление', bad_p: 'Давление быстро меняется', good_w: 'Лёгкий ветер с рябью', bad_w: 'Слишком сильный ветер', calm: 'Полный штиль', rain_b: 'Сильный дождь', clouds_g: 'Облачно — рыба смелее', clear_b: 'Яркое солнце в полдень', hot: 'Слишком жарко', cold: 'Очень холодно', moon_g: 'Новолуние или полнолуние', solunar_g: 'Лунный период', dawn_g: 'Рассвет или сумерки',
    share: 'Поделиться', perPage: 'кг', theme: 'Тема',
  },
};
const LOCALE = { lt: 'lt-LT', en: 'en-GB', ru: 'ru-RU' };
const store = {
  get(k, d) { try { const v = localStorage.getItem('kibimas.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('kibimas.' + k, JSON.stringify(v)); } catch {} },
};
let L = store.get('lang', null) || (/^ru|^uk|^be/i.test(navigator.language) ? 'ru' : /^lt/i.test(navigator.language) ? 'lt' : 'en');
const t = (k) => T[L][k] ?? T.en[k] ?? k;
const name = (o) => (o ? o[L] || o.en : '');
const fishName = (id) => name(FISH.find((f) => f.id === id)) || id || '?';
const fmtTime = (d) => d && !isNaN(d) ? d.toLocaleTimeString(LOCALE[L], { hour: '2-digit', minute: '2-digit' }) : '–';
const fmtDate = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(d).toLocaleDateString(LOCALE[L], o);
const num = (v, d = 1) => (v == null || isNaN(v) ? '–' : Number(v).toLocaleString(LOCALE[L], { maximumFractionDigits: d }));

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2200); }

// ---------- catches in IndexedDB (photos make them too big for localStorage) ----------
const db = {
  open() {
    if (this.p) return this.p;
    this.p = new Promise((res) => {
      let r;
      try { r = indexedDB.open('kibimas', 1); } catch { return res(null); }
      r.onupgradeneeded = () => r.result.createObjectStore('catches', { keyPath: 'id' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    });
    return this.p;
  },
  async all() {
    const d = await this.open();
    if (!d) return store.get('catches', []);
    return new Promise((res) => { const q = d.transaction('catches').objectStore('catches').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); });
  },
  async put(c) {
    const d = await this.open();
    if (!d) { const a = store.get('catches', []).filter((x) => x.id !== c.id); a.push(c); store.set('catches', a); return; }
    return new Promise((res) => { const tx = d.transaction('catches', 'readwrite'); tx.objectStore('catches').put(c); tx.oncomplete = res; tx.onerror = res; });
  },
  async del(id) {
    const d = await this.open();
    if (!d) { store.set('catches', store.get('catches', []).filter((x) => x.id !== id)); return; }
    return new Promise((res) => { const tx = d.transaction('catches', 'readwrite'); tx.objectStore('catches').delete(id); tx.oncomplete = res; tx.onerror = res; });
  },
  async clear() {
    const d = await this.open();
    store.set('catches', []);
    if (d) await new Promise((res) => { const tx = d.transaction('catches', 'readwrite'); tx.objectStore('catches').clear(); tx.oncomplete = res; tx.onerror = res; });
  },
};
let CATCHES = [];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- weather and the bite forecast ----------
let PLACE = store.get('place', null); // {name, lat, lon}
let WX = null; // weather from Open-Meteo
let DAY = 0; // which of the 7 days is open

async function loadWeather(force) {
  if (!PLACE) return null;
  const key = `${PLACE.lat.toFixed(2)},${PLACE.lon.toFixed(2)}`;
  const cached = store.get('wx', null);
  if (!force && cached && cached.key === key && Date.now() - cached.at < 30 * 60e3) return (WX = cached.data);
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${PLACE.lat}&longitude=${PLACE.lon}` +
    '&hourly=temperature_2m,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,cloud_cover,weather_code' +
    '&daily=sunrise,sunset&past_days=1&forecast_days=7&timezone=auto&wind_speed_unit=ms';
  const r = await fetch(u);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = await r.json();
  store.set('wx', { key, at: Date.now(), data });
  return (WX = data);
}

/** Hours (index in WX.hourly) where the moon is overhead/underfoot (major) or rises/sets (minor). */
function solunar(date, lat, lon) {
  const start = new Date(date); start.setHours(0, 0, 0, 0);
  let maxA = -9, minA = 9, tMax = null, tMin = null;
  for (let m = 0; m <= 1440; m += 10) {
    const d = new Date(start.getTime() + m * 60e3);
    const a = SunCalc.getMoonPosition(d, lat, lon).altitude;
    if (a > maxA) { maxA = a; tMax = d; }
    if (a < minA) { minA = a; tMin = d; }
  }
  const mt = SunCalc.getMoonTimes(start, lat, lon);
  return { major: [tMax, tMin].filter(Boolean), minor: [mt.rise, mt.set].filter(Boolean) };
}

function moonInfo(date) {
  const m = SunCalc.getMoonIllumination(date);
  const idx = Math.round(m.phase * 8) % 8;
  return { phase: m.phase, frac: m.fraction, name: T[L].phases[idx], idx };
}

/** Score 0–100 for one hour, with reasons. */
function hourScore(i, cache) {
  const h = WX.hourly;
  const time = new Date(h.time[i]);
  const reasons = [];
  let s = 50;
  const p = h.pressure_msl[i], p3 = h.pressure_msl[Math.max(0, i - 3)];
  const dp = p - p3;
  if (Math.abs(dp) < 0.8) { s += 8; reasons.push(['+', 'good_p']); } else if (dp < 0 && dp >= -2.5) { s += 12; reasons.push(['+', 'good_p']); } else if (dp > 2 || dp < -3) { s -= 14; reasons.push(['-', 'bad_p']); }
  if (p > 1028) s -= 4;
  const w = h.wind_speed_10m[i];
  if (w < 0.8) { s -= 4; reasons.push(['-', 'calm']); } else if (w <= 5) { s += 10; reasons.push(['+', 'good_w']); } else if (w > 8) { s -= 16; reasons.push(['-', 'bad_w']); }
  const pr = h.precipitation[i];
  if (pr > 2) { s -= 12; reasons.push(['-', 'rain_b']); } else if (pr > 0 && pr <= 1) s += 3;
  const cl = h.cloud_cover[i];
  const hr = time.getHours();
  if (cl >= 40 && cl <= 95) { s += 5; reasons.push(['+', 'clouds_g']); } else if (cl < 20 && hr >= 11 && hr <= 16) { s -= 6; reasons.push(['-', 'clear_b']); }
  const tc = h.temperature_2m[i];
  if (tc > 28) { s -= 10; reasons.push(['-', 'hot']); } else if (tc < -8) { s -= 6; reasons.push(['-', 'cold']); }
  // sun
  const dkey = time.toDateString();
  if (!cache[dkey]) {
    const sc = SunCalc.getTimes(time, PLACE.lat, PLACE.lon);
    cache[dkey] = { sc, sol: solunar(time, PLACE.lat, PLACE.lon), moon: moonInfo(time) };
  }
  const { sc, sol, moon } = cache[dkey];
  const near = (a, b, min) => a && b && Math.abs(a - b) <= min * 60e3;
  const mid = new Date(time.getTime() + 30 * 60e3);
  if (near(mid, sc.sunrise, 90) || near(mid, sc.sunset, 90)) { s += 12; reasons.push(['+', 'dawn_g']); }
  if (sol.major.some((x) => near(mid, x, 60))) { s += 14; reasons.push(['+', 'solunar_g']); } else if (sol.minor.some((x) => near(mid, x, 40))) { s += 7; reasons.push(['+', 'solunar_g']); }
  if (moon.frac > 0.9 || moon.frac < 0.08) { s += 4; reasons.push(['+', 'moon_g']); }
  return { s: Math.max(0, Math.min(100, Math.round(s))), reasons, time };
}

function computeDays() {
  const h = WX.hourly;
  const cache = {};
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 0; i < h.time.length; i++) {
    const tm = new Date(h.time[i]);
    if (tm < today) continue;
    const di = Math.round((new Date(tm).setHours(0, 0, 0, 0) - today) / 864e5);
    if (di > 6) break;
    (days[di] ||= { date: new Date(today.getTime() + di * 864e5), hours: [] }).hours.push({ i, ...hourScore(i, cache) });
  }
  for (const d of days) {
    if (!d) continue;
    const day = d.hours.filter((x) => { const hr = x.time.getHours(); return hr >= 4 && hr <= 22; });
    const top = [...day].sort((a, b) => b.s - a.s).slice(0, 5);
    d.score = Math.round(top.reduce((a, b) => a + b.s, 0) / Math.max(1, top.length));
    d.best = bestWindow(d.hours);
    d.extra = cache[d.date.toDateString()] || { sc: SunCalc.getTimes(d.date, PLACE.lat, PLACE.lon), sol: solunar(d.date, PLACE.lat, PLACE.lon), moon: moonInfo(d.date) };
  }
  return days.filter(Boolean);
}

/** Best 2–3 hour stretch of the day. */
function bestWindow(hours) {
  let best = null;
  for (let k = 0; k + 2 < hours.length; k++) {
    const avg = (hours[k].s + hours[k + 1].s + hours[k + 2].s) / 3;
    if (!best || avg > best.avg) best = { avg, from: hours[k].time, to: new Date(hours[k + 2].time.getTime() + 3600e3) };
  }
  return best;
}

const color = (s) => (s >= 75 ? 'var(--good)' : s >= 55 ? '#62b84f' : s >= 40 ? 'var(--mid)' : 'var(--bad)');
const label = (s) => (s >= 75 ? t('excellent') : s >= 55 ? t('good') : s >= 40 ? t('fair') : t('poor'));

function ring(s) {
  const r = 46, c = 2 * Math.PI * r;
  return `<svg class="score" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/>
    <circle cx="55" cy="55" r="${r}" fill="none" stroke="${color(s)}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c * s) / 100} ${c}" transform="rotate(-90 55 55)"/>
    <text x="55" y="63" text-anchor="middle" font-size="28" font-weight="700" fill="currentColor">${s}</text></svg>`;
}
function compass(deg) {
  return `<svg class="compass" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="var(--acc2)"/><text x="28" y="11" text-anchor="middle" font-size="8" fill="var(--sub)">N</text>
    <g transform="rotate(${deg + 180} 28 28)"><path d="M28 8 L34 30 L28 26 L22 30Z" fill="var(--acc)"/></g></svg>`;
}
function moonSvg(m) {
  // lit part drawn as two arcs
  const r = 22, k = Math.cos(m.phase * 2 * Math.PI) * r, waxing = m.phase < 0.5;
  const sweep = waxing ? 1 : 0;
  const d = `M28 6 A${r} ${r} 0 0 ${sweep} 28 50 A${Math.abs(k)} ${r} 0 0 ${k > 0 ? 1 - sweep : sweep} 28 6Z`;
  return `<svg class="compass" viewBox="0 0 56 56"><circle cx="28" cy="28" r="${r}" fill="#2a3a38"/><path d="${d}" fill="#f4e7b5"/></svg>`;
}

// ---------- screens ----------
const TABS = [
  ['today', '<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>'],
  ['map', '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>'],
  ['catches', '<path d="M3 12c4-5 11-6.5 16-3l3-3v12l-3-3c-5 3.5-12 2-16-3z"/><circle cx="8" cy="11.5" r="1"/>'],
  ['fish', '<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 9h8M8 13h6"/>'],
  ['more', '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'],
];
let TAB = store.get('tab', 'today');
let FILTER = 'all';
let map = null, spotLayer = null, addingSpot = false;

function renderTabs() {
  $('#tabs').innerHTML = TABS.map(([k, svg]) => `<button data-tab="${k}" aria-current="${TAB === k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>${esc(t(k))}</button>`).join('');
  $$('#tabs button').forEach((b) => (b.onclick = () => go(b.dataset.tab)));
  $$('#lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === L));
  document.documentElement.lang = L;
}
function go(tab) { TAB = tab; store.set('tab', tab); render(); window.scrollTo(0, 0); }
function render() {
  renderTabs();
  if (TAB !== 'map' && map) { map.remove(); map = null; }
  ({ today: renderToday, map: renderMap, catches: renderCatches, fish: renderFish, more: renderMore })[TAB]();
}

function placeBar() {
  return `<button class="place" id="placeBtn">📍 ${PLACE ? esc(PLACE.name) : esc(t('noPlace'))} · <u>${esc(t('changePlace'))}</u></button>`;
}

async function renderToday() {
  const m = $('#main');
  if (!PLACE) { m.innerHTML = `<div class="card"><h2>${esc(t('noPlace'))}</h2>${placePicker()}</div>`; bindPlacePicker(); return; }
  m.innerHTML = placeBar() + `<div class="card"><p class="muted">${esc(t('loading'))}</p></div>`;
  $('#placeBtn').onclick = openPlaceDialog;
  try { await loadWeather(); } catch {
    m.innerHTML = placeBar() + `<div class="card"><p>${esc(t('offline'))}</p><button class="btn" id="retry">${esc(t('retry'))}</button></div>`;
    $('#placeBtn').onclick = openPlaceDialog; $('#retry').onclick = () => { store.set('wx', null); renderToday(); };
    return;
  }
  if (TAB !== 'today') return;
  const days = computeDays();
  if (DAY >= days.length) DAY = 0;
  const d = days[DAY];
  const now = new Date();
  const cur = d.hours.find((x) => x.time.getHours() === now.getHours() && DAY === 0) || d.hours.reduce((a, b) => (b.s > a.s ? b : a));
  const h = WX.hourly, i = cur.i;
  const dp = h.pressure_msl[i] - h.pressure_msl[Math.max(0, i - 3)];
  const trend = dp > 2 ? t('fastRise') : dp > 0.6 ? t('rising') : dp < -3 ? t('fastFall') : dp < -0.6 ? t('falling') : t('stable');
  const { sc, moon, sol } = d.extra;
  const month = d.date.getMonth() + 1;
  const season = FISH.filter((f) => f.m.includes(month));
  const why = [...new Map(cur.reasons.map((r) => [r[1], r])).values()];
  const maxS = 100;
  m.innerHTML = placeBar() + `
    <div class="days">${days.map((x, k) => `<div class="day" data-day="${k}" aria-pressed="${k === DAY}"><small>${k === 0 ? esc(t('today')) : esc(fmtDate(x.date, { weekday: 'short' }))}</small><b style="color:${color(x.score)}">${x.score}</b><small>${esc(fmtDate(x.date, { day: 'numeric', month: 'short' }))}</small></div>`).join('')}</div>
    <div class="card"><div class="row">${ring(d.score)}<div><p class="muted" style="margin:0">${esc(t('bite'))}</p><p class="big" style="color:${color(d.score)};font-size:24px">${esc(label(d.score))}</p>
      ${d.best ? `<p style="margin:4px 0 0"><b>${esc(t('best'))}:</b> ${fmtTime(d.best.from)}–${fmtTime(d.best.to)}</p>` : ''}</div></div>
      <h3>${esc(t('hourly'))}</h3>
      <div class="bars">${d.hours.map((x) => `<div title="${fmtTime(x.time)}: ${x.s}" class="${DAY === 0 && x.time.getHours() === now.getHours() ? 'now' : ''}" style="height:${(x.s / maxS) * 100}%;background:${color(x.s)}"></div>`).join('')}</div>
      <div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div>
      <h3>${esc(t('why'))} (${fmtTime(cur.time)})</h3>
      <div>${why.map(([sign, k]) => `<span class="pill" style="${sign === '-' ? 'background:#fbe7e7;color:var(--bad)' : ''}">${sign === '+' ? '▲' : '▼'} ${esc(t(k))}</span>`).join('') || '–'}</div>
    </div>
    <div class="grid2">
      <div class="card" style="margin:0"><p class="muted" style="margin:0">${esc(t('pressure'))}</p><b style="font-size:22px">${num(h.pressure_msl[i], 0)}</b> ${esc(t('hpa'))}<p class="muted" style="margin:0">${esc(trend)}</p></div>
      <div class="card" style="margin:0"><div class="row">${compass(h.wind_direction_10m[i])}<div><p class="muted" style="margin:0">${esc(t('wind'))}</p><b style="font-size:22px">${num(h.wind_speed_10m[i])}</b> ${esc(t('ms'))}<p class="muted" style="margin:0">↯ ${num(h.wind_gusts_10m[i])}</p></div></div></div>
      <div class="card" style="margin:0"><p class="muted" style="margin:0">${esc(t('temp'))}</p><b style="font-size:22px">${num(h.temperature_2m[i])}°</b><p class="muted" style="margin:0">${esc(t('rain'))} ${num(h.precipitation[i])} ${esc(t('mm'))} · ☁ ${num(h.cloud_cover[i], 0)}%</p></div>
      <div class="card" style="margin:0"><div class="row">${moonSvg(moon)}<div><p class="muted" style="margin:0">${esc(t('moon'))}</p><b>${esc(moon.name)}</b><p class="muted" style="margin:0">${num(moon.frac * 100, 0)}% ${esc(t('moonIllum'))}</p></div></div></div>
    </div>
    <div class="card"><div class="grid2">
      <div><p class="muted" style="margin:0">☀ ${esc(t('sunrise'))} / ${esc(t('sunset'))}</p><b>${fmtTime(sc.sunrise)} / ${fmtTime(sc.sunset)}</b></div>
      <div><p class="muted" style="margin:0">${esc(t('major'))}</p><b>${sol.major.map(fmtTime).join(', ') || '–'}</b><p class="muted" style="margin:4px 0 0">${esc(t('minor'))}: ${sol.minor.map(fmtTime).join(', ') || '–'}</p></div>
    </div></div>
    <div class="card"><h2>${esc(t('tipOfDay'))}</h2><div class="chips" style="flex-wrap:wrap">${season.map((f) => `<button class="chip" data-fish="${f.id}">${esc(name(f))}</button>`).join('')}</div>
      <p class="legal">${esc(t('estimate'))}</p>
      <p class="muted" style="margin:6px 0 0">${esc(t('updatedAt'))}: ${fmtTime(new Date(store.get('wx', {}).at || Date.now()))}</p></div>`;
  $('#placeBtn').onclick = openPlaceDialog;
  $$('.day').forEach((el) => (el.onclick = () => { DAY = +el.dataset.day; renderToday(); }));
  $$('[data-fish]').forEach((el) => (el.onclick = () => openFish(el.dataset.fish)));
}

function placePicker() {
  return `<div class="row"><input class="i" id="q" placeholder="${esc(t('search'))}" autocomplete="off"><button class="btn" id="qBtn">${esc(t('searchBtn'))}</button></div>
    <button class="btn light" id="gps" style="margin-top:10px;width:100%">📍 ${esc(t('usePos'))}</button><div class="list" id="qRes"></div>`;
}
function bindPlacePicker(done) {
  const pick = (p) => { PLACE = p; store.set('place', p); store.set('wx', null); DAY = 0; if (done) done(); render(); };
  const search = async () => {
    const q = $('#q').value.trim(); if (!q) return;
    $('#qRes').innerHTML = `<p class="muted">${esc(t('loading'))}</p>`;
    try {
      const r = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=${L}`)).json();
      const res = r.results || [];
      $('#qRes').innerHTML = res.map((x, k) => `<div class="item" data-k="${k}"><div class="ph">📍</div><div class="t"><b>${esc(x.name)}</b><span>${esc([x.admin1, x.country].filter(Boolean).join(', '))}</span></div></div>`).join('') || `<p class="muted">–</p>`;
      $$('#qRes .item').forEach((el) => (el.onclick = () => { const x = res[+el.dataset.k]; pick({ name: x.name, lat: x.latitude, lon: x.longitude }); }));
    } catch { $('#qRes').innerHTML = `<p class="muted">${esc(t('offline'))}</p>`; }
  };
  $('#qBtn').onclick = search;
  $('#q').onkeydown = (e) => { if (e.key === 'Enter') search(); };
  $('#gps').onclick = () => locate((p) => pick({ name: t('usePos'), ...p }));
}
function locate(cb) {
  if (!navigator.geolocation) return toast(t('locErr'));
  navigator.geolocation.getCurrentPosition((p) => cb({ lat: +p.coords.latitude.toFixed(4), lon: +p.coords.longitude.toFixed(4) }), () => toast(t('locErr')), { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
}
function openPlaceDialog() {
  const spots = store.get('spots', []);
  dialog(`<div class="top"><h2>${esc(t('changePlace'))}</h2><button class="x" data-close>×</button></div>${placePicker()}
    ${spots.length ? `<h3>${esc(t('spots'))}</h3><div class="list">${spots.map((s, k) => `<div class="item" data-s="${k}"><div class="ph">🎣</div><div class="t"><b>${esc(s.name)}</b></div></div>`).join('')}</div>` : ''}`);
  bindPlacePicker(closeDialog);
  $$('[data-s]').forEach((el) => (el.onclick = () => { const s = spots[+el.dataset.s]; PLACE = { name: s.name, lat: s.lat, lon: s.lon }; store.set('place', PLACE); store.set('wx', null); DAY = 0; closeDialog(); render(); }));
}

// ---------- map ----------
function renderMap() {
  const spots = store.get('spots', []);
  $('#main').innerHTML = `<div class="row" style="margin:8px 0"><button class="btn" id="addSpot">＋ ${esc(t('addSpot'))}</button><button class="btn light" id="me">📍</button>
    <label class="row muted" style="margin-left:auto;gap:6px"><input type="checkbox" id="showC" ${store.get('showC', true) ? 'checked' : ''}> ${esc(t('showCatches'))}</label></div>
    <p class="muted hide" id="hint">${esc(t('addSpotHint'))}</p><div id="map"></div>
    <div class="card"><h2>${esc(t('spots'))}</h2><div class="list">${spots.map((s, k) => `<div class="item" data-s="${k}"><div class="ph">🎣</div><div class="t"><b>${esc(s.name)}</b><span>${s.lat.toFixed(4)}, ${s.lon.toFixed(4)}</span></div></div>`).join('') || `<p class="muted">${esc(t('noSpots'))}</p>`}</div></div>`;
  const center = PLACE ? [PLACE.lat, PLACE.lon] : spots[0] ? [spots[0].lat, spots[0].lon] : [55.17, 23.88];
  map = L_map('map', center, PLACE || spots[0] ? 11 : 7);
  drawSpots();
  map.on('click', (e) => { if (!addingSpot) return; addingSpot = false; $('#hint').classList.add('hide'); editSpot({ lat: +e.latlng.lat.toFixed(5), lon: +e.latlng.lng.toFixed(5), name: '' }); });
  $('#addSpot').onclick = () => { addingSpot = true; $('#hint').classList.remove('hide'); };
  $('#me').onclick = () => locate((p) => map.setView([p.lat, p.lon], 13));
  $('#showC').onchange = (e) => { store.set('showC', e.target.checked); drawSpots(); };
  $$('[data-s]').forEach((el) => (el.onclick = () => { const s = spots[+el.dataset.s]; map.setView([s.lat, s.lon], 14); spotPopup(s, +el.dataset.s); }));
}
function L_map(id, center, zoom) {
  const m = window.L.map(id, { zoomControl: true }).setView(center, zoom);
  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(m);
  return m;
}
function drawSpots() {
  if (!map) return;
  if (spotLayer) spotLayer.remove();
  spotLayer = window.L.layerGroup().addTo(map);
  const icon = (cls, txt) => window.L.divIcon({ className: '', html: `<div class="spot-marker ${cls}">${txt}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
  store.get('spots', []).forEach((s, k) => window.L.marker([s.lat, s.lon], { icon: icon('', '🎣') }).addTo(spotLayer).on('click', () => spotPopup(s, k)));
  if (store.get('showC', true)) CATCHES.filter((c) => c.lat).forEach((c) => window.L.marker([c.lat, c.lon], { icon: icon('catch', '🐟') }).addTo(spotLayer).on('click', () => openCatch(c.id)));
}
function spotPopup(s, k) {
  const caught = CATCHES.filter((c) => c.spot === s.name).length;
  dialog(`<div class="top"><h2>${esc(s.name)}</h2><button class="x" data-close>×</button></div>
    <p class="muted">${s.lat.toFixed(5)}, ${s.lon.toFixed(5)} · 🐟 ${caught}</p>${s.notes ? `<p>${esc(s.notes)}</p>` : ''}
    <div class="row" style="flex-wrap:wrap"><button class="btn" id="fc">${esc(t('forecastHere'))}</button>
    <a class="btn light" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.openstreetmap.org/directions?to=${s.lat},${s.lon}">${esc(t('navigate'))}</a>
    <button class="btn light" id="ed">✎</button><button class="btn red" id="dl">${esc(t('del'))}</button></div>`);
  $('#fc').onclick = () => { PLACE = { name: s.name, lat: s.lat, lon: s.lon }; store.set('place', PLACE); store.set('wx', null); DAY = 0; closeDialog(); go('today'); };
  $('#ed').onclick = () => editSpot(s, k);
  $('#dl').onclick = () => { const a = store.get('spots', []); a.splice(k, 1); store.set('spots', a); closeDialog(); toast(t('deleted')); render(); };
}
function editSpot(s, k) {
  dialog(`<div class="top"><h2>${esc(t('addSpot'))}</h2><button class="x" data-close>×</button></div>
    <label class="f">${esc(t('spotName'))}</label><input class="i" id="sn" value="${esc(s.name)}">
    <label class="f">${esc(t('notes'))}</label><textarea class="i" id="sno">${esc(s.notes || '')}</textarea>
    <p class="muted">${s.lat}, ${s.lon}</p><button class="btn" id="ss" style="width:100%">${esc(t('save'))}</button>`);
  $('#sn').focus();
  $('#ss').onclick = () => {
    const a = store.get('spots', []);
    const v = { lat: s.lat, lon: s.lon, name: $('#sn').value.trim() || `${t('spot')} ${a.length + 1}`, notes: $('#sno').value.trim() };
    if (k == null) a.push(v); else a[k] = v;
    store.set('spots', a); closeDialog(); toast(t('saved')); render();
  };
}

// ---------- catches ----------
function renderCatches() {
  const list = [...CATCHES].sort((a, b) => b.at - a.at);
  const shown = FILTER === 'all' ? list : list.filter((c) => c.species === FILTER);
  const used = [...new Set(list.map((c) => c.species))];
  const year = new Date().getFullYear();
  const yr = list.filter((c) => new Date(c.at).getFullYear() === year);
  const kg = list.reduce((a, c) => a + (+c.weight || 0), 0);
  const big = list.reduce((a, c) => (+c.weight || 0) > (+a?.weight || 0) ? c : a, null);
  const sessions = new Set(list.map((c) => new Date(c.at).toDateString())).size;
  $('#main').innerHTML = `
    <div class="row" style="margin:8px 0"><button class="btn" id="add" style="flex:1">＋ ${esc(t('addCatch'))}</button><button class="btn light" id="sess">⏱ ${esc(t('session'))}</button></div>
    <div class="grid3"><div class="stat"><b>${list.length}</b><span>${esc(t('total'))}</span></div><div class="stat"><b>${num(kg)}</b><span>${esc(t('totalKg'))}</span></div><div class="stat"><b>${yr.length}</b><span>${esc(t('thisYear'))}</span></div></div>
    ${list.length ? `<div class="card"><h2>${esc(t('stats'))}</h2>${statsHtml(list, big, sessions)}</div>` : ''}
    <div class="card"><div class="chips"><button class="chip" data-f="all" aria-pressed="${FILTER === 'all'}">${esc(t('all'))}</button>${used.map((s) => `<button class="chip" data-f="${esc(s)}" aria-pressed="${FILTER === s}">${esc(fishName(s))}</button>`).join('')}</div>
      <div class="list">${shown.map(catchRow).join('') || `<p class="empty">${esc(t('noCatches'))}</p>`}</div></div>`;
  $('#add').onclick = () => editCatch();
  $('#sess').onclick = openSession;
  $$('[data-f]').forEach((el) => (el.onclick = () => { FILTER = el.dataset.f; renderCatches(); }));
  $$('[data-c]').forEach((el) => (el.onclick = () => openCatch(el.dataset.c)));
}
function catchRow(c) {
  return `<div class="item" data-c="${esc(c.id)}">${c.photo ? `<img src="${c.photo}" alt="">` : '<div class="ph">🐟</div>'}<div class="t"><b>${esc(fishName(c.species))}${c.weight ? ' · ' + num(c.weight, 2) + ' kg' : ''}${c.length ? ' · ' + num(c.length, 0) + ' cm' : ''}</b>
    <span>${esc(fmtDate(c.at, { day: 'numeric', month: 'short', year: 'numeric' }))} ${fmtTime(new Date(c.at))}${c.spot ? ' · ' + esc(c.spot) : ''}${c.released ? ' · ↺' : ''}</span></div></div>`;
}
function statsHtml(list, big, sessions) {
  const count = (key) => { const m = {}; list.forEach((c) => { const k = c[key]; if (k != null && k !== '') m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const species = count('species').slice(0, 6);
  const baits = count('bait').slice(0, 5);
  const hours = {}; list.forEach((c) => { const h = new Date(c.at).getHours(); hours[h] = (hours[h] || 0) + 1; });
  const hmax = Math.max(1, ...Object.values(hours));
  const recs = {}; list.forEach((c) => { if (+c.weight && (!recs[c.species] || +c.weight > +recs[c.species].weight)) recs[c.species] = c; });
  const bar = (n, max) => `<div style="height:6px;border-radius:3px;background:var(--acc);width:${Math.max(4, (n / max) * 100)}%"></div>`;
  return `<div class="grid2"><div class="stat"><b>${big ? num(big.weight, 2) + ' kg' : '–'}</b><span>${esc(t('biggest'))}${big ? ': ' + esc(fishName(big.species)) : ''}</span></div><div class="stat"><b>${sessions}</b><span>${esc(t('sessions'))}</span></div></div>
    <h3>${esc(t('bySpecies'))}</h3>${species.map(([k, n]) => `<div class="rec"><span>${esc(fishName(k))}</span><b>${n}</b></div>${bar(n, species[0][1])}`).join('')}
    ${baits.length ? `<h3>${esc(t('bestBaits'))}</h3>${baits.map(([k, n]) => `<div class="rec"><span>${esc(name(BAITS[k]) || k)}</span><b>${n}</b></div>`).join('')}` : ''}
    <h3>${esc(t('bestHours'))}</h3><div class="bars" style="height:60px">${Array.from({ length: 24 }, (_, h) => `<div style="height:${((hours[h] || 0) / hmax) * 100}%;background:var(--acc)" title="${h}:00 – ${hours[h] || 0}"></div>`).join('')}</div><div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div>
    ${Object.keys(recs).length ? `<h3>🏆 ${esc(t('records'))}</h3>${Object.values(recs).sort((a, b) => b.weight - a.weight).map((c) => `<div class="rec"><span>${esc(fishName(c.species))}</span><b>${num(c.weight, 2)} kg</b></div>`).join('')}` : ''}`;
}
function openCatch(id) {
  const c = CATCHES.find((x) => x.id === id); if (!c) return;
  const w = c.wx;
  dialog(`<div class="top"><h2>${esc(fishName(c.species))}</h2><button class="x" data-close>×</button></div>
    ${c.photo ? `<img class="photo-prev" src="${c.photo}" alt="">` : ''}
    <div class="grid2" style="margin-top:10px"><div class="stat"><b>${c.weight ? num(c.weight, 2) + ' kg' : '–'}</b><span>${esc(t('weight'))}</span></div><div class="stat"><b>${c.length ? num(c.length, 0) + ' cm' : '–'}</b><span>${esc(t('length'))}</span></div></div>
    <p>${esc(fmtDate(c.at, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}, ${fmtTime(new Date(c.at))}</p>
    <p>${c.bait ? `<span class="pill">${esc(name(BAITS[c.bait]) || c.bait)}</span>` : ''}${c.method ? `<span class="pill">${esc(t('methods')[c.method] || c.method)}</span>` : ''}${c.spot ? `<span class="pill">📍 ${esc(c.spot)}</span>` : ''}${c.released ? `<span class="pill">↺ ${esc(t('released'))}</span>` : ''}</p>
    ${c.notes ? `<p>${esc(c.notes)}</p>` : ''}
    ${w ? `<p class="muted">${esc(t('weatherAt'))}: ${num(w.temp)}° · ${num(w.p, 0)} ${esc(t('hpa'))} · ${esc(t('wind'))} ${num(w.wind)} ${esc(t('ms'))} · ${esc(w.moon || '')}</p>` : ''}
    <div class="row"><button class="btn light" id="ed" style="flex:1">✎</button>${navigator.share ? `<button class="btn light" id="sh">${esc(t('share'))}</button>` : ''}<button class="btn red" id="dl">${esc(t('del'))}</button></div>`);
  $('#ed').onclick = () => editCatch(c);
  $('#dl').onclick = async () => { if (!confirm(t('sure'))) return; await db.del(c.id); CATCHES = CATCHES.filter((x) => x.id !== c.id); closeDialog(); toast(t('deleted')); render(); };
  if ($('#sh')) $('#sh').onclick = () => navigator.share({ title: 'FishBite', text: `🎣 ${fishName(c.species)}${c.weight ? ' ' + c.weight + ' kg' : ''}${c.length ? ', ' + c.length + ' cm' : ''} – FishBite` }).catch(() => {});
}
function editCatch(c0, preset) {
  const c = c0 || { id: uid(), at: Date.now(), species: preset?.species || store.get('lastSpecies', 'perch'), bait: store.get('lastBait', ''), method: store.get('lastMethod', 'float'), spot: PLACE?.name || '' };
  const local = new Date(c.at - new Date(c.at).getTimezoneOffset() * 60e3).toISOString().slice(0, 16);
  const spots = store.get('spots', []);
  dialog(`<div class="top"><h2>${esc(t('addCatch'))}</h2><button class="x" data-close>×</button></div>
    <label class="f">${esc(t('species'))}</label><select class="i" id="cs">${FISH.map((f) => `<option value="${f.id}" ${f.id === c.species ? 'selected' : ''}>${esc(name(f))}</option>`).join('')}</select>
    <div class="grid2"><div><label class="f">${esc(t('weight'))}</label><input class="i" id="cw" type="number" inputmode="decimal" step="0.01" min="0" value="${esc(c.weight || '')}"></div>
    <div><label class="f">${esc(t('length'))}</label><input class="i" id="cl" type="number" inputmode="decimal" step="1" min="0" value="${esc(c.length || '')}"></div></div>
    <div class="grid2"><div><label class="f">${esc(t('bait'))}</label><select class="i" id="cb"><option value="">–</option>${Object.entries(BAITS).map(([k, v]) => `<option value="${k}" ${k === c.bait ? 'selected' : ''}>${esc(name(v))}</option>`).join('')}</select></div>
    <div><label class="f">${esc(t('method'))}</label><select class="i" id="cm">${Object.entries(t('methods')).map(([k, v]) => `<option value="${k}" ${k === c.method ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div></div>
    <label class="f">${esc(t('spot'))}</label><input class="i" id="cp" list="spotList" value="${esc(c.spot || '')}"><datalist id="spotList">${spots.map((s) => `<option value="${esc(s.name)}">`).join('')}</datalist>
    <label class="f">${esc(t('when'))}</label><input class="i" id="ct" type="datetime-local" value="${local}">
    <label class="check" style="border:0"><input type="checkbox" id="cr" ${c.released ? 'checked' : ''}><span>${esc(t('released'))}</span></label>
    <label class="f">${esc(t('notes'))}</label><textarea class="i" id="cn">${esc(c.notes || '')}</textarea>
    <label class="btn light" style="display:block;text-align:center;margin-top:10px">📷 ${esc(t('takePhoto'))}<input type="file" id="cf" accept="image/*" capture="environment" hidden></label>
    <img class="photo-prev ${c.photo ? '' : 'hide'}" id="cpv" src="${c.photo || ''}" alt="">
    <button class="btn" id="csave" style="width:100%;margin-top:12px">${esc(t('save'))}</button>`);
  let photo = c.photo || '';
  $('#cf').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; photo = await shrink(f); $('#cpv').src = photo; $('#cpv').classList.remove('hide'); };
  $('#csave').onclick = async () => {
    $('#csave').disabled = true;
    const v = { ...c, species: $('#cs').value, weight: parseFloat($('#cw').value) || null, length: parseFloat($('#cl').value) || null, bait: $('#cb').value, method: $('#cm').value,
      spot: $('#cp').value.trim(), at: new Date($('#ct').value).getTime() || Date.now(), released: $('#cr').checked, notes: $('#cn').value.trim(), photo };
    const sp = spots.find((s) => s.name === v.spot);
    if (sp) { v.lat = sp.lat; v.lon = sp.lon; } else if (!c0 && PLACE && v.spot === PLACE.name) { v.lat = PLACE.lat; v.lon = PLACE.lon; }
    if (!c0) {
      if (!sp && navigator.geolocation) await new Promise((res) => navigator.geolocation.getCurrentPosition((p) => { v.lat = +p.coords.latitude.toFixed(5); v.lon = +p.coords.longitude.toFixed(5); res(); }, res, { timeout: 5000, maximumAge: 120000 }));
      v.wx = weatherAt(v.at);
    }
    store.set('lastSpecies', v.species); store.set('lastBait', v.bait); store.set('lastMethod', v.method);
    await db.put(v);
    CATCHES = CATCHES.filter((x) => x.id !== v.id).concat(v);
    if (SESSION.start) { SESSION.ids = [...new Set([...(SESSION.ids || []), v.id])]; store.set('session', SESSION); }
    closeDialog(); toast(t('saved')); render();
  };
}
function weatherAt(at) {
  if (!WX) return null;
  const h = WX.hourly; let best = -1, diff = Infinity;
  h.time.forEach((tm, k) => { const d = Math.abs(new Date(tm) - at); if (d < diff) { diff = d; best = k; } });
  if (best < 0 || diff > 3 * 3600e3) return null;
  return { temp: h.temperature_2m[best], p: h.pressure_msl[best], wind: h.wind_speed_10m[best], moon: moonInfo(new Date(at)).name };
}
function shrink(file) {
  return new Promise((res) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      res(cv.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => res('');
    img.src = url;
  });
}

// ---------- session timer ----------
let SESSION = store.get('session', {});
function openSession() {
  const tick = () => {
    const el = $('#tm'); if (!el) return clearInterval(openSession.h);
    const s = SESSION.start ? Math.floor((Date.now() - SESSION.start) / 1000) : 0;
    el.textContent = `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };
  const draw = () => {
    const mine = CATCHES.filter((c) => (SESSION.ids || []).includes(c.id));
    dialog(`<div class="top"><h2>⏱ ${esc(t('session'))}</h2><button class="x" data-close>×</button></div>
      <div class="timer" id="tm">00:00:00</div>
      <div class="row">${SESSION.start ? `<button class="btn" id="q" style="flex:1">${esc(t('quickCatch'))}</button><button class="btn red" id="st">${esc(t('stop'))}</button>` : `<button class="btn" id="go" style="flex:1">${esc(t('start'))}</button>`}</div>
      ${mine.length ? `<h3>${esc(t('inSession'))}: ${mine.length} · ${num(mine.reduce((a, c) => a + (+c.weight || 0), 0))} kg</h3><div class="list">${mine.map(catchRow).join('')}</div>` : ''}`);
    tick(); clearInterval(openSession.h); openSession.h = setInterval(tick, 1000);
    if ($('#go')) $('#go').onclick = () => { SESSION = { start: Date.now(), ids: [] }; store.set('session', SESSION); draw(); };
    if ($('#st')) $('#st').onclick = () => { SESSION = {}; store.set('session', SESSION); draw(); };
    if ($('#q')) $('#q').onclick = () => editCatch(null);
    $$('#dlg [data-c]').forEach((el) => (el.onclick = () => openCatch(el.dataset.c)));
  };
  draw();
}

// ---------- fish guide ----------
function renderFish() {
  const month = new Date().getMonth() + 1;
  const q = (renderFish.q || '').toLowerCase();
  const list = FISH.filter((f) => !q || [f.lt, f.en, f.ru, f.lat].join(' ').toLowerCase().includes(q));
  $('#main').innerHTML = `<div class="card"><h2>${esc(t('guide'))}</h2><input class="i" id="fq" placeholder="${esc(t('search2'))}" value="${esc(renderFish.q || '')}">
    <div class="list" style="margin-top:6px">${list.map((f) => `<div class="item" data-fish="${f.id}"><div class="ph">🐟</div><div class="t"><b>${esc(name(f))}</b><span><i>${esc(f.lat)}</i>${f.m.includes(month) ? ` · <span style="color:var(--good)">● ${esc(t('inSeason'))}</span>` : ''}</span></div></div>`).join('')}</div>
    <p class="legal">${esc(t('rules'))}</p></div>`;
  $('#fq').oninput = (e) => { renderFish.q = e.target.value; const pos = e.target.selectionStart; renderFish(); const i = $('#fq'); i.focus(); i.setSelectionRange(pos, pos); };
  $$('[data-fish]').forEach((el) => (el.onclick = () => openFish(el.dataset.fish)));
}
function openFish(id) {
  const f = FISH.find((x) => x.id === id);
  const mine = CATCHES.filter((c) => c.species === id);
  const rec = mine.reduce((a, c) => ((+c.weight || 0) > (+a?.weight || 0) ? c : a), null);
  dialog(`<div class="top"><h2>${esc(name(f))}</h2><button class="x" data-close>×</button></div>
    <p class="muted"><i>${esc(f.lat)}</i> · ${esc([f.lt, f.en, f.ru].filter((x) => x !== name(f)).join(' · '))}</p>
    <p>${esc(name(f.tip))}</p>
    <h3>${esc(t('bestMonths'))}</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:3px">${t('months').map((mn, k) => `<div style="text-align:center;font-size:11px;padding:6px 0;border-radius:6px;background:${f.m.includes(k + 1) ? 'var(--acc)' : 'var(--acc2)'};color:${f.m.includes(k + 1) ? '#fff' : 'var(--sub)'}">${esc(mn)}</div>`).join('')}</div>
    <h3>${esc(t('baits'))}</h3><div>${f.b.map((b) => `<span class="pill">${esc(name(BAITS[b]))}</span>`).join('')}</div>
    <h3>${esc(t('lives'))}</h3><p style="margin:0">${esc(name(HABITAT[f.h]))}</p>
    ${mine.length ? `<h3>🏆 ${esc(t('records'))}</h3><p style="margin:0">${mine.length} × · ${rec ? num(rec.weight, 2) + ' kg' : ''}</p>` : ''}
    <p class="legal">${esc(t('rules'))}</p>
    <button class="btn" id="fadd" style="width:100%;margin-top:10px">＋ ${esc(t('addCatch'))}</button>`);
  $('#fadd').onclick = () => editCatch(null, { species: id });
}

// ---------- more ----------
function renderMore() {
  const gearDone = store.get('gear', []);
  $('#main').innerHTML = `
    <div class="card"><h2>🪢 ${esc(t('knots'))}</h2><div class="list">${KNOTS.map((k) => `<div class="item" data-k="${k.id}"><div class="ph">🪢</div><div class="t"><b>${esc(name(k.name))}</b><span>${esc(name(k.use))}</span></div></div>`).join('')}</div></div>
    <div class="card"><div class="top"><h2>🎒 ${esc(t('gear'))}</h2><button class="btn light" id="gr">${esc(t('resetGear'))}</button></div>
      ${T[L] && GEAR[L].map((g, k) => `<label class="check ${gearDone.includes(k) ? 'done' : ''}"><input type="checkbox" data-g="${k}" ${gearDone.includes(k) ? 'checked' : ''}><span>${esc(g)}</span></label>`).join('')}</div>
    <div class="card"><h2>⏱ ${esc(t('session'))}</h2><button class="btn" id="sess" style="width:100%">${esc(SESSION.start ? t('inSession') : t('start'))}</button></div>
    <div class="card"><h2>💾 ${esc(t('data'))}</h2><div class="row" style="flex-wrap:wrap"><button class="btn light" id="ex">${esc(t('export'))}</button><button class="btn light" id="exc">${esc(t('exportCsv'))}</button><button class="btn light" id="im">${esc(t('import'))}</button><button class="btn red" id="clr">${esc(t('clearAll'))}</button></div></div>
    <div class="card"><h2>${esc(t('about'))}</h2><p>${esc(t('aboutText'))}</p><p class="legal">${esc(t('rules'))}</p><p class="muted">FishBite v${esc(VERSION)} · <a href="https://github.com/Vakajank-cy/kibimas" target="_blank" rel="noopener">GitHub</a></p></div>`;
  $$('[data-k]').forEach((el) => (el.onclick = () => openKnot(el.dataset.k)));
  $$('[data-g]').forEach((el) => (el.onchange = () => { const k = +el.dataset.g; let a = store.get('gear', []); a = el.checked ? [...a, k] : a.filter((x) => x !== k); store.set('gear', a); el.parentElement.classList.toggle('done', el.checked); }));
  $('#gr').onclick = () => { store.set('gear', []); renderMore(); };
  $('#sess').onclick = openSession;
  $('#ex').onclick = () => download('kibimas.json', JSON.stringify({ app: 'kibimas', version: VERSION, spots: store.get('spots', []), catches: CATCHES }, null, 1), 'application/json');
  $('#exc').onclick = () => {
    const rows = [['date', 'fish', 'weight_kg', 'length_cm', 'bait', 'method', 'spot', 'lat', 'lon', 'released', 'notes']].concat(
      [...CATCHES].sort((a, b) => a.at - b.at).map((c) => [new Date(c.at).toISOString(), fishName(c.species), c.weight ?? '', c.length ?? '', name(BAITS[c.bait]) || '', t('methods')[c.method] || '', c.spot || '', c.lat ?? '', c.lon ?? '', c.released ? 1 : 0, c.notes || '']));
    download('kibimas.csv', '\ufeff' + rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv');
  };
  $('#im').onclick = () => $('#importFile').click();
  $('#clr').onclick = async () => { if (!confirm(t('sure'))) return; await db.clear(); CATCHES = []; store.set('spots', []); toast(t('deleted')); render(); };
}
function openKnot(id) {
  const k = KNOTS.find((x) => x.id === id);
  dialog(`<div class="top"><h2>${esc(name(k.name))}</h2><button class="x" data-close>×</button></div><p class="muted">${esc(name(k.use))}</p>
    <ol>${(k.steps[L] || k.steps.en).map((s) => `<li style="margin:8px 0">${esc(s)}</li>`).join('')}</ol>`);
}
function download(fname, text, type) {
  const blob = new Blob([text], { type });
  const file = new File([blob], fname, { type });
  if (navigator.canShare && /Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare({ files: [file] })) return navigator.share({ files: [file] }).catch(() => {});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
$('#importFile').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.catches)) throw new Error('bad file');
    for (const c of d.catches) if (c && c.id && c.species) await db.put(c);
    const spots = store.get('spots', []);
    for (const s of d.spots || []) if (s && typeof s.lat === 'number' && !spots.some((x) => x.lat === s.lat && x.lon === s.lon)) spots.push(s);
    store.set('spots', spots);
    CATCHES = await db.all();
    toast(`${t('imported')}: ${d.catches.length}`); render();
  } catch { toast('✕'); }
  e.target.value = '';
};

// ---------- dialog ----------
function dialog(html) {
  const d = $('#dlg'); $('#dlgIn').innerHTML = html;
  $$('[data-close]', d).forEach((b) => (b.onclick = closeDialog));
  if (!d.open) d.showModal();
}
function closeDialog() { const d = $('#dlg'); if (d.open) d.close(); }
$('#dlg').addEventListener('click', (e) => { if (e.target.id === 'dlg') closeDialog(); });

// ---------- start ----------
$$('#lang button').forEach((b) => (b.onclick = () => { L = b.dataset.l; store.set('lang', L); render(); }));
(async () => {
  CATCHES = await db.all();
  render();
  // refresh the forecast every 30 minutes while open
  setInterval(() => { if (TAB === 'today' && PLACE) { store.set('wx', null); renderToday(); } }, 30 * 60e3);
})();
