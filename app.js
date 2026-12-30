(function () {
  const STORAGE_KEY = 'alfa_strategy_2027_stage1_v3';
  const LEGACY_KEYS = ['alfa_strategy_2027_stage1_v2', 'alfa_strategy_2027_stage1_v1'];
  const SCHEMES = window.SCHEMES_DATA || [];
  const STAGE2 = window.STAGE2_MODULES;
  const STAGE2B = window.STAGE2B_MODULES;
  const QNLP = window.QUESTIONS_AND_NLP;
  const STATUS_OPTS = window.STATUS_OPTIONS;
  const GROUPS = window.SCHEME_GROUPS;

  // ---------- Monochrome Linear SVG Icons (Lucide-style, 100% theme-colored) ----------
  const ICON_PATHS = {
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><path d="M9 22v-4h6v4"/>',
    bridge: '<path d="M2 16h20"/><path d="M4 16v-4a8 8 0 0 1 16 0v4"/><line x1="7" y1="16" x2="7" y2="11"/><line x1="12" y1="16" x2="12" y2="8"/><line x1="17" y1="16" x2="17" y2="11"/>',
    landmark: '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    coins: '<circle cx="9" cy="10" r="6"/><path d="M14.8 8.3a6 6 0 1 1-4.5 9.4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    arrowDown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><line x1="7" y1="15" x2="17" y2="15"/>',
    compare: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'
  };

  function ico(name, size = 14) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; display:inline-block; vertical-align:-2px;">${ICON_PATHS[name] || ''}</svg>`;
  }

  function svgIco(name, x, y, color, size = 13) {
    const scale = (size / 24).toFixed(4);
    return `<g transform="translate(${x}, ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ''}</g>`;
  }

  // Strip any legacy color emojis from data strings so UI stays 100% monochrome linear
  function cleanText(str) {
    return String(str == null ? '' : str)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  // ---------- Design System Catalog (3 Styles x 5 Palettes x 3 Fonts) ----------
  const DESIGN_STYLES = [
    { id: 'neo', name: 'Неоморфизм 2.0', sub: 'Мягкая керамика' },
    { id: 'satin', name: 'Титановый Сатин', sub: 'Двойная оправа' },
    { id: 'bento', name: 'Bento Шёлк', sub: 'Шёлковые плитки' }
  ];

  const DESIGN_PALETTES = [
    // Серия «Керамика + Нефрит» (5 схем: 3 пастельные включая Шоколад + 2 яркие)
    { id: 'ceramic',            grp: 'Керамика + Нефрит (5 схем)', name: 'Керамика + Нефрит · Классика (пастель)',   dots: ['#e9e6e0', '#447366', '#bd7656'] },
    { id: 'ceramic_choco',      grp: 'Керамика + Нефрит (5 схем)', name: 'Керамика · Шоколад и Капучино (пастель)',  dots: ['#ede6de', '#6b4c3b', '#b37646'] },
    { id: 'ceramic_sage',       grp: 'Керамика + Нефрит (5 схем)', name: 'Керамика · Эвкалипт и Лён (пастель)',      dots: ['#e6ebe7', '#3f7363', '#8d7b56'] },
    { id: 'ceramic_emerald',    grp: 'Керамика + Нефрит (5 схем)', name: 'Керамика · Яркий Изумруд + Янтарь',        dots: ['#eae7e0', '#00996d', '#ea6f14'] },
    { id: 'ceramic_terracotta', grp: 'Керамика + Нефрит (5 схем)', name: 'Керамика · Яркий Нефрит + Коралл',         dots: ['#ede8e3', '#0f766e', '#e0483e'] },
    // Другие спокойные и монохром
    { id: 'ice',                grp: 'Другие пастельные и монохром', name: 'Голубой Лёд + Песок',                    dots: ['#e5ecf1', '#3c6a88', '#b57d4c'] },
    { id: 'lavender',           grp: 'Другие пастельные и монохром', name: 'Лаванда + Шалфей',                       dots: ['#ebe8f1', '#4b7d6e', '#6d5f99'] },
    { id: 'quartz',             grp: 'Другие пастельные и монохром', name: 'Розовый Кварц + Олива',                  dots: ['#efe9ea', '#5d754c', '#875465'] },
    { id: 'mono',               grp: 'Другие пастельные и монохром', name: 'Монохром + 1 акцент (Медь)',             dots: ['#eaeae8', '#454542', '#b86544'] },
    // Другие яркие
    { id: 'cobalt',             grp: 'Другие яркие',                 name: 'Яркий Кобальт + Изумруд',                dots: ['#2563eb', '#00a878', '#f97316'] },
    { id: 'sunset',             grp: 'Другие яркие',                 name: 'Яркий Коралл + Бирюза',                  dots: ['#e11d48', '#0d9488', '#ea580c'] }
  ];

  const DESIGN_FONTS = [
    { id: 'soft', name: 'Мягкий финтех' },
    { id: 'bank', name: 'Банковский строгий' },
    { id: 'editorial', name: 'Private Bank (Serif)' }
  ];

  // Exact SVG shadow hexes per palette & mode (SVG feDropShadow needs concrete colors)
  const SVG_SHADOWS = {
    ceramic:            { light: { dk: '#ccc7be', lt: '#ffffff' }, dark: { dk: '#131514', lt: '#2b302d' } },
    ceramic_choco:      { light: { dk: '#cfc3b6', lt: '#ffffff' }, dark: { dk: '#130f0d', lt: '#2f2622' } },
    ceramic_sage:       { light: { dk: '#c5cfc7', lt: '#ffffff' }, dark: { dk: '#0f1412', lt: '#26312c' } },
    ceramic_emerald:    { light: { dk: '#cbc5b9', lt: '#ffffff' }, dark: { dk: '#101412', lt: '#29332e' } },
    ceramic_terracotta: { light: { dk: '#cfc6bc', lt: '#ffffff' }, dark: { dk: '#111314', lt: '#2c3034' } },
    ice:                { light: { dk: '#c5d0da', lt: '#ffffff' }, dark: { dk: '#11151a', lt: '#273038' } },
    lavender:           { light: { dk: '#cec8da', lt: '#ffffff' }, dark: { dk: '#121017', lt: '#2b2836' } },
    quartz:             { light: { dk: '#d4c9cb', lt: '#ffffff' }, dark: { dk: '#161214', lt: '#322b2e' } },
    mono:               { light: { dk: '#ccccca', lt: '#ffffff' }, dark: { dk: '#121213', lt: '#2b2b2d' } },
    cobalt:             { light: { dk: '#c0cfea', lt: '#ffffff' }, dark: { dk: '#070b16', lt: '#1f2e4d' } },
    sunset:             { light: { dk: '#d9c0c7', lt: '#ffffff' }, dark: { dk: '#0c070e', lt: '#33223a' } }
  };

  // ---------- Default Implementation Timelines (S01..S15) ----------
  const DEFAULT_TIMELINES = {
    s01: { summary: '4–8 нед.', contractW: 3, techW: 3, pilotW: 2, targetDate: '', blocker: 'Согласование целевой ставки 0,30% и лимитов ЦБ/комплаенса с МП Банком' },
    s02: { summary: '3–5 нед.', contractW: 1, techW: 2, pilotW: 1, targetDate: '', blocker: 'Финализация договора ТКБ и завершение текущей тех. интеграции ESB' },
    s03: { summary: '3–6 нед.', contractW: 2, techW: 2, pilotW: 2, targetDate: '', blocker: 'Выбор первого банка КР на пилот и согласование формата реестров' },
    s04: { summary: '6–10 нед.', contractW: 4, techW: 3, pilotW: 2, targetDate: '', blocker: 'Ожидание первичных переговоров с Т-Банком' },
    s05: { summary: '6–12 нед.', contractW: 4, techW: 4, pilotW: 2, targetDate: '', blocker: 'Сбор актуальных тарифов и подтверждение прямых корсчетов' },
    s06: { summary: '8–14 нед.', contractW: 4, techW: 6, pilotW: 3, targetDate: '', blocker: 'Ответы Paygine по опросному листу и выбор банка-партнёра' },
    s07: { summary: '6–10 нед.', contractW: 3, techW: 4, pilotW: 2, targetDate: '', blocker: 'Проверка допустимости MCC/AFT и номинального счёта «Кубышка»' },
    s08: { summary: '10–16 нед.', contractW: 5, techW: 6, pilotW: 3, targetDate: '', blocker: 'Трёхсторонняя договорная и техническая совместимость (Paygine × МП × Sendy)' },
    s09: { summary: '8–16 нед.', contractW: 5, techW: 5, pilotW: 3, targetDate: '', blocker: 'Подтверждение реальных трансграничных рельсов на стороне Paygine' },
    s10: { summary: '4–8 нед.', contractW: 2, techW: 4, pilotW: 2, targetDate: '', blocker: 'Фиксация перечня IT-модулей (KYC / антифрод / API-шлюз)' },
    s11: { summary: '8–14 нед.', contractW: 4, techW: 4, pilotW: 3, targetDate: '', blocker: 'Юридическая изоляция от ОсОО «АльфаБрокер» и санкционный аудит' },
    s12: { summary: '10–16 нед.', contractW: 5, techW: 5, pilotW: 3, targetDate: '', blocker: 'Комплаенс-изоляция и верификация доступных банковских рельсов' },
    s13: { summary: '3–6 мес.', contractW: 8, techW: 8, pilotW: 4, targetDate: '', blocker: 'Проектирование фиатного МОСТА и получение агентского/банковского статуса' },
    s14: { summary: '2–4 мес.', contractW: 6, techW: 4, pilotW: 2, targetDate: '', blocker: 'Регистрация юрлица РФ / договор БПА или партнёрство с РНКО' },
    s15: { summary: '9–18 мес.', contractW: 24, techW: 16, pilotW: 8, targetDate: '', blocker: 'Лицензирование собственной ПО/НКО и требования к капиталу' },
    s16: { summary: '6–10 нед.', contractW: 2, techW: 4, pilotW: 2, targetDate: '', blocker: 'Наличие минимум 2 живых банков РФ (ТКБ + МП) и единой шины статусов' },
    s17: { summary: '2–4 нед.', contractW: 1, techW: 1, pilotW: 1, targetDate: '', blocker: 'Согласование регламента Pre-Compliance (проверки досье) с банком РФ и ESB' }
  };

  function buildDefaultFees(scheme) {
    const e = scheme.econ || {};
    const items = [];
    if (e.rfBankFeePct > 0) items.push({ id: 'f_rf', name: 'Российский банк / приём RUB', role: 'cost', type: 'pct', value: e.rfBankFeePct, status: 'Предложение', enabled: true });
    if (e.partnerFeePct > 0) items.push({ id: 'f_pt', name: 'Платёжный партнёр / шлюз', role: 'cost', type: 'pct', value: e.partnerFeePct, status: 'Предложение', enabled: true });
    if (e.foreignBankFeePct > 0) items.push({ id: 'f_fg', name: 'Зарубежный банк (зачисление)', role: 'cost', type: 'pct', value: e.foreignBankFeePct, status: 'Гипотеза', enabled: true });
    if (!items.length) items.push({ id: 'f_rf', name: 'Комиссия партнёра / банка', role: 'cost', type: 'pct', value: 0.30, status: 'Предложение', enabled: true });
    if (e.liquidityPct > 0) items.push({ id: 'f_liq', name: 'Стоимость ликвидности / фондирования', role: 'cost', type: 'pct', value: e.liquidityPct, status: 'Гипотеза', enabled: true });
    if (e.kycCostRub > 0) items.push({ id: 'f_kyc', name: 'KYC / проверка документов', role: 'cost', type: 'fix_op', value: e.kycCostRub, status: 'Внутр.', enabled: true });
    if (e.infraKMonth > 0) items.push({ id: 'f_it', name: 'IT, API и техподдержка', role: 'cost', type: 'fix_mo', value: e.infraKMonth * 1000, status: 'Внутр.', enabled: true });
    const basePartnerPct = (e.rfBankFeePct || 0) + (e.partnerFeePct || 0) + (e.foreignBankFeePct || 0);
    const marginPct = Math.max(0, Number(((e.ourClientFeePct || 0) - basePartnerPct).toFixed(3)));
    items.push({ id: 'f_our', name: 'Наша маржа (сверх себестоимости)', role: 'margin', type: 'pct', value: marginPct > 0 ? marginPct : 0.20, status: 'Внутр.', enabled: true });
    return items;
  }

  // ---------- Persistent Store ----------
  function defaultStore() {
    return {
      style: 'neo',        // 'neo' | 'satin' | 'bento'
      palette: 'ceramic',  // Default: Керамика + Нефрит
      theme: 'light',      // 'light' | 'dark'
      font: 'soft',        // 'soft' | 'bank' | 'editorial'
      activeSchemeId: 's01',
      viewMode: 'single',
      showHidden: false,
      groupFilter: 'all',
      searchQuery: '',
      overrides: {},
      hidden: {},
      comments: {},
      customSchemes: [],
      questionAnswers: {},   // contextId -> { qid: { answer, comment, owner, date, source, status, revisit, hidden } }
      customQuestions: {},   // contextId -> [ { qid, cat, text } ]
      questionFull62: {},    // contextId -> boolean
      compareIds: ['s01', 's02', 's03', 's06'],
      schemePrefs: {},       // schemeId -> { variantIdx, direction, mostMode }
      layers: { money: true, api: true, fee: true, contract: true },
      qCtx: 'paygine',
      builderState: null
    };
  }

  const WN_PREFIX = 'ALFA_STRAT_2027::';

  function loadStore() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const k of LEGACY_KEYS) {
          raw = localStorage.getItem(k);
          if (raw) break;
        }
      }
    } catch (_) {}
    if (!raw) {
      try { raw = sessionStorage.getItem(STORAGE_KEY); } catch (_) {}
    }
    if (!raw && typeof window.name === 'string' && window.name.startsWith(WN_PREFIX)) {
      raw = window.name.slice(WN_PREFIX.length);
    }
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const merged = Object.assign(defaultStore(), parsed);
        if (!DESIGN_STYLES.some(s => s.id === merged.style)) merged.style = 'neo';
        if (!DESIGN_PALETTES.some(p => p.id === merged.palette)) merged.palette = 'ceramic';
        if (!DESIGN_FONTS.some(f => f.id === merged.font)) merged.font = 'soft';
        return merged;
      } catch (_) {}
    }
    return defaultStore();
  }

  let store = loadStore();

  function saveStore() {
    const serialized = JSON.stringify(store);
    try { localStorage.setItem(STORAGE_KEY, serialized); } catch (_) {}
    try { sessionStorage.setItem(STORAGE_KEY, serialized); } catch (_) {}
    try { window.name = WN_PREFIX + serialized; } catch (_) {}
  }

  function showSavedToast(msg) {
    let el = document.getElementById('saveToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'saveToast';
      el.style.cssText = 'position:fixed; bottom:22px; right:24px; z-index:200; padding:9px 15px; border-radius:11px; background:var(--primary); color:var(--primary-fg); font-size:12.5px; font-weight:600; box-shadow:0 8px 24px rgba(0,0,0,0.18); opacity:0; transform:translateY(8px); transition:all 0.18s ease; pointer-events:none;';
      document.body.appendChild(el);
    }
    el.textContent = msg || 'Изменения сохранены';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    clearTimeout(window.__saveToastTimer);
    window.__saveToastTimer = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
    }, 2000);
  }

  function cleanExpiredHides() {
    const now = Date.now();
    let changed = false;
    Object.keys(store.hidden || {}).forEach(id => {
      const h = store.hidden[id];
      if (h && h.untilTs && now > h.untilTs) { delete store.hidden[id]; changed = true; }
    });
    if (changed) saveStore();
  }

  // ---------- ООО «Мост» Entity Presets (Name · Jurisdiction · Type · Function · Legal Basis) ----------
  const MOST_PRESETS = [
    {
      id: 'rf_tech',
      label: 'ООО «Мост» · РФ · Техпартнёр',
      title: 'ООО «Мост»',
      jurisdiction: 'РФ',
      type: 'Техпартнёр',
      routeFunction: 'Клиентский UI, передача API-ордеров и первичный KYC',
      method: 'IT-платформа / API (0 ₽ на свой счёт)',
      legalBasis: 'Технологический / IT-договор с банком'
    },
    {
      id: 'rf_itop',
      label: 'ООО «Мост» · РФ · IT-оператор',
      title: 'ООО «Мост»',
      jurisdiction: 'РФ',
      type: 'IT-оператор',
      routeFunction: 'Оператор клиентского интерфейса, маршрутизация заявок и KYC',
      method: 'IT-платформа / API / реестры (без хранения денег)',
      legalBasis: 'Договор IT-оператора и технологического сопровождения'
    },
    {
      id: 'rf_bpa',
      label: 'ООО «Мост» · РФ · БПА / Агент',
      title: 'ООО «Мост»',
      jurisdiction: 'РФ',
      type: 'БПА / Агент банка',
      routeFunction: 'Приём поручений, идентификация и агентское сопровождение',
      method: 'Агентский контур / СБП · 161-ФЗ',
      legalBasis: 'Договор банковского платёжного агента (161-ФЗ)'
    },
    {
      id: 'rf_wl',
      label: 'ООО «Мост» · РФ · White Label',
      title: 'ООО «Мост»',
      jurisdiction: 'РФ',
      type: 'White Label партнёр',
      routeFunction: 'Финансовое приложение под брендом МОСТ на базе банка РФ',
      method: 'White Label / Banking-as-a-Service API',
      legalBasis: 'Партнёрский White Label договор с банком РФ'
    },
    {
      id: 'rf_agg',
      label: 'ООО «Мост» · РФ · Платёжный агрегатор',
      title: 'ООО «Мост»',
      jurisdiction: 'РФ',
      type: 'Платёжный агрегатор',
      routeFunction: 'Агрегация фиатных платежей и маршрутизация по банкам',
      method: 'Платёжный шлюз / СБП / реестры',
      legalBasis: 'Договор платёжного агрегатора (161-ФЗ)'
    },
    {
      id: 'rf_rnko',
      label: 'ООО «Мост» · РФ · РНКО / НКО',
      title: 'ООО «Мост» (РНКО)',
      jurisdiction: 'РФ',
      type: 'РНКО / НКО',
      routeFunction: 'Собственный расчётный контур, эл. кошельки и переводы',
      method: 'Прямые корсчета / СБП / клиринг',
      legalBasis: 'Лицензия ЦБ РФ (РНКО / НКО)'
    },
    {
      id: 'kg_po',
      label: 'ОсОО «Мост» · Кыргызстан · Плат. орг.',
      title: 'ОсОО «Мост»',
      jurisdiction: 'Кыргызстан',
      type: 'Платёжная организация',
      routeFunction: 'Приём и распределение платежей на стороне КР',
      method: 'Локальные рельсы КР / API банков КР',
      legalBasis: 'Лицензия платёжной организации НБКР'
    },
    {
      id: 'kg_tech',
      label: 'ОсОО «Мост» · Кыргызстан · Техпартнёр',
      title: 'ОсОО «Мост»',
      jurisdiction: 'Кыргызстан',
      type: 'Техпартнёр',
      routeFunction: 'Технологическая витрина, сверка и интеграция банков КР',
      method: 'API-шлюз / реестры (без хранения денег)',
      legalBasis: 'Технологический договор (КР)'
    },
    {
      id: 'ab_llc',
      label: 'ООО «Мост» · Абхазия · Агент / Техпартнёр',
      title: 'ООО «Мост»',
      jurisdiction: 'Абхазия',
      type: 'Агент / Техпартнёр',
      routeFunction: 'Локальное сопровождение и клиентский контур в РА',
      method: 'Агентский / IT-контур · RUB',
      legalBasis: 'Агентский / технологический договор (РА)'
    },
    {
      id: 'so_llc',
      label: 'ООО «Мост» · Ю. Осетия · Агент / Техпартнёр',
      title: 'ООО «Мост»',
      jurisdiction: 'Южная Осетия',
      type: 'Агент / Техпартнёр',
      routeFunction: 'Локальное сопровождение и клиентский контур в РЮО',
      method: 'Агентский / IT-контур · RUB',
      legalBasis: 'Агентский / технологический договор (РЮО)'
    }
  ];

  const ENTITY_TYPE_SUGGESTIONS = [
    'Техпартнёр', 'IT-оператор', 'Брокер', 'Банк-партнёр', 'Банк-получатель', 'БПА / Агент банка',
    'White Label партнёр', 'Платёжная система', 'Платёжный агрегатор',
    'Платёжная организация', 'РНКО / НКО', 'Физлицо', 'Личный счёт'
  ];
  const JURISDICTION_SUGGESTIONS = ['РФ', 'Кыргызстан', 'Абхазия', 'Южная Осетия'];

  function getMostPreset(id) {
    return MOST_PRESETS.find(x => x.id === id) || MOST_PRESETS[0];
  }

  // Runtime transient UI state (hydrated from persistent store)
  const initPref = (store.schemePrefs && store.schemePrefs[store.activeSchemeId]) || {};
  const ui = {
    variantIdx: Number(initPref.variantIdx) || 0,
    direction: initPref.direction || 'in',
    mostMode: initPref.mostMode || 'without',
    mostPreset: initPref.mostPreset || 'rf_tech',
    selectedNode: 'partner',
    layers: Object.assign({ money: true, api: true, fee: true, contract: true }, store.layers || {}),
    simExpanded: false,
    simScenario: 'ok',
    simStep: 0,
    simAmount: 1000000,
    simTimer: null,
    activeTab: 'econ',
    hideTargetId: null,
    briefCopied: false,
    aiLens: 'arch',
    aiChat: {}, // schemeId -> [ { role: 'user'|'bot', text } ]
    builder: Object.assign({
      railInId: 'sbp',
      rfPartnerId: 'tkb',
      mostId: 'none',
      targetBankId: 'esb',
      destAccountId: 'self_rub',
      customRfName: '',
      customFgName: '',
      title: '',
      dailyVolMln: 200,
      weeksOverride: '',
      customFees: null
    }, store.builderState || {}),
    qCtx: store.qCtx || 'paygine',
    qCat: 'all',
    qStatus: 'all',
    qSearch: '',
    qShowHidden: false,
    qOnlyRevisit: false,
    qOpenIds: {},
    revFilterOpen: true,
    revType: 'all',
    revSearch: '',
    revSelected: {},
    exportFileName: 'export.txt',
    palMenuOpen: false,
    layerFilterOpen: false,
    showFlowLabels: false, // Default: clean minimalist pins + hover tooltips in design-system colors
    focusedNode: null,
    schemeEditOpen: false,
    nodeEditMode: false,
    aiDrafts: {},        // `${schemeId}:${qid}` -> generated AI answer text on demand
    editingQId: null,    // question currently being edited inline
    addingQOpen: false,
    textWiz: {
      step: 1,           // 1 = describe text, 2 = clarifying questions & preview
      rawText: '',
      parsed: null,
      ans: {}
    }
  };

  function persistSchemePref() {
    if (!store.schemePrefs) store.schemePrefs = {};
    store.schemePrefs[store.activeSchemeId] = {
      variantIdx: ui.variantIdx,
      direction: ui.direction,
      mostMode: ui.mostMode,
      mostPreset: ui.mostPreset
    };
    store.layers = Object.assign({}, ui.layers);
    saveStore();
  }

  function persistBuilderState() {
    store.builderState = JSON.parse(JSON.stringify(ui.builder));
    saveStore();
  }

  // ---------- Formatters ----------
  const fmt = (n, d = 0) => Number(n || 0).toLocaleString('ru-RU', { minimumFractionDigits: d, maximumFractionDigits: d });
  function fmtRub(v) {
    const sign = v < 0 ? '−' : '';
    const a = Math.abs(v);
    if (a >= 1e9) return `${sign}${fmt(a / 1e9, 2)} млрд ₽`;
    if (a >= 1e6) return `${sign}${fmt(a / 1e6, a >= 100e6 ? 1 : 2)} млн ₽`;
    if (a >= 1e3) return `${sign}${fmt(a / 1e3, 0)} тыс. ₽`;
    return `${sign}${fmt(a, 0)} ₽`;
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ---------- Scheme Helpers ----------
  function getAllSchemes() { return SCHEMES.concat(store.customSchemes || []); }
  function getScheme(id) { return getAllSchemes().find(s => s.id === id) || SCHEMES[0]; }
  function getOv(id) { if (!store.overrides[id]) store.overrides[id] = {}; return store.overrides[id]; }
  function getEffective(scheme) {
    const ov = store.overrides[scheme.id] || {};
    const econ = Object.assign({ dailyVolMln: 200, avgTicketK: 250, workDays: 22 }, scheme.econ, ov.econ || {});
    const feeItems = Array.isArray(ov.feeItems)
      ? ov.feeItems
      : (Array.isArray(scheme.customFeeItems) ? JSON.parse(JSON.stringify(scheme.customFeeItems)) : buildDefaultFees(scheme));
    const defTl = scheme.customTimeline || DEFAULT_TIMELINES[scheme.id] || { summary: '6–10 нед.', contractW: 3, techW: 3, pilotW: 2, targetDate: '', blocker: '' };
    const timeline = Object.assign({}, defTl, ov.timeline || {});
    const isHypothesis = ov.isHypothesis !== undefined ? Boolean(ov.isHypothesis) : Boolean(scheme.unconfirmedLinks);
    return {
      title: ov.title !== undefined && ov.title !== '' ? ov.title : scheme.title,
      shortTitle: ov.shortTitle !== undefined && ov.shortTitle !== '' ? ov.shortTitle : scheme.shortTitle,
      summary: ov.summary !== undefined && ov.summary !== '' ? ov.summary : scheme.summary,
      jurisdictions: Array.isArray(ov.jurisdictions) && ov.jurisdictions.length ? ov.jurisdictions : scheme.jurisdictions,
      legalBasis: ov.legalBasis !== undefined && ov.legalBasis !== '' ? ov.legalBasis : (scheme.legal && scheme.legal[0] ? scheme.legal[0] : 'Перевод собственных средств (Transfer to Self) / банковский договор'),
      isHypothesis,
      nodeOverrides: ov.nodeOverrides || {},
      autoQReplies: ov.autoQReplies || {},
      schemeQuestions: Array.isArray(ov.schemeQuestions) ? ov.schemeQuestions : null,
      readiness: ov.readiness || scheme.readiness,
      actualStatus: isHypothesis && !ov.actualStatus ? 'Гипотеза' : (ov.actualStatus || scheme.actualStatus),
      decision: ov.decision || scheme.decision,
      owner: ov.owner !== undefined ? ov.owner : scheme.owner,
      deadline: ov.deadline !== undefined ? ov.deadline : scheme.deadline,
      nextStep: ov.nextStep !== undefined ? ov.nextStep : scheme.nextStep,
      fav: Boolean(ov.fav),
      econ,
      feeItems,
      timeline
    };
  }
  function ensureEditableFees(scheme) {
    const ov = getOv(scheme.id);
    if (!Array.isArray(ov.feeItems)) {
      ov.feeItems = Array.isArray(scheme.customFeeItems) ? JSON.parse(JSON.stringify(scheme.customFeeItems)) : buildDefaultFees(scheme);
    }
    return ov.feeItems;
  }
  function ensureEditableTimeline(scheme) {
    const ov = getOv(scheme.id);
    if (!ov.timeline) ov.timeline = Object.assign({}, scheme.customTimeline || DEFAULT_TIMELINES[scheme.id] || { summary: '6–10 нед.', contractW: 3, techW: 3, pilotW: 2, targetDate: '', blocker: '' });
    return ov.timeline;
  }
  function isHidden(id) {
    const h = store.hidden[id];
    if (!h) return false;
    if (h.untilTs && Date.now() > h.untilTs) { delete store.hidden[id]; saveStore(); return false; }
    return true;
  }
  function getVisibleSchemes() { return getAllSchemes().filter(s => store.showHidden || !isHidden(s.id)); }
  function getHiddenCount() { cleanExpiredHides(); return Object.keys(store.hidden || {}).length; }
  function getSchemeComments(id) {
    const userList = store.comments[id] || [];
    const s = getScheme(id);
    const aiNote = {
      id: `ai_${id}`, author: 'ИИ-советник', isAi: true, type: 'Экспертная оценка',
      target: 'Вся схема', text: `${s.ai.verdict} Первое действие: ${s.ai.checkFirst}`,
      owner: '', due: '', priority: 'Средний', status: 'Справочно', hidden: false, createdAt: '29.12.2026'
    };
    return [aiNote, ...userList];
  }
  function getOpenUserCommentCount(id) {
    return (store.comments[id] || []).filter(c => !c.hidden && !['Выполнен', 'Отклонён'].includes(c.status)).length;
  }

  // ---------- Dynamic Flexible Economics Calculator ----------
  function calcEcon(econ, feeItems) {
    const volDay = Math.max(1, econ.dailyVolMln) * 1e6;
    const workDays = econ.workDays || 22;
    const volMon = volDay * workDays;
    const volYear = volMon * 12;
    const txDay = Math.max(1, Math.round(volDay / (Math.max(1, econ.avgTicketK) * 1000)));
    const txMon = txDay * workDays;
    const txYear = txMon * 12;

    let costDay = 0, partnerDirectDay = 0, marginDay = 0;
    (feeItems || []).forEach(f => {
      if (!f.enabled) return;
      const val = Math.max(0, Number(f.value) || 0);
      let rubDay = 0;
      if (f.type === 'pct') rubDay = volDay * (val / 100);
      else if (f.type === 'fix_op') rubDay = txDay * val;
      else if (f.type === 'fix_mo') rubDay = val / workDays;

      if (f.role === 'margin') marginDay += rubDay;
      else {
        costDay += rubDay;
        if (f.type === 'pct' && f.status !== 'Внутр.') partnerDirectDay += rubDay;
      }
    });
    if (partnerDirectDay === 0 && costDay > 0) partnerDirectDay = costDay;

    const clientFeeDay = costDay + marginDay;
    const clientNetDay = Math.max(0, volDay - clientFeeDay);
    const effectiveCostPct = volDay > 0 ? (costDay / volDay) * 100 : 0;
    const partnerPct = volDay > 0 ? (partnerDirectDay / volDay) * 100 : 0;
    const clientRatePct = volDay > 0 ? (clientFeeDay / volDay) * 100 : 0;
    const marginPct = volDay > 0 ? (marginDay / volDay) * 100 : 0;

    return {
      volDay, volMon, volYear, txDay, txMon, txYear,
      partnerPct, effectiveCostPct, clientRatePct, marginPct,
      partnerDay: partnerDirectDay, partnerMon: partnerDirectDay * workDays, partnerYear: partnerDirectDay * workDays * 12,
      totalCostDay: costDay, totalCostMon: costDay * workDays, totalCostYear: costDay * workDays * 12,
      clientFeeDay, clientFeeMon: clientFeeDay * workDays, clientFeeYear: clientFeeDay * workDays * 12,
      clientNetDay, clientNetMon: clientNetDay * workDays, clientNetYear: clientNetDay * workDays * 12,
      opProfitDay: marginDay, opProfitMon: marginDay * workDays, opProfitYear: marginDay * workDays * 12
    };
  }

  // ---------- Live Reactive AI Signals ----------
  function buildLiveAiSignals(scheme, eff, calc) {
    const signals = [];
    const targetPct = 0.30;
    const diff = calc.effectiveCostPct - targetPct;
    if (calc.effectiveCostPct <= targetPct + 0.02) {
      signals.push({
        tone: 'good',
        title: `Себестоимость в целевом коридоре (${fmt(calc.effectiveCostPct, 2)}% ≤ 0,30%)`,
        text: `При обороте ${fmt(eff.econ.dailyVolMln)} млн ₽/день полная себестоимость маршрута составляет ${fmtRub(calc.totalCostDay)}/день (${fmtRub(calc.totalCostMon)}/мес).`
      });
    } else {
      const extraDay = calc.volDay * (diff / 100);
      signals.push({
        tone: 'warn',
        title: `Превышение целевой ставки 0,30% на +${fmt(diff, 2)} п.п.`,
        text: `Текущая себестоимость ${fmt(calc.effectiveCostPct, 2)}% даёт переплату ${fmtRub(extraDay)}/день (${fmtRub(extraDay * eff.econ.workDays)}/мес) относительно цели 0,30%.`
      });
    }
    if (scheme.id === 's11' || scheme.id === 's12') {
      signals.push({
        tone: 'danger',
        title: 'Комплаенс-предупреждение: изоляция от ОсОО «АльфаБрокер»',
        text: 'Прямое смешивание платёжных потоков Абхазии/Южной Осетии с лицензированным брокером КР создаёт критический риск вторичных санкций и вопросов НБКР. Рассматривать только как изолированный фиатный контур МОСТ.'
      });
    }
    if (ui.mostMode === 'with') {
      signals.push({
        tone: 'warn',
        title: 'Включён режим «Мост» — проверьте добавленную ценность',
        text: `В этой схеме МОСТ даёт: ${scheme.roleMostWith}. Убедитесь, что дополнительная комиссия и срок регистрации МОСТА окупаются.`
      });
    }
    const totalWeeks = (Number(eff.timeline.contractW) || 0) + (Number(eff.timeline.techW) || 0) + (Number(eff.timeline.pilotW) || 0);
    if (totalWeeks >= 16) {
      signals.push({
        tone: 'warn',
        title: `Длинный горизонт запуска (${eff.timeline.summary})`,
        text: 'Схема относится к среднесрочному/длинному треку — её лучше вести параллельно с быстрым маршрутом (S01 или S02).'
      });
    }
    return signals;
  }

  // ---------- SVG Auto-Ellipsis ----------
  function fitSvgText(el, maxWidth) {
    if (!el || typeof el.getComputedTextLength !== 'function') return;
    const full = el.dataset.fullText !== undefined ? el.dataset.fullText : el.textContent;
    el.dataset.fullText = full;
    el.textContent = full;
    if (el.getComputedTextLength() <= maxWidth) return;
    let lo = 0, hi = full.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      el.textContent = full.slice(0, mid).trimEnd() + '…';
      if (el.getComputedTextLength() <= maxWidth) lo = mid;
      else hi = mid - 1;
    }
    el.textContent = lo > 0 ? full.slice(0, lo).trimEnd() + '…' : '…';
    const titleEl = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    titleEl.textContent = full;
    el.appendChild(titleEl);
  }
  function fitAllSvgTexts(svgEl) {
    if (!svgEl) return;
    svgEl.querySelectorAll('text[data-max-w]').forEach(el => fitSvgText(el, Number(el.dataset.maxW)));
  }

  // ---------- Build 5 Uniform Participant Nodes (Type + Jurisdiction / Title / Function + Method / Legal Basis) ----------
  function inferJurisdiction(text, fallback) {
    const t = String(text || '').toLowerCase();
    if (t.includes('кыргыз') || t.includes('крг') || t.includes('нбкр') || t.includes(' кр')) return 'Кыргызстан';
    if (t.includes('абхаз')) return 'Абхазия';
    if (t.includes('осет')) return 'Южная Осетия';
    if (t.includes('рф') || t.includes('росси') || t.includes('цб рф')) return 'РФ';
    return fallback || 'РФ';
  }
  function inferPartnerType(variant) {
    const txt = (variant.partnerBadge + ' ' + variant.partnerName).toLowerCase();
    if (txt.includes('paygine') || txt.includes('тех') || txt.includes('baas')) return 'Техпартнёр';
    if (txt.includes('sendy') || txt.includes('платёжн') || txt.includes('пс ')) return 'Платёжная система';
    if (txt.includes('рнко')) return 'РНКО';
    if (txt.includes('бпа') || txt.includes('агент')) return 'Агент';
    return 'Банк-партнёр';
  }
  function applyNodeOv(base, ovMap) {
    const nov = (ovMap && ovMap[base.id]) || {};
    const type = nov.type !== undefined && nov.type !== '' ? nov.type : base.type;
    const jurisdiction = nov.jurisdiction !== undefined && nov.jurisdiction !== '' ? nov.jurisdiction : base.jurisdiction;
    const title = nov.title !== undefined && nov.title !== '' ? nov.title : base.title;
    const routeFunction = nov.routeFunction !== undefined && nov.routeFunction !== '' ? nov.routeFunction : base.routeFunction;
    const method = nov.method !== undefined && nov.method !== '' ? nov.method : base.method;
    const legalBasis = nov.legalBasis !== undefined && nov.legalBasis !== '' ? nov.legalBasis : base.legalBasis;
    const fee = nov.fee !== undefined && nov.fee !== '' ? nov.fee : base.meta.fee;
    const openQuestions = nov.openQuestions !== undefined && nov.openQuestions !== '' ? nov.openQuestions : base.meta.openQuestions;
    return Object.assign({}, base, {
      type, jurisdiction, title, routeFunction, method, legalBasis,
      meta: Object.assign({}, base.meta, {
        title,
        jurisdiction,
        legalStatus: type,
        role: routeFunction,
        method,
        legalBasis,
        fee,
        openQuestions
      })
    });
  }

  // ---------- Build Participant Nodes (AlfaBroker ALWAYS in KR zone; Money -> Client KR Account -> Transit -> AlfaBroker; Optional ООО «Мост» in RF) ----------
  function buildNodes(scheme, variant, eff, calc) {
    const isWithMost = ui.mostMode === 'with';
    const isOut = ui.direction === 'out';
    const targetJur = eff.jurisdictions[eff.jurisdictions.length - 1] || 'Кыргызстан';
    const pMeta = variant.partnerMeta || {};
    const tMeta = (scheme.targetBank && scheme.targetBank.meta) || {};
    const dMeta = (scheme.destAccount && scheme.destAccount.meta) || {};
    const mp = getMostPreset(ui.mostPreset);
    const bankShort = cleanText(scheme.targetBank.name);

    const raw = {
      client_rf: {
        id: 'client_rf', icon: 'user',
        type: 'Физлицо',
        jurisdiction: 'РФ',
        title: isOut ? 'Получатель вывода (RUB)' : 'Отправитель (RUB)',
        routeFunction: isOut ? 'Получение собственных средств на счёт в РФ' : 'Отправка собственных RUB в банк-партнёр РФ',
        method: isOut ? 'Зачисление на счёт / карту РФ' : cleanText(variant.railInSub || 'СБП / Межбанк / Карта'),
        legalBasis: 'Перевод собственных средств (Transfer to Self)',
        meta: {
          title: isOut ? 'Получатель вывода (RUB)' : 'Отправитель (RUB)',
          jurisdiction: 'РФ',
          role: isOut ? 'Получатель обратного вывода собственных средств в РФ' : 'Инициатор перевода собственных рублёвых средств',
          legalStatus: 'Физлицо · резидент РФ',
          moneyIn: isOut ? 'RUB из банка КР (возврат/вывод)' : '— (исходный источник)',
          moneyOut: isOut ? '—' : 'RUB с личного счёта/карты в банке РФ',
          legalBasis: 'Перевод собственных средств (Transfer to Self)',
          fee: `Итоговая клиентская ставка: ${fmt(calc.clientRatePct, 2)}% (расчёт)`,
          openQuestions: isOut ? 'Подтверждающие документы для банка-получателя РФ по 115-ФЗ' : 'Соблюдение лимитов ЦБ РФ и совпадение ФИО',
          agreements: 'Клиентская оферта'
        }
      },
      most_node: {
        id: 'most_node', icon: 'bridge',
        type: mp.type,
        jurisdiction: mp.jurisdiction,
        title: mp.title,
        routeFunction: mp.routeFunction,
        method: mp.method,
        legalBasis: mp.legalBasis,
        meta: {
          title: mp.title,
          jurisdiction: mp.jurisdiction,
          role: `${mp.routeFunction}. ${scheme.roleMostWith}`,
          legalStatus: `${mp.type} (${mp.jurisdiction})`,
          moneyIn: 'Оптимально: 0 ₽ на себя (только IT/UI, KYC и ордера)',
          moneyOut: 'Платёжные инструкции / API-ордера',
          legalBasis: mp.legalBasis,
          fee: `Наша маржа: ${fmt(calc.marginPct, 2)}% (${fmtRub(calc.opProfitDay)}/д)`,
          openQuestions: 'Окупает ли добавление ООО «Мост» его юридический и комиссионный оверхед?',
          agreements: scheme.statusNote
        }
      },
      partner: {
        id: 'partner', icon: 'landmark',
        type: inferPartnerType(variant),
        jurisdiction: inferJurisdiction(pMeta.jurisdiction || variant.partnerLegal || variant.partnerBadge, 'РФ'),
        title: cleanText(variant.partnerName),
        routeFunction: cleanText((variant.partnerBullets && variant.partnerBullets[0]) || pMeta.role || 'Приём RUB в РФ и прямой перевод на счёт клиента'),
        method: cleanText((variant.railInSub || '') + (variant.railCrossSub ? ' → ' + variant.railCrossSub : '')),
        legalBasis: cleanText(pMeta.legalBasis || 'Договор расчётного партнёрства · 115-ФЗ'),
        meta: Object.assign({ title: cleanText(variant.partnerName) }, pMeta)
      },
      client_kr: {
        id: 'client_kr', icon: 'card',
        type: 'Личный счёт в банке',
        jurisdiction: inferJurisdiction(tMeta.jurisdiction || bankShort, targetJur),
        title: `Счёт клиента · ${bankShort}`,
        routeFunction: isOut
          ? 'Приём средств от ОсОО «АльфаБрокер» и вывод RUB в РФ'
          : 'Деньги поступают сразу на счёт клиента (RUB → RUB, без FX)',
        method: cleanText(variant.railCrossSub || 'Прямой корсчёт ЛОРО/НОСТРО · транзит в Брокер (согласовано с ESB)'),
        legalBasis: cleanText(dMeta.legalBasis || 'Личный счёт физлица (Transfer to Self) + транзит (согласовано с ESB)'),
        meta: {
          title: `Счёт клиента · ${bankShort}`,
          jurisdiction: inferJurisdiction(tMeta.jurisdiction || bankShort, targetJur),
          role: 'Личный рублёвый счёт того же клиента в банке КР: деньги от партнёра РФ зачисляются напрямую на счёт клиента и транзитом уходят в ОсОО «АльфаБрокер» (согласовано с ESB).',
          legalStatus: 'Личный счёт физлица в коммерческом банке КР (НБКР)',
          moneyIn: isOut ? 'RUB с брокерского счёта ОсОО «АльфаБрокер»' : `Прямое зачисление RUB от ${cleanText(variant.partnerName)} без конвертации`,
          moneyOut: isOut ? `Обратный перевод RUB в ${cleanText(variant.partnerName)}` : 'Транзит RUB на брокерский счёт в ОсОО «АльфаБрокер» (согласовано с ESB)',
          legalBasis: 'Договор банковского счёта физлица (Transfer to Self) + поручение на транзит (ESB)',
          fee: tMeta.fee || 'В рамках банковского тарифа / 0% на транзит',
          openQuestions: tMeta.openQuestions || 'Тиражирование согласованной с ESB транзитной модели на Айыл / Элдик / ФКБ',
          agreements: 'Транзитная схема через личный счёт клиента согласована с ESB'
        }
      },
      alfabroker: {
        id: 'alfabroker', icon: 'building',
        type: 'Брокер',
        jurisdiction: 'Кыргызстан',
        title: 'ОсОО «АльфаБрокер»',
        routeFunction: isOut
          ? 'Списание по поручению клиента на личный счёт в банке КР'
          : 'KYC клиента + передача данных банкам; транзит RUB (согласовано с ESB)',
        method: isWithMost ? 'KYC клиента → API в банки РФ/КР (UI через ООО «Мост»)' : 'KYC клиента → передача данных банкам РФ и КР по API',
        legalBasis: 'Брокерский договор (лицензия КР) + согласие ESB на транзит',
        meta: {
          title: 'ОсОО «АльфаБрокер»',
          jurisdiction: 'Кыргызстан',
          role: isWithMost ? 'Конечное зачисление на брокерский счёт в КР (транзитом через личный счёт клиента)' : scheme.roleMostWithout,
          legalStatus: 'Лицензированный брокер в Кыргызской Республике',
          moneyIn: isOut ? '—' : 'Транзитное зачисление RUB с личного счёта клиента в банке КР (согласовано с ESB)',
          moneyOut: isOut ? 'Вывод RUB на личный счёт клиента в банке КР' : 'Операции клиента на брокерском счёте',
          legalBasis: 'Брокерский договор (КР)',
          fee: `Наша маржа: ${fmt(calc.marginPct, 2)}% (${fmtRub(calc.opProfitDay)}/д)`,
          openQuestions: 'Автоматизация сверки транзитных зачислений по API со всеми банками КР',
          agreements: `ESB: транзитный ход средств со счёта клиента в АльфаБрокер согласован. ${scheme.statusNote}`
        }
      }
    };

    const novMap = eff.nodeOverrides || {};
    return {
      client_rf: applyNodeOv(raw.client_rf, novMap),
      most_node: applyNodeOv(raw.most_node, novMap),
      partner: applyNodeOv(raw.partner, novMap),
      client_kr: applyNodeOv(raw.client_kr, novMap),
      alfabroker: applyNodeOv(raw.alfabroker, novMap)
    };
  }

  // ---------- Dynamic Auto-Answers Generator (recalculates live after ANY scheme/node edit) ----------
  function buildSchemeAutoAnswers(scheme, variant, eff, nodes, calc) {
    const isWithMost = ui.mostMode === 'with';
    const isOut = ui.direction === 'out';
    const nList = isWithMost
      ? [nodes.client_rf, nodes.most_node, nodes.partner, nodes.client_kr, nodes.alfabroker]
      : [nodes.client_rf, nodes.partner, nodes.client_kr, nodes.alfabroker];
    const targetGap = calc.effectiveCostPct - 0.30;
    const rateVerdict = calc.effectiveCostPct <= 0.30
      ? `Укладывается в целевой ориентир 0,30% (текущая себестоимость ${fmt(calc.effectiveCostPct, 2)}%).`
      : `Выше цели 0,30% на ${fmt(targetGap, 2)} п.п. — требуется оптимизация комиссии партнёров или объёмная скидка.`;

    return [
      {
        id: 'aq_who',
        q: 'Кто участвует в маршруте (тип, юрисдикция и роль каждого)?',
        auto: nList.map(n => `${n.title} (${n.type}, ${n.jurisdiction}) — ${n.routeFunction}`).join('; ') + '.'
      },
      {
        id: 'aq_legal',
        q: 'Какое правовое основание у перевода и транзита в ОсОО «АльфаБрокер»?',
        auto: `Деньги от «${nodes.partner.title}» зачисляются сразу на «${nodes.client_kr.title}» (Transfer to Self) и далее транзитом идут в «${nodes.alfabroker.title}» (Кыргызстан) — транзитная схема уже согласована с ESB. Базовое основание: ${eff.legalBasis}.`
      },
      {
        id: 'aq_most',
        q: 'Работаем напрямую (Брокер) или с участием ООО «Мост»?',
        auto: isWithMost
          ? `Режим «Мост»: в контуре участвует «${nodes.most_node.title}» (${nodes.most_node.type}, ${nodes.most_node.jurisdiction}). Функция: ${nodes.most_node.routeFunction}. Основание: ${nodes.most_node.legalBasis}.`
          : `Режим «Брокер»: работа без ООО «Мост» — минимум посредников, «${nodes.alfabroker.title}» (Кыргызстан) принимает средства транзитом со счёта клиента в банке КР.`
      },
      {
        id: 'aq_econ',
        q: 'Какова экономика маршрута и достижима ли ставка 0,30%?',
        auto: `При обороте ${fmt(eff.econ.dailyVolMln)} млн ₽/д (${eff.econ.workDays} дн./мес) себестоимость составляет ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(calc.totalCostDay)}/д · ${fmtRub(calc.totalCostMon)}/мес). ${rateVerdict}`
      },
      {
        id: 'aq_status',
        q: 'Подтверждён ли маршрут или это рабочая гипотеза?',
        auto: eff.isHypothesis
          ? `Схема переведена в статус ГИПОТЕЗЫ (факт: ${eff.actualStatus}, решение: ${eff.decision}). Перед запуском необходимо подтвердить договорной и технический контур с «${nodes.partner.title}».`
          : `Рабочий статус: «${eff.actualStatus}» (решение: ${eff.decision}, готовность: ${eff.readiness}). Срок запуска: ${eff.timeline.summary}.`
      },
      {
        id: 'aq_kyc',
        q: 'Как организованы KYC, комплаенс 115-ФЗ и технический обмен (API)?',
        auto: `Клиент проходит KYC у Брокера («${nodes.alfabroker.title}»${isWithMost ? ', через интерфейс ' + nodes.most_node.title : ''}), после чего Брокер передаёт верифицированный KYC-пакет и данные банкам — в «${nodes.partner.title}» (контроль 115-ФЗ в РФ) и в «${nodes.client_kr.title}» (КР) по API/реестрам.`
      },
      {
        id: 'aq_timeline',
        q: 'Какие сроки реализации и что является главным блокером?',
        auto: `Ориентир запуска: ${eff.timeline.summary}. Главный фактор срока: ${eff.timeline.blocker || 'согласование договора и тестовая интеграция'}.`
      },
      {
        id: 'aq_reverse',
        q: 'Поддерживается ли обратный вывод и как обрабатываются возвраты?',
        auto: `Текущий режим просмотра: ${isOut ? 'Обратный вывод (в РФ)' : 'Ввод средств (из РФ)'}. При обратном выводе средства идут из «${nodes.alfabroker.title}» через «${nodes.client_kr.title}» обратно на счёт «${nodes.client_rf.title}» с пакетом документов по 115-ФЗ.`
      }
    ];
  }

  // ---------- Simulation Steps ----------
  function buildSimSteps(scheme, variant, calc) {
    const isOut = ui.direction === 'out';
    const isWithMost = ui.mostMode === 'with';
    const actorName = isWithMost ? getMostPreset(ui.mostPreset).title : 'ОсОО «АльфаБрокер»';
    const actorNode = isWithMost ? 'most_node' : 'alfabroker';
    const feeRub = ui.simAmount * (calc.effectiveCostPct / 100);
    const netRub = Math.max(0, ui.simAmount - feeRub);

    if (ui.simScenario === 'refund') {
      return [
        { label: '1. Ордер', title: `Шаг 1. Создание заявки (${actorName})`, desc: `Клиент инициирует перевод ${fmt(ui.simAmount)} ₽. Сформирован KYC-пакет и API-ордер.`, nodes: ['client_rf', actorNode], paths: [isWithMost ? 'path-api-1' : 'path-api-direct', isWithMost ? 'path-api-2' : 'path-api-4'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Приём', title: `Шаг 2. Приём средств в ${variant.partnerName}`, desc: `Средства ${fmt(ui.simAmount)} ₽ поступили на приёмный контур (${variant.railInSub}).`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
        { label: '3. Перевод', title: `Шаг 3. Отправка сразу на счёт клиента в КР`, desc: `Партнёр направляет перевод по каналу «${variant.railCrossSub}».`, nodes: ['partner', 'client_kr'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '4. Ошибка', isErr: true, title: 'Шаг 4. Отказ зачисления (несовпадение ФИО / реквизитов)', desc: `Банк КР отклоняет зачисление на личный счёт клиента из-за несовпадения реквизитов.`, nodes: ['client_kr'], paths: ['path-unconf-1'], feeShown: feeRub, balance: netRub },
        { label: '5. Возврат', isErr: true, title: 'Шаг 5. Автоматический возврат средств (T+1 / T+3)', desc: `Средства возвращаются по корсчёту в ${variant.partnerName} с фиксацией причины возврата.`, nodes: ['client_kr', 'partner'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '6. Вернулись', title: 'Шаг 6. Возврат клиенту в РФ + Webhook', desc: `Клиент получает возврат на исходный счёт РФ; статус RETURNED передаётся в ${actorName}.`, nodes: ['partner', 'client_rf', actorNode], paths: ['path-money-1', 'path-api-4'], feeShown: 0, balance: ui.simAmount }
      ];
    }
    if (ui.simScenario === 'hold') {
      return [
        { label: '1. Ордер', title: `Шаг 1. Создание заявки (${actorName})`, desc: `Клиент отправляет поручение на ${fmt(ui.simAmount)} ₽ с базовыми данными KYC.`, nodes: ['client_rf', actorNode], paths: [isWithMost ? 'path-api-1' : 'path-api-direct'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Приём', title: `Шаг 2. Поступление RUB в ${variant.partnerName}`, desc: `Деньги (${fmt(ui.simAmount)} ₽) зачислены на приёмный контур партнёра.`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
        { label: '3. HOLD', isErr: true, title: 'Шаг 3. Приостановка по 115-ФЗ / AML-триггеру', desc: `Сработало правило финмониторинга (дневной лимит или нетипичная сумма). Платёж переведён в статус HOLD.`, nodes: ['partner'], paths: ['path-api-4'], feeShown: 0, balance: ui.simAmount },
        { label: '4. Запрос', isErr: true, title: `Шаг 4. Запрос документов через API`, desc: `Партнёр отправляет webhook HOLD_DOC_REQUIRED: запрос подтверждения источника средств.`, nodes: ['partner', actorNode, 'client_rf'], paths: ['path-api-4'], feeShown: 0, balance: ui.simAmount },
        { label: '5. Решение', title: 'Шаг 5. Комплаенс-разбор (SLA 2–24 ч)', desc: `Офицер финмониторинга проверяет документы: разблокировка в КР или отказ с возвратом.`, nodes: ['partner'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '6. Итог', title: 'Шаг 6. Закрытие инцидента и запись в журнал', desc: `Платёж завершён или безопасно возвращён с записью в аудит-лог.`, nodes: ['partner', actorNode], paths: ['path-api-4'], feeShown: feeRub, balance: netRub }
      ];
    }
    if (isOut) {
      return [
        { label: '1. Заявка', title: `Шаг 1. Поручение на обратный вывод (${actorName})`, desc: `Клиент инициирует вывод ${fmt(ui.simAmount)} ₽ из ОсОО «АльфаБрокер» транзитом через свой счёт в КР на счёт в РФ.`, nodes: ['alfabroker', 'client_kr'], paths: ['path-money-3'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Транзит', title: `Шаг 2. Перевод из ОсОО «АльфаБрокер» на личный счёт в КР`, desc: `Средства (${fmt(ui.simAmount)} ₽) зачисляются на личный счёт клиента в ${scheme.targetBank.name}.`, nodes: ['alfabroker', 'client_kr'], paths: ['path-money-3'], feeShown: 0, balance: ui.simAmount },
        { label: '3. Обратный мост', title: `Шаг 3. Перевод RUB из банка КР → ${variant.partnerName}`, desc: `Перевод RUB по корсчёту в обратном направлении с пакетом документов для 115-ФЗ РФ.`, nodes: ['client_kr', 'partner'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '4. 115-ФЗ РФ', title: 'Шаг 4. Входящий контроль 115-ФЗ в РФ', desc: `${variant.partnerName} проверяет ФИО и удерживает себестоимость ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(feeRub)}).`, nodes: ['partner'], paths: ['path-fee-1'], feeShown: feeRub, balance: netRub },
        { label: '5. Выплата', title: 'Шаг 5. Зачисление на счёт клиента в банке РФ', desc: `Чистая сумма ${fmt(netRub)} ₽ зачисляется на личный рублёвый счёт клиента в РФ.`, nodes: ['partner', 'client_rf'], paths: ['path-money-1'], feeShown: feeRub, balance: netRub },
        { label: '6. Сверка', title: `Шаг 6. Подтверждение и сверка реестра (API)`, desc: `Финальный статус CREDITED_RF передаётся в ОсОО «АльфаБрокер».`, nodes: ['client_rf', 'alfabroker'], paths: ['path-api-4'], feeShown: feeRub, balance: netRub }
      ];
    }
    return [
      { label: '1. KYC', title: `Шаг 1. Клиент проходит KYC у Брокера → передача банкам`, desc: `Клиент проходит KYC в ОсОО «АльфаБрокер»${isWithMost ? ' (интерфейс ' + actorName + ')' : ''}, после чего Брокер передаёт KYC-пакет и данные в ${variant.partnerName} (РФ) и ${scheme.targetBank.name} (КР).`, nodes: ['client_rf', 'alfabroker', 'partner', 'client_kr'], paths: [isWithMost ? 'path-api-1' : 'path-api-direct', 'path-api-4', 'path-api-kr'], feeShown: 0, balance: ui.simAmount },
      { label: '2. Приём', title: `Шаг 2. Приём рублей в РФ (${variant.railInSub})`, desc: `Клиент отправляет ${fmt(ui.simAmount)} ₽. Средства поступают в ${variant.partnerName}.`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
      { label: '3. Комиссия', title: 'Шаг 3. Комплаенс 115-ФЗ и расчёт комиссий', desc: `${variant.partnerName} проводит контроль 115-ФЗ и удерживает себестоимость ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(feeRub)}).`, nodes: ['partner'], paths: ['path-fee-1'], feeShown: feeRub, balance: netRub },
      { label: '4. В КР', title: `Шаг 4. Зачисление СРАЗУ на личный счёт клиента в КР`, desc: `Средства (${fmt(netRub)} ₽) зачисляются напрямую на личный рублёвый счёт клиента в ${scheme.targetBank.name} (RUB → RUB без FX).`, nodes: ['partner', 'client_kr'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
      { label: '5. Транзит', title: 'Шаг 5. Транзит со счёта клиента в ОсОО «АльфаБрокер»', desc: `Согласовано с ESB: ${fmt(netRub)} ₽ транзитом зачисляются с личного счёта клиента на брокерский счёт в ОсОО «АльфаБрокер» (Кыргызстан).`, nodes: ['client_kr', 'alfabroker'], paths: ['path-money-3'], feeShown: feeRub, balance: netRub },
      { label: '6. Сверка', title: 'Шаг 6. Подтверждение статуса и сверка реестра (API)', desc: `Зачислено ${fmt(netRub)} ₽ на брокерский счёт клиента. Реестр и статус синхронизированы по API.`, nodes: ['alfabroker', 'partner'], paths: ['path-api-4'], feeShown: feeRub, balance: netRub }
    ];
  }

  // ---------- Helper: Clone Scheme into a New Custom Scheme with Edits (Current Scheme Untouched) ----------
  function createNewSchemeFromEdits(baseScheme, eff, editsObj, nodeEditPatch) {
    const all = getAllSchemes();
    const nextNum = all.length + 1;
    const id = 'custom_' + Date.now();
    const code = 'S' + String(nextNum).padStart(2, '0');
    const copy = JSON.parse(JSON.stringify(baseScheme));
    copy.id = id;
    copy.code = code;
    copy.group = 'custom';
    copy.isCustom = true;

    const newTitle = (editsObj && editsObj.title) ? editsObj.title : (eff.title + ' (копия)');
    const newShort = (editsObj && editsObj.shortTitle) ? editsObj.shortTitle : (newTitle.length > 34 ? newTitle.slice(0, 32) + '…' : newTitle);
    copy.title = newTitle;
    copy.shortTitle = newShort;
    copy.summary = (editsObj && editsObj.summary !== undefined) ? editsObj.summary : eff.summary;
    copy.jurisdictions = (editsObj && Array.isArray(editsObj.jurisdictions) && editsObj.jurisdictions.length) ? editsObj.jurisdictions : eff.jurisdictions.slice();
    copy.actualStatus = (editsObj && editsObj.actualStatus) ? editsObj.actualStatus : eff.actualStatus;
    copy.decision = (editsObj && editsObj.decision) ? editsObj.decision : eff.decision;
    copy.unconfirmedLinks = (editsObj && editsObj.isHypothesis !== undefined) ? Boolean(editsObj.isHypothesis) : eff.isHypothesis;
    if (editsObj && editsObj.legalBasis) {
      copy.legal = [editsObj.legalBasis].concat((copy.legal || []).slice(1));
    }
    copy.customFeeItems = JSON.parse(JSON.stringify(eff.feeItems));
    copy.customTimeline = Object.assign({}, eff.timeline, editsObj && editsObj.timelineSummary ? { summary: editsObj.timelineSummary } : {});

    if (!store.customSchemes) store.customSchemes = [];
    store.customSchemes.push(copy);

    // Carry over node overrides + optional new node patch to the new scheme ONLY
    const mergedNodeOvs = JSON.parse(JSON.stringify(eff.nodeOverrides || {}));
    if (nodeEditPatch && nodeEditPatch.nodeId) {
      mergedNodeOvs[nodeEditPatch.nodeId] = Object.assign({}, mergedNodeOvs[nodeEditPatch.nodeId] || {}, nodeEditPatch.patch);
    }
    store.overrides[id] = {
      isHypothesis: copy.unconfirmedLinks,
      legalBasis: (editsObj && editsObj.legalBasis) || eff.legalBasis,
      nodeOverrides: mergedNodeOvs,
      econ: JSON.parse(JSON.stringify(eff.econ))
    };

    store.activeSchemeId = id;
    ui.variantIdx = 0;
    ui.schemeEditOpen = false;
    ui.nodeEditMode = false;
    ui.focusedNode = null;
    saveStore();
    return copy;
  }

  // ---------- Render Uniform Card Helper (SVG) ----------
  function renderUniformNodeCard(node, x, y, w, h, opts) {
    const o = opts || {};
    const focusedClass = ui.focusedNode === node.id ? 'focused' : '';
    const extraCls = [o.extraCls || '', focusedClass].filter(Boolean).join(' ');
    const accent = o.accent || 'var(--primary)';
    const typeJur = `${node.type} · ${node.jurisdiction}`.toUpperCase();
    const footH = 26;
    const footY = y + h - footH;
    const textW = w - 32;
    return `
      <g class="node-group ${extraCls}" data-node="${node.id}" ${o.nodeFilter || ''}>
        <rect class="node-rect" x="${x}" y="${y}" width="${w}" height="${h}" rx="16" />
        <!-- Row 1: (Icon) TYPE · JURISDICTION -->
        ${svgIco(node.icon, x + 14, y + 12, accent, 13)}
        <text x="${x + 33}" y="${y + 23}" fill="${accent}" font-size="10.5" font-weight="700" letter-spacing="0.04em" data-max-w="${w - 46}">${esc(typeJur)}</text>
        <!-- Row 2: Title / Entity Name -->
        <text class="svg-heading" x="${x + 16}" y="${y + 47}" fill="var(--heading)" font-size="14" font-weight="700" data-max-w="${textW}">${esc(node.title)}</text>
        <!-- Row 3: Function in Route & Method -->
        <text x="${x + 16}" y="${y + 66}" fill="var(--text-muted)" font-size="11.5" data-max-w="${textW}">${esc(node.routeFunction)}</text>
        <text x="${x + 16}" y="${y + 83}" fill="var(--text-soft)" font-size="11" data-max-w="${textW}">${esc(node.method)}</text>
        <!-- Row 4: Uniform Legal Basis Strip -->
        <line x1="${x + 12}" y1="${footY}" x2="${x + w - 12}" y2="${footY}" stroke="var(--border)" stroke-opacity="0.7" />
        <text x="${x + 16}" y="${footY + 17}" fill="var(--text-muted)" font-size="10.5" font-weight="600" data-max-w="${textW}">Основание: ${esc(node.legalBasis)}</text>
      </g>
    `;
  }

  // ---------- Render Compact Flow Pin (Tooltip trigger) OR Full Label ----------
  function renderFlowPin(cfg) {
    // cfg: { x, y, w, h, kind, shortLabel, title, sub, route, pillFilter, isFull, fullW, fullH, fullLine2, isWarn }
    const dataAttrs = `data-tip-kind="${esc(cfg.kind)}" data-tip-title="${esc(cfg.title)}" data-tip-sub="${esc(cfg.sub || '')}" data-tip-route="${esc(cfg.route || '')}"`;
    const cx = cfg.x, cy = cfg.y;

    if (!cfg.isFull) {
      const w = cfg.w || 52, h = cfg.h || 22;
      const rx0 = cx - w / 2, ry0 = cy - h / 2;
      if (cfg.kind === 'contract' || cfg.kind === 'warn') {
        const col = cfg.kind === 'warn' ? 'var(--rose)' : 'var(--violet)';
        const brd = cfg.kind === 'warn' ? 'var(--rose-border)' : 'var(--violet-border)';
        return `
          <g class="flow-pin" ${dataAttrs} ${cfg.pillFilter || ''}>
            <rect class="pin-bg" x="${rx0}" y="${ry0}" width="${w}" height="${h}" rx="4" fill="var(--node-bg)" stroke="${brd}" stroke-width="1.15" />
            <rect x="${rx0}" y="${ry0}" width="3.5" height="${h}" rx="1" fill="${col}" />
            <text x="${cx + 2}" y="${cy + 4}" text-anchor="middle" fill="${col}" font-size="10.2" font-weight="700">${esc(cfg.shortLabel)}</text>
          </g>
        `;
      }
      if (cfg.kind === 'api' || cfg.kind === 'kycapi') {
        const rightTxt = String(cfg.shortLabel || 'API').replace(/^KYC\s*[·→|]\s*/i, '').trim() || 'API';
        return `
          <g class="flow-pin" ${dataAttrs}>
            <rect class="pin-bg" x="${rx0}" y="${ry0}" width="${w}" height="${h}" rx="5" fill="var(--node-bg)" stroke="var(--api-color)" stroke-dasharray="${cfg.kind === 'kycapi' ? 'none' : '3.5 2'}" stroke-width="1.05" />
            ${cfg.kind === 'kycapi' ? `<rect x="${rx0 + 2.5}" y="${ry0 + 2.5}" width="28" height="${h - 5}" rx="3" fill="var(--api-color)" /><text x="${rx0 + 16.5}" y="${cy + 3.5}" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="700" style="font-family:var(--font-mono);">KYC</text><text x="${rx0 + 32 + (w - 34) / 2}" y="${cy + 3.5}" text-anchor="middle" fill="var(--api-color)" font-size="9.5" font-weight="700" style="font-family:var(--font-mono);">${esc(rightTxt)}</text>` : `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="var(--api-color)" font-size="9.8" font-weight="700" style="font-family:var(--font-mono);">${esc(cfg.shortLabel)}</text>`}
          </g>
        `;
      }
      // money pill (clean minimal chip in system palette)
      return `
        <g class="flow-pin" ${dataAttrs} ${cfg.pillFilter || ''}>
          <rect class="pin-bg" x="${rx0}" y="${ry0}" width="${w}" height="${h}" rx="11" fill="var(--node-bg)" stroke="var(--emerald-border)" stroke-width="1.15" />
          <text x="${cx}" y="${cy + 3.8}" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">${esc(cfg.shortLabel)}</text>
        </g>
      `;
    }

    // Expanded Full Label Mode (optional toggle in Layer Filter)
    const fw = cfg.fullW || 176, fh = cfg.fullH || (cfg.fullLine2 ? 40 : 26);
    const fx = cx - fw / 2, fy = cy - fh / 2;
    if (cfg.kind === 'contract' || cfg.kind === 'warn') {
      const col = cfg.kind === 'warn' ? 'var(--rose)' : 'var(--violet)';
      const brd = cfg.kind === 'warn' ? 'var(--rose-border)' : 'var(--violet-border)';
      return `
        <g class="flow-pin" ${dataAttrs} ${cfg.pillFilter || ''}>
          <rect class="pin-bg" x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="4" fill="var(--node-bg)" stroke="${brd}" stroke-width="1.2" />
          <rect x="${fx}" y="${fy}" width="4" height="${fh}" rx="1" fill="${col}" />
          <text x="${cx + 2}" y="${cy + 4}" text-anchor="middle" fill="${col}" font-size="10.8" font-weight="700" data-max-w="${fw - 18}">${esc(cfg.title)}</text>
        </g>
      `;
    }
    if (cfg.kind === 'api' || cfg.kind === 'kycapi') {
      return `
        <g class="flow-pin" ${dataAttrs}>
          <rect class="pin-bg" x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="6" fill="var(--node-bg)" stroke="var(--api-color)" stroke-dasharray="4 2.5" stroke-width="1.1" />
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--api-color)" font-size="10.5" font-weight="600" style="font-family:var(--font-mono);" data-max-w="${fw - 16}">${esc(cfg.title)}</text>
        </g>
      `;
    }
    return `
      <g class="flow-pin" ${dataAttrs} ${cfg.pillFilter || ''}>
        <rect class="pin-bg" x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="14" fill="var(--node-bg)" stroke="var(--emerald-border)" stroke-width="1.2" />
        ${cfg.fullLine2
          ? `<text x="${cx}" y="${fy + 16}" text-anchor="middle" fill="var(--emerald)" font-size="11.2" font-weight="700" data-max-w="${fw - 16}">${esc(cfg.title)}</text><text x="${cx}" y="${fy + 31}" text-anchor="middle" fill="var(--text-muted)" font-size="10.4" data-max-w="${fw - 16}">${esc(cfg.fullLine2)}</text>`
          : `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--emerald)" font-size="11.2" font-weight="700" data-max-w="${fw - 16}">${esc(cfg.title)}</text>`}
      </g>
    `;
  }

  // ---------- Render SVG Diagram (AlfaBroker in KR + Direct to Client KR Account + ESB Transit + Optional ООО «Мост» in RF + Color-Coded Jurisdictions) ----------
  function renderSvgHtml(scheme, variant, nodes, calc, idPrefix) {
    const p = idPrefix || 'sc';
    const eff = getEffective(scheme);
    const isOut = ui.direction === 'out';
    const isWithMost = ui.mostMode === 'with';
    const isNeo = store.style === 'neo';
    const sh = (SVG_SHADOWS[store.palette] || SVG_SHADOWS.ceramic)[store.theme] || SVG_SHADOWS.ceramic.light;
    const nodeFilter = isNeo ? `filter="url(#${p}_neoOut)"` : `filter="url(#${p}_softCard)"`;
    const pillFilter = isNeo ? `filter="url(#${p}_neoPill)"` : '';
    const crossText = isOut ? scheme.crossLabelOut : scheme.crossLabel;
    const m1End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const m2End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const m3End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const isHyp = eff.isHypothesis;
    const warnClass = isHyp ? 'warn-node' : '';
    const hasFocus = Boolean(ui.focusedNode) && p === 'sc';
    const isFull = Boolean(ui.showFlowLabels);
    const lnkCls = (arr) => {
      if (!hasFocus) return 'flow-link-group';
      return 'flow-link-group' + (arr.includes(ui.focusedNode) ? ' focused-link' : '');
    };
    const rArrow = isOut ? ' ← ' : ' → ';

    // Dynamic vertical position of Client RF: centered cleanly when Broker-only, top when ООО «Мост» is shown below
    const cY = isWithMost ? 54 : 112;
    const cH = isWithMost ? 122 : 128;
    const m1Path = isWithMost
      ? 'M 272 114 C 330 114, 354 152, 404 152'
      : 'M 272 174 C 330 174, 354 164, 404 164';
    const m1PinY = isWithMost ? 132 : 168;

    return `
      <svg id="${p === 'sc' ? 'schemeSvg' : p + 'Svg'}" class="flow-svg ${hasFocus ? 'has-focus' : ''}" viewBox="0 0 1240 492" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="${p}_neoOut" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="5" dy="5" stdDeviation="4.8" flood-color="${sh.dk}" flood-opacity="0.86" />
            <feDropShadow dx="-4" dy="-4" stdDeviation="4.2" flood-color="${sh.lt}" flood-opacity="0.90" />
          </filter>
          <filter id="${p}_neoPill" x="-15%" y="-20%" width="130%" height="140%">
            <feDropShadow dx="3" dy="3" stdDeviation="2.8" flood-color="${sh.dk}" flood-opacity="0.80" />
            <feDropShadow dx="-2.5" dy="-2.5" stdDeviation="2.4" flood-color="${sh.lt}" flood-opacity="0.88" />
          </filter>
          <filter id="${p}_softCard" x="-10%" y="-10%" width="120%" height="125%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="${sh.dk}" flood-opacity="0.32" />
          </filter>
          <marker id="${p}_arrowGreen" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)" /></marker>
          <marker id="${p}_arrowBlue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--api-color)" /></marker>
          <marker id="${p}_arrowAmber" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)" /></marker>
          <marker id="${p}_arrowViolet" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--violet)" /></marker>
          <marker id="${p}_arrowRose" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rose)" /></marker>
        </defs>

        <!-- Clickable background to clear node focus -->
        <rect class="svg-bg-clear" x="0" y="0" width="1240" height="492" fill="transparent" />

        <!-- Color-Coded Jurisdiction Contours (2x breathing room below headers) -->
        <!-- Left Contour: RF (Warm Amber Header & Accent) -->
        <rect class="svg-bg-clear" x="14" y="14" width="690" height="464" rx="18" fill="var(--zone-bg)" stroke="${isHyp ? 'var(--violet-border)' : 'var(--amber-border)'}" stroke-dasharray="5 5" />
        <rect x="30" y="27" width="4" height="14" rx="2" fill="var(--amber)" />
        <text x="41" y="38" fill="var(--amber)" font-size="11.5" font-weight="700" letter-spacing="0.04em" data-max-w="646">${esc(cleanText(scheme.leftZone))}</text>

        <!-- Right Contour: Kyrgyzstan / Target Jurisdiction (Primary/Nephrite Header & Accent) -->
        <rect class="svg-bg-clear" x="724" y="14" width="502" height="464" rx="18" fill="var(--zone-bg)" stroke="${isHyp ? 'var(--violet-border)' : 'var(--primary-border)'}" stroke-dasharray="5 5" />
        <rect x="740" y="27" width="4" height="14" rx="2" fill="var(--primary)" />
        <text x="751" y="38" fill="var(--primary)" font-size="11.5" font-weight="700" letter-spacing="0.04em" data-max-w="458">${esc(cleanText(scheme.rightZone))}</text>

        <!-- Diagram Content shifted +14px down (2x gap below headers) -->
        <g transform="translate(0, 14)">

        <!-- LAYER 1: DOCUMENTS / CONTRACTS -->
        <g data-flow-layer="contract" style="opacity:${ui.layers.contract ? '1' : '0.07'}">
          <g class="${lnkCls(['partner', 'client_kr'])}">
            <path id="path-unconf-1" class="flow-path ${isHyp ? 'unconfirmed' : 'contract'}" d="M 546 100 C 546 58, 690 42, 836 66" ${isHyp ? `marker-end="url(#${p}_arrowRose)"` : `marker-end="url(#${p}_arrowViolet)"`} />
            ${renderFlowPin({
              x: 682, y: 56, w: isHyp ? 74 : 58, h: 22,
              kind: isHyp ? 'warn' : 'contract',
              shortLabel: isHyp ? 'Гипотеза' : 'Договор',
              title: isHyp ? 'Гипотеза: договорной контур не подтверждён' : 'Договорной контур / корсчёт',
              sub: isHyp ? 'Требуется подтверждение прямых рельсов и условий с банками.' : eff.legalBasis,
              route: `${nodes.partner.title} ↔ ${nodes.client_kr.title}`,
              pillFilter, isFull, fullW: 214, fullH: 26
            })}
          </g>
        </g>

        <!-- LAYER 2: KYC & API (Client passes KYC at Broker -> Broker sends KYC & data to BOTH RF Bank & KR Bank) -->
        <g data-flow-layer="api" style="opacity:${ui.layers.api ? '1' : '0.07'}">
          ${isWithMost ? `
            <!-- Client RF -> ООО «Мост» (UI/tech interface) -> ОсОО «АльфаБрокер» (KYC) -->
            <g class="${lnkCls(['client_rf', 'most_node'])}">
              <path id="path-api-1" class="flow-path api" d="M 150 176 L 150 272" marker-end="url(#${p}_arrowBlue)" />
              ${renderFlowPin({
                x: 150, y: 224, w: 68, h: 22,
                kind: 'kycapi',
                shortLabel: 'KYC · UI',
                title: 'Заявка и документы KYC (через ООО «Мост»)',
                sub: 'Клиент загружает данные через интерфейс ООО «Мост» для прохождения KYC у Брокера.',
                route: `${nodes.client_rf.title} → ${nodes.most_node.title}`,
                isFull, fullW: 210, fullH: 26
              })}
            </g>

            <g class="${lnkCls(['most_node', 'alfabroker'])}">
              <path id="path-api-2" class="flow-path api" d="M 150 398 L 150 424 Q 150 440, 170 440 L 1002 440 Q 1020 440, 1020 422 L 1020 408" marker-end="url(#${p}_arrowBlue)" />
              ${renderFlowPin({
                x: 560, y: 440, w: 94, h: 22,
                kind: 'kycapi',
                shortLabel: 'KYC · Брокер',
                title: 'Прохождение KYC у Брокера',
                sub: 'ООО «Мост» передаёт анкету и документы клиента в ОсОО «АльфаБрокер» для прохождения KYC.',
                route: `${nodes.most_node.title} → ${nodes.alfabroker.title}`,
                isFull, fullW: 230, fullH: 24
              })}
            </g>
          ` : `
            <!-- Direct: Client RF passes KYC directly at ОсОО «АльфаБрокер» (KR) -->
            <g class="${lnkCls(['client_rf', 'alfabroker'])}">
              <path id="path-api-direct" class="flow-path api" d="M 150 240 L 150 422 Q 150 438, 170 438 L 1002 438 Q 1020 438, 1020 420 L 1020 408" marker-end="url(#${p}_arrowBlue)" />
              ${renderFlowPin({
                x: 470, y: 438, w: 94, h: 22,
                kind: 'kycapi',
                shortLabel: 'KYC · Брокер',
                title: 'Клиент проходит KYC у Брокера',
                sub: 'Идентификация клиента (паспорт РФ, ИНН, сверка ФИО) проводится на стороне ОсОО «АльфаБрокер».',
                route: `${nodes.client_rf.title} → ${nodes.alfabroker.title}`,
                isFull, fullW: 234, fullH: 26
              })}
            </g>
          `}

          <!-- Broker -> RF Bank-Partner (transmits KYC package & order) -->
          <g class="${lnkCls(['alfabroker', 'partner'])}">
            <path id="path-api-4" class="flow-path api" d="M 836 344 C 756 344, 756 224, 688 224" marker-end="url(#${p}_arrowBlue)" />
            ${renderFlowPin({
              x: 758, y: 286, w: 68, h: 20,
              kind: 'api',
              shortLabel: 'KYC → РФ',
              title: 'Брокер передаёт KYC и данные в банк РФ',
              sub: 'ОсОО «АльфаБрокер» направляет верифицированный KYC-пакет, реквизиты и API-ордер банку-партнёру в РФ (115-ФЗ).',
              route: `${nodes.alfabroker.title} → ${nodes.partner.title}`,
              isFull, fullW: 206, fullH: 24
            })}
          </g>

          <!-- Broker -> KR Bank (transmits KYC & client confirmation) -->
          <g class="${lnkCls(['alfabroker', 'client_kr'])}">
            <path id="path-api-kr" class="flow-path api" d="M 920 276 L 920 190" marker-end="url(#${p}_arrowBlue)" />
            ${renderFlowPin({
              x: 920, y: 232, w: 68, h: 20,
              kind: 'api',
              shortLabel: 'KYC → КР',
              title: 'Брокер передаёт KYC и данные в банк КР',
              sub: 'ОсОО «АльфаБрокер» передаёт данные KYC и подтверждение клиента банку-получателю в КР для транзита.',
              route: `${nodes.alfabroker.title} → ${nodes.client_kr.title}`,
              isFull, fullW: 196, fullH: 24
            })}
          </g>
        </g>

        <!-- LAYER 3: MONEY FLOW (Client RF -> RF Partner -> DIRECT to Client KR Account -> TRANSIT to AlfaBroker KR) -->
        <g data-flow-layer="money" style="opacity:${ui.layers.money ? '1' : '0.07'}">
          <g class="${lnkCls(['client_rf', 'partner'])}">
            <path id="path-money-1" class="flow-path money" d="${m1Path}" ${m1End} />
            ${renderFlowPin({
              x: 340, y: m1PinY, w: 54, h: 22,
              kind: 'money',
              shortLabel: isOut ? '← RUB' : 'RUB ₽',
              title: cleanText(isOut ? 'Выплата RUB в РФ' : variant.railInTitle),
              sub: cleanText(variant.railInSub),
              route: `${nodes.client_rf.title}${rArrow}${nodes.partner.title}`,
              pillFilter, isFull, fullW: 164, fullH: 40, fullLine2: cleanText(variant.railInSub)
            })}
          </g>

          <g class="${lnkCls(['partner', 'client_kr'])}">
            <path id="path-money-2" class="flow-path money" d="M 684 152 C 742 152, 774 120, 832 120" ${m2End} />
            ${renderFlowPin({
              x: 758, y: 136, w: 72, h: 22,
              kind: 'money',
              shortLabel: cleanText(crossText).replace(/\s*\([^)]*\)/, ''),
              title: cleanText(isOut ? 'Обратный перевод RUB в РФ' : 'Прямое зачисление на счёт клиента (КР)'),
              sub: `${cleanText(variant.railCrossSub)} · RUB → RUB без FX-потерь`,
              route: `${nodes.partner.title}${rArrow}${nodes.client_kr.title}`,
              pillFilter, isFull, fullW: 170, fullH: 40, fullLine2: cleanText(variant.railCrossSub)
            })}
          </g>

          <g class="${lnkCls(['client_kr', 'alfabroker'])}">
            <path id="path-money-3" class="flow-path money" d="M 1070 186 L 1070 272" ${m3End} />
            ${renderFlowPin({
              x: 1070, y: 232, w: 74, h: 22,
              kind: 'money',
              shortLabel: isOut ? '← Вывод' : 'Транзит',
              title: isOut ? 'Вывод из Брокера на личный счёт в КР' : 'Транзит RUB в ОсОО «АльфаБрокер»',
              sub: isOut ? 'Списание с брокерского счёта на личный счёт клиента в банке КР.' : 'Согласовано с ESB: деньги попадают на счёт клиента и транзитом зачисляются в Брокер (без FX).',
              route: `${nodes.client_kr.title}${rArrow}${nodes.alfabroker.title}`,
              pillFilter, isFull, fullW: 196, fullH: 26
            })}
          </g>
        </g>

        <!-- LAYER 4: FEES -->
        <g data-flow-layer="fee" style="opacity:${ui.layers.fee ? '1' : '0.07'}">
          <g class="${lnkCls(['partner'])}">
            <path id="path-fee-1" class="flow-path fee" d="M 546 248 L 546 298" marker-end="url(#${p}_arrowAmber)" />
            <g class="flow-pin" data-tip-kind="fee" data-tip-title="Себестоимость маршрута: ${fmt(calc.effectiveCostPct, 2)}%" data-tip-sub="${esc(fmtRub(calc.totalCostDay))}/день · ${esc(fmtRub(calc.totalCostMon))}/мес (${eff.econ.workDays} дн.) · ${esc(fmtRub(calc.totalCostYear))}/год" data-tip-route="Оборот: ${fmt(eff.econ.dailyVolMln)} млн ₽/д · ~${fmt(calc.txDay)} оп./д" ${pillFilter}>
              <rect class="pin-bg" x="453" y="300" width="186" height="36" rx="18" fill="var(--node-bg)" stroke="var(--amber-border)" stroke-width="1.3" />
              <text x="546" y="322" text-anchor="middle" fill="var(--amber)" font-size="11.5" font-weight="700" data-max-w="168">${fmt(calc.effectiveCostPct, 2)}% · ${esc(fmtRub(calc.totalCostDay))}/д</text>
            </g>
          </g>
        </g>

        <!-- UNIFORM PARTICIPANT CARDS (RF Contour Left | KR Contour Right) -->
        ${renderUniformNodeCard(nodes.client_rf, 28, cY, 244, cH, { nodeFilter, accent: 'var(--amber)' })}
        ${isWithMost ? renderUniformNodeCard(nodes.most_node, 28, 276, 244, 122, { nodeFilter, accent: 'var(--amber)' }) : ''}
        ${renderUniformNodeCard(nodes.partner, 408, 100, 276, 148, { nodeFilter, accent: 'var(--amber)', extraCls: 'partner-node ' + warnClass })}
        ${renderUniformNodeCard(nodes.client_kr, 836, 54, 368, 132, { nodeFilter, accent: 'var(--primary)', extraCls: warnClass })}
        ${renderUniformNodeCard(nodes.alfabroker, 836, 276, 368, 130, { nodeFilter, accent: 'var(--primary)' })}
        </g>
      </svg>
    `;
  }

  function renderRampSvg(targetMonthVal, dailyMln) {
    const stages = [
      { label: 'Мес 1', sub: '25%', m: 0.25 },
      { label: 'Мес 2', sub: '50%', m: 0.50 },
      { label: 'Мес 3', sub: '75%', m: 0.75 },
      { label: 'Мес 4', sub: '100%', m: 1.00, target: true },
      { label: 'Мес 5', sub: '110%', m: 1.10 },
      { label: 'Мес 6', sub: '125%', m: 1.25 }
    ];
    const absMax = Math.max(1000, Math.abs(targetMonthVal) * 1.32);
    const W = 500, H = 200, padL = 14, padR = 14, padT = 26, padB = 42, chartH = H - padT - padB, barW = 50;
    const gap = (W - padL - padR - barW * stages.length) / (stages.length - 1);
    const targetY = padT + chartH - (Math.abs(targetMonthVal) / absMax) * chartH;

    let out = `<svg viewBox="0 0 ${W} ${H}" style="width:100%; min-width:290px; height:auto; display:block;">`;
    out += `<line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="var(--border-strong)" />`;
    out += `<line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="var(--primary)" stroke-dasharray="4 4" stroke-opacity="0.55" />`;
    out += `<text x="${padL + 2}" y="${targetY - 6}" fill="var(--primary)" font-size="11" font-weight="600">Цель (${fmt(dailyMln)} млн ₽/д)</text>`;
    stages.forEach((s, i) => {
      const val = targetMonthVal * s.m;
      const h = Math.max(6, (Math.abs(val) / absMax) * chartH);
      const x = padL + i * (barW + gap);
      const y = padT + chartH - h;
      const fill = val < 0 ? 'var(--rose)' : (s.target ? 'var(--primary)' : (s.m > 1 ? 'var(--amber)' : 'var(--primary-border)'));
      const shortVal = Math.abs(val) >= 1e6 ? `${fmt(val / 1e6, 1)}М` : `${fmt(val / 1e3, 0)}К`;
      out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="7" fill="${fill}" />`;
      out += `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" fill="var(--heading)" font-size="11.5" font-weight="700">${shortVal} ₽</text>`;
      out += `<text x="${x + barW / 2}" y="${padT + chartH + 16}" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${s.label}</text>`;
      out += `<text x="${x + barW / 2}" y="${padT + chartH + 31}" text-anchor="middle" fill="var(--text-soft)" font-size="11">${s.sub}</text>`;
    });
    out += `</svg>`;
    return out;
  }

  function getSchemeQuestionsList(scheme, variant, eff, nodes, calc) {
    if (Array.isArray(eff.schemeQuestions)) return eff.schemeQuestions;
    if (QNLP && typeof QNLP.getIndividualQuestionsForScheme === 'function') {
      return QNLP.getIndividualQuestionsForScheme(scheme);
    }
    return buildSchemeAutoAnswers(scheme, variant, eff, nodes, calc).map(x => ({ id: x.id, q: x.q }));
  }
  function ensureEditableQuestions(scheme, variant, eff, nodes, calc) {
    const ov = getOv(scheme.id);
    if (!Array.isArray(ov.schemeQuestions)) {
      ov.schemeQuestions = getSchemeQuestionsList(scheme, variant, eff, nodes, calc).map(x => ({ id: x.id, q: x.q }));
    }
    return ov.schemeQuestions;
  }
  function computeAiAnswerForQuestion(qItem, scheme, variant, eff, nodes, calc) {
    const qLow = String(qItem.q || '').toLowerCase();
    const isWithMost = ui.mostMode === 'with';
    const mp = getMostPreset(ui.mostPreset);
    const mostTxt = isWithMost ? `${nodes.most_node.title} (${nodes.most_node.type}, ${nodes.most_node.jurisdiction})` : 'режим «Брокер» (без Моста)';

    if (/ставк|тариф|комисс|0,30|себестоим|экономик|окупа|абонент|capex|opex|скидк|налог/.test(qLow)) {
      const gap = calc.effectiveCostPct - 0.30;
      const gapTxt = gap <= 0.01 ? 'укладывается в целевой ориентир 0,30%' : `выше цели 0,30% на ${fmt(gap, 2)} п.п. — нужно торговать объёмом ${fmt(eff.econ.dailyVolMln)} млн ₽/д`;
      return `По схеме ${scheme.code} («${eff.shortTitle}») расчётная себестоимость составляет ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(calc.totalCostDay)}/д · ${fmtRub(calc.totalCostMon)}/мес при обороте ${fmt(eff.econ.dailyVolMln)} млн ₽/д и ср. чеке ${fmt(eff.econ.avgTicketK)} тыс. ₽) — ${gapTxt}. Активный режим: ${mostTxt}.`;
    }
    if (/kyc|115-фз|комплаенс|холд|идентификац|152-фз|досье|pre-compliance|фнс|173-фз/.test(qLow)) {
      return `Базовая модель: клиент проходит KYC у ОсОО «АльфаБрокер» (${nodes.alfabroker.jurisdiction}), после чего Брокер передаёт верифицированный KYC-пакет в «${nodes.partner.title}» (РФ) и «${nodes.client_kr.title}». Основание: ${eff.legalBasis}. Для снижения холдов по 115-ФЗ критично совпадение ФИО (Transfer to Self) и согласованный SLA разбора инцидентов 2–24 ч.`;
    }
    if (/транзит|esb|айыл|элдик|фкб|корсч|конвертац|kgs|fx|зачисл/.test(qLow)) {
      return `Деньги от «${nodes.partner.title}» зачисляются напрямую на «${nodes.client_kr.title}» в RUB без конвертации в KGS и далее транзитом идут в ОсОО «АльфаБрокер» (транзитная схема уже согласована с ESB). Ключевая задача — зафиксировать аналогичный SLA и прямые ЛОРО/НОСТРО корсчета по остальным банкам КР.`;
    }
    if (/обратн|вывод|возврат|чарджб/.test(qLow)) {
      return `Обратный вывод идёт по зеркальной цепочке: ОсОО «АльфаБрокер» → «${nodes.client_kr.title}» → «${nodes.partner.title}» → личный счёт клиента в РФ с пакетом документов по 115-ФЗ (подтверждение источника и возврат собственных средств). Автовозврат при ошибке реквизитов — T+1..T+3.`;
    }
    if (/мост|ооо|бпа|white\s*label|рнко|лиценз|it-?оператор|по\b|изоляц|абхаз|осети/.test(qLow)) {
      return `Текущий контур: ${mostTxt}. ${isWithMost ? `Функция Моста: ${nodes.most_node.routeFunction}. Правовое основание: ${nodes.most_node.legalBasis}.` : `На старте рекомендуем минимальное число посредников (режим «Брокер»); при подключении Моста самый лёгкий статус — ${mp.label} (0 ₽ на счетах).`} ${scheme.ai ? scheme.ai.needMost : ''}`;
    }
    if (/api|webhook|sandbox|реестр|сверк|qr|роутер|квот|sla|казначе/.test(qLow)) {
      return `Технический контур «${scheme.code}»: ${(scheme.tech && scheme.tech[0]) || 'обмен ордерами и статусами по API/Webhook, автоматическая сверка реестров и защита от дублей (idempotency)'}. Рекомендуется запросить документацию API и Sandbox до подписания договора и связать выгрузки с Панелью казначея.`;
    }
    if (STAGE2 && typeof STAGE2.answerConsultantQuestion === 'function') {
      return STAGE2.answerConsultantQuestion(qItem.q, scheme, eff, calc, ui);
    }
    return `По схеме ${scheme.code} («${eff.title}»): ставка ${fmt(calc.effectiveCostPct, 2)}%, режим «${mostTxt}», статус «${eff.isHypothesis ? 'Гипотеза' : eff.actualStatus}», основание — ${eff.legalBasis}.`;
  }

  // ---------- Render Single Airy Full-Screen Scheme (Experiments UX) ----------
  function renderSingleView() {
    const scheme = getScheme(store.activeSchemeId);
    const eff = getEffective(scheme);
    if (ui.variantIdx >= scheme.variants.length) ui.variantIdx = 0;
    const variant = scheme.variants[ui.variantIdx];
    const calc = calcEcon(eff.econ, eff.feeItems);
    const nodes = buildNodes(scheme, variant, eff, calc);
    const steps = buildSimSteps(scheme, variant, calc);
    if (ui.simStep >= steps.length) ui.simStep = 0;
    const curStep = steps[ui.simStep];
    const hiddenRec = store.hidden[scheme.id];
    const tl = eff.timeline;
    const sumWeeks = (Number(tl.contractW) || 0) + (Number(tl.techW) || 0) + (Number(tl.pilotW) || 0);
    const liveSignals = buildLiveAiSignals(scheme, eff, calc);
    const activeTab = (ui.activeTab && ui.activeTab !== 'timeline') ? ui.activeTab : 'econ';
    const isInCmp = (store.compareIds || []).includes(scheme.id);
    const openComm = getOpenUserCommentCount(scheme.id);
    const activeLayersCount = ['money', 'api', 'fee', 'contract'].filter(k => ui.layers[k]).length;
    const qList = getSchemeQuestionsList(scheme, variant, eff, nodes, calc);
    const answeredQCount = qList.filter(item => {
      const r = eff.autoQReplies[item.id];
      return r && r.status === 'Принят';
    }).length;

    const viewEl = document.getElementById('viewSingle');
    viewEl.innerHTML = `
      ${hiddenRec ? `
        <div class="card" style="padding:12px 18px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
          <div style="font-size:13px; font-weight:600; color:var(--amber); display:flex; align-items:center; gap:7px;">
            ${ico('eyeOff', 15)} Схема временно скрыта (${esc(formatHideLabel(hiddenRec))})${hiddenRec.reason ? ' · ' + esc(hiddenRec.reason) : ''}
          </div>
          <button class="btn sm primary" id="btnRestoreCurrent">Восстановить в список</button>
        </div>
      ` : ''}

      <!-- Block 1: Simplified Header with 2-Row Metrics & Icon Actions -->
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">
            <span>${esc(scheme.code)}</span>
            <span>·</span>
            <span>${esc(eff.jurisdictions.join(' → '))}</span>
            ${eff.isHypothesis ? `<span class="badge violet" style="padding:2px 8px; font-size:10.5px;">${ico('flask', 11)} Гипотеза</span>` : ''}
            ${ui.direction === 'out' ? `<span style="color:var(--amber);">· Обратный вывод</span>` : ''}
            ${ui.mostMode === 'with' ? `<span style="color:var(--amber);">· Мост (${esc(nodes.most_node.type)} · ${esc(nodes.most_node.jurisdiction)})</span>` : `<span>· Брокер</span>`}
          </div>
          <h1>${esc(eff.title)}</h1>
          <p class="scheme-summary">${esc(eff.summary)}</p>
        </div>

        <div class="hero-right-col">
          <!-- 2-Row Plain Text Status & Rate (no pills, no Timeline, rate in % only) -->
          <div class="kpi-two-row">
            <button class="kpi-mini ${eff.isHypothesis ? 'accent-violet' : ''}" id="pillStatus" title="Изменить статус">
              <span class="km-top">Статус</span>
              <span class="km-val">${esc(eff.isHypothesis ? 'Гипотеза' : eff.actualStatus)}</span>
            </button>
            <button class="kpi-mini ${calc.effectiveCostPct <= 0.32 ? 'accent-green' : 'accent-amber'}" id="pillFees" title="Редактировать комиссии">
              <span class="km-top">Ставка</span>
              <span class="km-val mono">${fmt(calc.effectiveCostPct, 2)}%</span>
            </button>
          </div>

          <!-- Compact Icon Action Bar attached to the Scheme Card (Hypothesis moved to Settings) -->
          <div class="card-icon-bar">
            <button class="icon-action ${eff.fav ? 'is-fav' : ''}" id="btnFavCurrent" title="${eff.fav ? 'Убрать из избранного' : 'Добавить в избранное'}">
              ${ico('star', 15)}
            </button>
            <button class="icon-action ${isInCmp ? 'is-cmp' : ''}" id="btnCmpCurrent" title="${isInCmp ? 'В сравнении (нажмите, чтобы убрать)' : 'Добавить к сравнению'}">
              ${ico('compare', 15)}
            </button>
            <button class="icon-action ${ui.schemeEditOpen ? 'is-edit' : ''}" id="btnEditSchemeToggle" title="Редактировать схему или создать новую на её основе">
              ${ico('edit', 15)}
            </button>
            <button class="icon-action" id="btnCardAutoQ" title="Вопросы по схеме (${answeredQCount}/${qList.length})">
              ${ico('help', 15)}
            </button>
            <button class="icon-action" id="btnCardComments" title="Комментарии и доработки (${openComm})">
              ${ico('message', 15)}${openComm ? `<span class="mono" style="font-size:11px;">${openComm}</span>` : ''}
            </button>
            <button class="icon-action" id="btnCardSettings" title="Настройки темы, палитры и статуса гипотезы">
              ${ico('sliders', 15)}
            </button>
          </div>
        </div>
      </div>

      ${ui.schemeEditOpen ? `
        <!-- Inline Full Scheme Editor: Save Current OR Create New Scheme -->
        <section class="scheme-editor-card" id="schemeEditorPanel">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
            <div>
              <strong style="font-size:14.5px; color:var(--heading); display:flex; align-items:center; gap:7px;">${ico('edit', 15)} Редактирование схемы ${esc(scheme.code)}</strong>
              <div style="font-size:12px; color:var(--text-muted);">Можно сохранить правки в этой схеме или создать новую копию — тогда текущая схема останется без изменений. После сохранения автоответы обновятся автоматически.</div>
            </div>
            <button class="btn sm ghost icon" id="btnCloseSchemeEditor" title="Закрыть редактор">${ico('x', 14)}</button>
          </div>
          <div class="editor-grid" style="margin-bottom:12px;">
            <div class="editor-field">
              <label>Название схемы</label>
              <input id="edTitle" type="text" value="${esc(eff.title)}" />
            </div>
            <div class="editor-field">
              <label>Юрисдикции (через запятую)</label>
              <input id="edJurs" type="text" value="${esc(eff.jurisdictions.join(', '))}" />
            </div>
            <div class="editor-field" style="grid-column:1 / -1;">
              <label>Краткая суть маршрута</label>
              <textarea id="edSummary">${esc(eff.summary)}</textarea>
            </div>
            <div class="editor-field" style="grid-column:1 / -1;">
              <label>Правовое основание маршрута</label>
              <input id="edLegalBasis" type="text" value="${esc(eff.legalBasis)}" />
            </div>
            <div class="editor-field">
              <label>Фактический статус</label>
              <select id="edActualStatus">
                ${STATUS_OPTS.actualStatus.concat(['Гипотеза']).filter((v, i, a) => a.indexOf(v) === i).map(o => `<option ${o === eff.actualStatus ? 'selected' : ''}>${esc(o)}</option>`).join('')}
              </select>
            </div>
            <div class="editor-field">
              <label>Срок запуска (шапочно)</label>
              <input id="edTimeline" type="text" value="${esc(tl.summary)}" />
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding-top:10px; border-top:1px solid var(--border);">
            <label style="display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:600; color:var(--violet); cursor:pointer;">
              <input type="checkbox" id="edIsHypothesis" ${eff.isHypothesis ? 'checked' : ''} />
              Статус «Гипотеза» (пунктирный контур и пометка неподтверждённой схемы)
            </label>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn sm primary" id="btnSaveSchemeEdits">${ico('check', 13)} Сохранить изменения</button>
              <button type="button" class="btn sm amber" id="btnCreateSchemeFromEdits">${ico('plus', 13)} Создать новую схему</button>
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Block 2: Hero Interactive SVG Stage with Compact Direction, ООО «Мост» & Layer Filter -->
      <section class="card" style="overflow:visible;">
        <div class="card-header">
          <div class="card-compact-controls">
            ${scheme.variants.length > 1 ? `
              <div class="segmented" id="variantSwitcher">
                ${scheme.variants.map((v, i) => `<button class="seg-btn ${i === ui.variantIdx ? 'active' : ''}" data-v="${i}">${esc(cleanText(v.label))}</button>`).join('')}
              </div>
            ` : `<span style="font-size:13.5px; font-weight:600; color:var(--heading);">${esc(cleanText(variant.label))}</span>`}

            <!-- Compact Direction Switcher right in the Card -->
            <div class="mini-seg" id="cardDirSwitch" title="Направление перевода">
              <button type="button" class="mini-seg-btn ${ui.direction === 'in' ? 'active' : ''}" data-cdir="in">${ico('arrowDown', 12)} Ввод</button>
              <button type="button" class="mini-seg-btn ${ui.direction === 'out' ? 'active-amber' : ''}" data-cdir="out">${ico('arrowUp', 12)} Вывод</button>
            </div>

            <!-- Compact Broker / Most Switcher + Type Selector right in the Card -->
            <div class="mini-seg" id="cardMostSwitch" title="Режим работы: Брокер или Мост">
              <button type="button" class="mini-seg-btn ${ui.mostMode === 'without' ? 'active' : ''}" data-cmost="without">Брокер</button>
              <button type="button" class="mini-seg-btn ${ui.mostMode === 'with' ? 'active-amber' : ''}" data-cmost="with">${ico('bridge', 12)} Мост</button>
            </div>

            ${ui.mostMode === 'with' ? `
              <select id="cardMostPreset" class="most-type-select" title="Тип и юрисдикция ООО «Мост»">
                ${MOST_PRESETS.map(mp => `<option value="${mp.id}" ${mp.id === ui.mostPreset ? 'selected' : ''}>${esc(mp.label)}</option>`).join('')}
              </select>
            ` : ''}
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <!-- Inline Layer Filter right on the Canvas -->
            <div class="filter-anchor">
              <button class="btn sm ${ui.layerFilterOpen || activeLayersCount < 4 ? 'active-toggle' : ''}" id="btnLayerFilter">
                ${ico('filter', 13)} Слои (${activeLayersCount}/4)
              </button>
              ${ui.layerFilterOpen ? `
                <div class="layer-filter-panel" id="layerFilterPanel">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:9px;">
                    <strong style="font-size:12px; color:var(--heading); text-transform:uppercase; letter-spacing:0.04em;">Фильтр слоёв схемы</strong>
                    <button class="btn sm ghost icon" id="btnCloseLayerFilter">${ico('x', 13)}</button>
                  </div>
                  <div class="layer-filter-grid">
                    <button type="button" class="lf-item ${ui.layers.money ? 'active' : ''}" data-flayer="money">
                      <span>Контрагенты и деньги (RUB)</span>
                      <span class="lf-badge-sample money">Поток</span>
                    </button>
                    <button type="button" class="lf-item ${ui.layers.contract ? 'active' : ''}" data-flayer="contract">
                      <span>Документы и договоры</span>
                      <span class="lf-badge-sample contract">Док.</span>
                    </button>
                    <button type="button" class="lf-item ${ui.layers.api ? 'active' : ''}" data-flayer="api">
                      <span>KYC и API (тех. обмен)</span>
                      <span class="lf-badge-sample api">KYC·API</span>
                    </button>
                    <button type="button" class="lf-item ${ui.layers.fee ? 'active' : ''}" data-flayer="fee">
                      <span>Комиссии и себестоимость</span>
                      <span class="lf-badge-sample fee">0,30%</span>
                    </button>
                  </div>
                  <div style="margin-top:9px; padding-top:9px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; gap:8px;">
                    <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Подписи на стрелках</span>
                    <div class="mini-seg" id="flowLabelsMode">
                      <button type="button" class="mini-seg-btn ${!ui.showFlowLabels ? 'active' : ''}" data-flmode="tip">Тултипы</button>
                      <button type="button" class="mini-seg-btn ${ui.showFlowLabels ? 'active' : ''}" data-flmode="full">Все</button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>

            <button class="btn sm ${ui.simExpanded ? 'active-toggle' : ''}" id="btnToggleSimPanel">
              ${ico(ui.simExpanded ? 'x' : 'play', 13)}
              ${ui.simExpanded ? 'Скрыть плеер' : 'Симуляция'}
            </button>
          </div>
        </div>

        <div class="card-body">
          ${ui.focusedNode && nodes[ui.focusedNode] ? `
            <div class="focus-banner">
              <span>Фокус: <strong>${esc(nodes[ui.focusedNode].title)}</strong> (${esc(nodes[ui.focusedNode].type)} · ${esc(nodes[ui.focusedNode].jurisdiction)}) · <span style="color:var(--text-muted);">нажмите ещё раз на узел, чтобы открыть карточку</span></span>
              <div style="display:flex; gap:6px; flex-shrink:0;">
                <button class="btn sm primary" id="btnOpenFocusedNode">${ico('edit', 12)} Карточка</button>
                <button class="btn sm" id="btnClearFocus">Снять фокус</button>
              </div>
            </div>
          ` : ''}
          <div class="svg-stage ${eff.isHypothesis ? 'is-hypothesis' : ''}" id="schemeSvgStage">
            ${renderSvgHtml(scheme, variant, nodes, calc)}
            <div class="flow-tooltip" id="flowTooltip" aria-hidden="true"></div>
          </div>

          ${ui.simExpanded ? `
            <div class="sim-drawer-panel">
              <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
                <div class="segmented" id="simScenarioSwitcher">
                  <button class="seg-btn ${ui.simScenario === 'ok' ? 'active-green' : ''}" data-sc="ok">Успех</button>
                  <button class="seg-btn ${ui.simScenario === 'refund' ? 'active-amber' : ''}" data-sc="refund">Возврат</button>
                  <button class="seg-btn ${ui.simScenario === 'hold' ? 'active-rose' : ''}" data-sc="hold">115-ФЗ Hold</button>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                  <label style="font-size:12.5px; color:var(--text-muted); display:inline-flex; align-items:center; gap:6px;">
                    Сумма (₽): <input id="simAmountInput" class="sim-amount-input" type="number" step="100000" min="10000" value="${ui.simAmount}" />
                  </label>
                  <button class="btn primary sm" id="btnSimPlay">${ico(ui.simTimer ? 'pause' : 'play', 13)} ${ui.simTimer ? 'Пауза' : 'Старт'}</button>
                  <button class="btn sm" id="btnSimPrev">←</button>
                  <button class="btn sm" id="btnSimNext">→</button>
                  <button class="btn sm" id="btnSimReset">Сброс</button>
                </div>
              </div>

              <div class="sim-steps">
                ${steps.map((st, idx) => `<button class="sim-pill ${idx === ui.simStep ? (st.isErr ? 'err' : 'active') : (idx < ui.simStep ? 'done' : '')}" data-step="${idx}">${esc(st.label)}</button>`).join('')}
              </div>

              <div class="sim-box">
                <div style="font-weight:700; margin-bottom:5px; color:${curStep.isErr ? 'var(--rose)' : 'var(--heading)'};">${esc(curStep.title)}</div>
                <div style="color:var(--text-muted);">${esc(curStep.desc)}</div>
                <div class="sim-ledger">
                  <div><span>Сумма операции</span><strong>${fmt(ui.simAmount)} ₽</strong></div>
                  <div><span>Удержано комиссий</span><strong style="color:var(--amber);">${fmt(Math.round(curStep.feeShown))} ₽</strong></div>
                  <div><span>Остаток на этапе</span><strong style="color:${curStep.isErr ? 'var(--rose)' : 'var(--primary)'};">${fmt(Math.round(curStep.balance))} ₽</strong></div>
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      </section>

      <!-- Block 3: Clean 4-Tab Workspace: Economics -> Details -> Questions -> AI Advisor -->
      <section class="card" id="workspaceTabsCard">
        <div class="tab-bar">
          <button class="tab-btn ${activeTab === 'econ' ? 'active' : ''}" data-tab="econ">${ico('coins', 14)} Экономика и комиссии</button>
          <button class="tab-btn ${activeTab === 'details' ? 'active' : ''}" data-tab="details">${ico('file', 14)} Суть и юридика</button>
          <button class="tab-btn ${activeTab === 'autoq' ? 'active' : ''}" data-tab="autoq">${ico('help', 14)} Вопросы (${answeredQCount}/${qList.length})</button>
          <button class="tab-btn ${activeTab === 'ai' ? 'active' : ''}" data-tab="ai">${ico('sparkle', 14)} ИИ-советник</button>
        </div>

        <!-- TAB: Questions (Editable CRUD + On-Demand AI Query + Hide Textarea when Accepted) -->
        <div class="tab-panel ${activeTab === 'autoq' ? 'active' : ''}" id="tab-autoq">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
            <div>
              <strong style="font-size:14.5px; color:var(--heading);">Вопросы по схеме ${esc(scheme.code)}</strong>
              <div style="font-size:12.5px; color:var(--text-muted);">Добавляйте, редактируйте и удаляйте вопросы. По любому вопросу можно запросить черновик ответа у ИИ; после статуса «Принят» поле ввода скрывается.</div>
            </div>
            <button type="button" class="btn primary sm" id="btnToggleAddSchemeQ">${ico('plus', 13)} Добавить вопрос</button>
          </div>

          ${ui.addingQOpen ? `
            <form id="addSchemeQForm" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; padding:12px 14px; border-radius:12px; border:1px solid var(--primary-border); background:var(--surface-subtle);">
              <input id="newSchemeQInput" class="fee-input" style="flex:1; min-width:240px;" placeholder="Введите формулировку нового вопроса по схеме..." required />
              <button type="submit" class="btn primary sm">${ico('check', 13)} Добавить</button>
              <button type="button" class="btn sm ghost" id="btnCancelAddSchemeQ">Отмена</button>
            </form>
          ` : ''}

          <div class="autoq-list">
            ${qList.length ? qList.map((item, idx) => {
              const saved = eff.autoQReplies[item.id] || {};
              const st = saved.status || 'Ожидает';
              const isAccepted = st === 'Принят';
              const stCls = isAccepted ? 'green' : (st === 'Уточнить' ? 'amber' : 'neutral');
              const draftKey = `${scheme.id}:${item.id}`;
              const aiDraft = ui.aiDrafts[draftKey];
              const isEditingThis = ui.editingQId === item.id;
              return `
                <div class="autoq-card" data-aqid="${esc(item.id)}">
                  <div class="autoq-head">
                    ${isEditingThis ? `
                      <div style="display:flex; flex:1; gap:6px; align-items:center; min-width:240px;">
                        <input type="text" class="fee-input" data-aq-edit-inp="${esc(item.id)}" value="${esc(item.q)}" style="flex:1;" />
                        <button type="button" class="btn sm primary" data-aq-edit-save="${esc(item.id)}">${ico('check', 12)}</button>
                        <button type="button" class="btn sm ghost" data-aq-edit-cancel="${esc(item.id)}">${ico('x', 12)}</button>
                      </div>
                    ` : `
                      <div class="autoq-q">${idx + 1}. ${esc(item.q)}</div>
                    `}
                    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                      <span class="badge ${stCls}" style="font-size:11px;">${esc(st)}</span>
                      <select class="fee-select" style="width:118px; padding:4px 7px; font-size:12px;" data-aq-status="${esc(item.id)}" title="Статус вопроса">
                        ${['Ожидает', 'Уточнить', 'Принят'].map(o => `<option ${o === st ? 'selected' : ''}>${o}</option>`).join('')}
                      </select>
                      ${!isAccepted ? `<button type="button" class="btn sm" data-aq-ask-ai="${esc(item.id)}" title="Запросить ответ у ИИ на основе текущей схемы">${ico('sparkle', 12)} Запросить у ИИ</button>` : ''}
                      <button type="button" class="btn sm ghost icon" data-aq-edit="${esc(item.id)}" title="Редактировать вопрос">${ico('edit', 13)}</button>
                      <button type="button" class="btn sm ghost icon" data-aq-del="${esc(item.id)}" title="Удалить вопрос">${ico('x', 13)}</button>
                    </div>
                  </div>

                  ${aiDraft && !isAccepted ? `
                    <div class="autoq-auto">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                        <span class="autoq-auto-tag" style="margin:0;">${ico('sparkle', 11)} Ответ ИИ по текущей схеме</span>
                        <div style="display:flex; gap:6px;">
                          <button type="button" class="btn sm primary" data-aq-use-ai="${esc(item.id)}">${ico('check', 12)} Принять ответ</button>
                          <button type="button" class="btn sm ghost icon" data-aq-close-ai="${esc(item.id)}" title="Скрыть подсказку ИИ">${ico('x', 12)}</button>
                        </div>
                      </div>
                      <div>${esc(aiDraft)}</div>
                    </div>
                  ` : ''}

                  ${isAccepted ? `
                    <div style="padding:9px 12px; border-radius:10px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:13px; color:var(--text); line-height:1.5;">
                      ${saved.answer && saved.answer.trim() ? esc(saved.answer) : '<span style="color:var(--text-muted);">Ответ принят (без текста — смените статус на «Уточнить», чтобы дописать)</span>'}
                    </div>
                  ` : `
                    <div class="autoq-reply-row">
                      <textarea data-aq-text="${esc(item.id)}" placeholder="Введите ответ или уточнение...">${esc(saved.answer || '')}</textarea>
                      <button type="button" class="btn sm primary" data-aq-accept-manual="${esc(item.id)}" title="Зафиксировать ответ и скрыть поле ввода">${ico('check', 12)} Принять</button>
                    </div>
                  `}
                </div>
              `;
            }).join('') : `<div style="padding:18px; text-align:center; font-size:13px; color:var(--text-muted);">Вопросов пока нет — нажмите «Добавить вопрос» выше.</div>`}
          </div>
        </div>

        <!-- TAB 1: Flexible Economics & Commissions -->
        <div class="tab-panel ${activeTab === 'econ' ? 'active' : ''}" id="tab-econ">
          <div class="econ-top-row" style="align-items:center;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
              <span style="font-size:12px; font-weight:600; color:var(--text-muted);">Оборот:</span>
              <div class="preset-chips" id="volPresets">
                ${[10, 30, 50, 100, 200, 350, 500, 1000].map(v => `<button class="chip ${eff.econ.dailyVolMln === v ? 'active' : ''}" data-vol="${v}">${v === 1000 ? '1 млрд ₽' : v + ' млн'}</button>`).join('')}
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <label class="inline-num-field">
                <span>Ср. чек (тыс. ₽):</span>
                <input class="mono" type="number" step="25" min="10" data-ek="avgTicketK" value="${eff.econ.avgTicketK}" />
              </label>
              <div class="mini-seg" id="daysSwitcher">
                <button type="button" class="mini-seg-btn ${eff.econ.workDays === 22 ? 'active' : ''}" data-days="22">22 дня</button>
                <button type="button" class="mini-seg-btn ${eff.econ.workDays === 30 ? 'active' : ''}" data-days="30">30 дней</button>
              </div>
            </div>
          </div>

          <div class="econ-split">
            <div>
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                <div>
                  <strong style="font-size:14.5px; color:var(--heading);">Статьи комиссий и расходов</strong>
                  <div style="font-size:12px; color:var(--text-muted);">Редактируйте ставки, выключайте посредников или добавляйте свои статьи</div>
                </div>
                <button class="btn primary sm" id="btnAddFee">${ico('plus', 13)} Добавить комиссию</button>
              </div>

              <div class="fee-list" id="feeList">
                ${eff.feeItems.map((f, idx) => `
                  <div class="fee-row ${!f.enabled ? 'disabled-fee' : ''} ${f.role === 'margin' ? 'our-margin internal-only' : ''}" data-fidx="${idx}">
                    <input type="checkbox" data-fprop="enabled" ${f.enabled ? 'checked' : ''} title="Включить / исключить" />
                    <input class="fee-input" type="text" data-fprop="name" value="${esc(f.name)}" placeholder="Название комиссии" />
                    <select class="fee-select" data-fprop="role">
                      <option value="cost" ${f.role !== 'margin' ? 'selected' : ''}>Себестоимость</option>
                      <option value="margin" ${f.role === 'margin' ? 'selected' : ''}>Наша маржа</option>
                    </select>
                    <select class="fee-select" data-fprop="type">
                      <option value="pct" ${f.type === 'pct' ? 'selected' : ''}>% от оборота</option>
                      <option value="fix_op" ${f.type === 'fix_op' ? 'selected' : ''}>₽ / операция</option>
                      <option value="fix_mo" ${f.type === 'fix_mo' ? 'selected' : ''}>₽ / месяц</option>
                    </select>
                    <input class="fee-input num" type="number" step="${f.type === 'pct' ? '0.05' : '10'}" min="0" data-fprop="value" value="${f.value}" />
                    <select class="fee-select" data-fprop="status">
                      ${['Предложение', 'Подтверждено', 'Гипотеза', 'Внутр.'].map(st => `<option ${f.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                    <button class="btn sm ghost icon" data-fdel="${idx}" title="Удалить">${ico('x', 13)}</button>
                  </div>
                `).join('')}
              </div>

              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:16px;">
                <span style="font-size:12px; color:var(--text-soft);">Быстро добавить:</span>
                <button class="chip" data-quick-fee="most">+ Агент МОСТ (0,05%)</button>
                <button class="chip" data-quick-fee="out">+ Обратный вывод (0,15%)</button>
                <button class="chip" data-quick-fee="sbp">+ СБП / шлюз (0,10%)</button>
                <button class="chip" data-quick-fee="reset" style="margin-left:auto;">${ico('rotate', 11)} Сброс</button>
              </div>
            </div>

            <div class="sub-panel">
              <div class="sub-head">
                <h3 class="sub-title">Итоговая экономика (RUB)</h3>
                <span class="badge mono">${fmt(calc.txDay)} оп./день</span>
              </div>
              <div style="overflow-x:auto; margin-bottom:16px;">
                <table class="tbl">
                  <thead><tr><th>Показатель</th><th class="num">День</th><th class="num">Месяц</th><th class="num">Год</th></tr></thead>
                  <tbody>
                    <tr><td>Оборот</td><td class="num">${fmtRub(calc.volDay)}</td><td class="num">${fmtRub(calc.volMon)}</td><td class="num">${fmtRub(calc.volYear)}</td></tr>
                    <tr class="hl-amber"><td>Себестоимость (${fmt(calc.effectiveCostPct, 2)}%)</td><td class="num">${fmtRub(calc.totalCostDay)}</td><td class="num">${fmtRub(calc.totalCostMon)}</td><td class="num">${fmtRub(calc.totalCostYear)}</td></tr>
                    <tr><td>Зачисление клиентам</td><td class="num">${fmtRub(calc.clientNetDay)}</td><td class="num">${fmtRub(calc.clientNetMon)}</td><td class="num">${fmtRub(calc.clientNetYear)}</td></tr>
                    <tr class="hl-green internal-only"><td>Наша маржа (${fmt(calc.marginPct, 2)}%)</td><td class="num">${fmtRub(calc.opProfitDay)}</td><td class="num">${fmtRub(calc.opProfitMon)}</td><td class="num">${fmtRub(calc.opProfitYear)}</td></tr>
                  </tbody>
                </table>
              </div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">
                Динамика комиссионного потока партнёров за 6 мес. (цель ${fmt(eff.econ.dailyVolMln)} млн ₽/д):
              </div>
              ${renderRampSvg(calc.totalCostMon, eff.econ.dailyVolMln)}
            </div>
          </div>
        </div>

        <!-- TAB 2: Dedicated Implementation Timeline -->
        <div class="tab-panel ${activeTab === 'timeline' ? 'active' : ''}" id="tab-timeline">
          <div class="timeline-grid">
            <div class="sub-panel">
              <div class="sub-head">
                <h3 class="sub-title">Шапочная оценка срока запуска</h3>
                <span class="badge mono">${esc(tl.summary || 'Не задан')}</span>
              </div>
              <p style="margin:0 0 14px; font-size:13px; color:var(--text-muted);">
                Введите ориентировочный срок реализации — он сразу отобразится в шапке схемы, в общем обзоре и в печатном One-Page.
              </p>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
                <div class="num-field">
                  <label>Шапочный срок (свободный ввод)</label>
                  <input type="text" id="tlSummary" value="${esc(tl.summary)}" placeholder="например: 4–6 нед. или 3 мес." />
                </div>
                <div class="num-field">
                  <label>Целевая дата запуска / пилота</label>
                  <input type="date" id="tlTargetDate" value="${esc(tl.targetDate)}" />
                </div>
              </div>

              <div class="num-field" style="margin-bottom:12px;">
                <label>Главный фактор срока / блокер</label>
                <input type="text" id="tlBlocker" value="${esc(tl.blocker)}" placeholder="Что определяет срок запуска?" />
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;" class="internal-only">
                <div class="num-field">
                  <label>Ответственный</label>
                  <input type="text" id="mgmtOwner" value="${esc(eff.owner)}" placeholder="Кто ведёт направление" />
                </div>
                <div class="num-field">
                  <label>Следующий шаг</label>
                  <input type="text" id="mgmtNextStep" value="${esc(eff.nextStep)}" placeholder="Ближайшее действие" />
                </div>
              </div>
            </div>

            <div class="sub-panel">
              <div class="sub-head">
                <h3 class="sub-title">Разбивка по этапам (нед.)</h3>
                <span class="badge mono">Сумма: ${sumWeeks} нед.</span>
              </div>
              <p style="margin:0 0 14px; font-size:13px; color:var(--text-muted);">
                При необходимости укажите недели по 3 шапочным этапам и примените сумму:
              </p>

              <div class="form-grid-3">
                <div class="num-field"><label>1. Договор и комплаенс</label><input class="mono" type="number" min="0" step="1" id="tlContractW" value="${tl.contractW}" /></div>
                <div class="num-field"><label>2. Интеграция / API</label><input class="mono" type="number" min="0" step="1" id="tlTechW" value="${tl.techW}" /></div>
                <div class="num-field"><label>3. Тест и пилот</label><input class="mono" type="number" min="0" step="1" id="tlPilotW" value="${tl.pilotW}" /></div>
              </div>

              <div class="timeline-bar">
                <div class="tl-seg-1" style="width:${sumWeeks ? (tl.contractW / sumWeeks) * 100 : 33}%;"></div>
                <div class="tl-seg-2" style="width:${sumWeeks ? (tl.techW / sumWeeks) * 100 : 33}%;"></div>
                <div class="tl-seg-3" style="width:${sumWeeks ? (tl.pilotW / sumWeeks) * 100 : 34}%;"></div>
              </div>
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; font-size:12px; color:var(--text-muted); margin-bottom:14px;">
                <span>Договор: ${tl.contractW} нед.</span>
                <span>Интеграция: ${tl.techW} нед.</span>
                <span>Пилот: ${tl.pilotW} нед.</span>
              </div>

              <button class="btn primary sm" id="btnApplyWeeksSum">Подставить «${sumWeeks} нед.» в шапочный срок</button>
            </div>
          </div>
        </div>

        <!-- TAB 3: Legal, Tech, Pros/Cons -->
        <div class="tab-panel ${activeTab === 'details' ? 'active' : ''}" id="tab-details">
          <div class="info-grid">
            <div class="info-box"><h4>${ico('shield', 14)} Юридика и комплаенс</h4><ul>${scheme.legal.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="info-box"><h4>${ico('cpu', 14)} Техническая интеграция и реестры</h4><ul>${scheme.tech.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="info-box">
              <h4>${ico('check', 14)} Плюсы и ограничения</h4>
              <ul>${scheme.pros.map(x => `<li><strong>+</strong> ${esc(x)}</li>`).join('')}</ul>
              <ul style="margin-top:8px;">${scheme.cons.map(x => `<li><strong style="color:var(--rose);">−</strong> ${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="info-box">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <h4 style="margin:0;">${ico('help', 14)} Ключевые вопросы партнёрам</h4>
                <button class="btn sm" id="btnOpenSchemeQuestions">Опросный лист →</button>
              </div>
              <ul>${scheme.questions.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              <p style="margin-top:10px; font-size:12.5px;"><strong>Брокер:</strong> ${esc(scheme.roleMostWithout)}</p>
              <p style="margin-top:4px; font-size:12.5px;"><strong>Мост:</strong> ${esc(scheme.roleMostWith)}</p>
            </div>
          </div>
        </div>

        <!-- TAB 4: Interactive AI Consultant (4 Lenses + Cost Optimizer + Q&A Dialog) -->
        <div class="tab-panel internal-only ${activeTab === 'ai' ? 'active' : ''}" id="tab-ai">
          ${(() => {
            const lensRep = STAGE2.getLensReport(ui.aiLens, scheme, eff, calc, ui);
            const chatList = ui.aiChat[scheme.id] || [];
            return `
              <div class="ai-lens-grid" id="aiLensGrid">
                ${STAGE2.AI_LENSES.map(l => `
                  <button class="ai-lens-btn ${ui.aiLens === l.id ? 'active' : ''}" data-lens="${l.id}">
                    <strong>${esc(l.name)}</strong>
                    <span>${esc(l.sub)}</span>
                  </button>
                `).join('')}
              </div>

              <div class="ai-banner" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">
                <div style="flex:1; min-width:260px;">
                  <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:var(--primary); margin-bottom:4px;">
                    ${esc((STAGE2.AI_LENSES.find(x => x.id === ui.aiLens) || {}).name || 'ИИ-консультант')}
                  </div>
                  <div style="font-size:14.5px; font-weight:600; color:var(--heading); line-height:1.45;">${esc(lensRep.headline)}</div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  ${lensRep.isEconLens && lensRep.gap > 0.01 ? `<button class="btn sm amber" id="btnAiTarget030">Смоделировать цель 0,30%</button>` : ''}
                  <button class="btn sm primary" id="btnCopyAiBrief">${ico(ui.briefCopied ? 'check' : 'copy', 13)} ${ui.briefCopied ? 'Бриф скопирован' : 'Бриф для внешнего ИИ'}</button>
                </div>
              </div>

              ${lensRep.isEconLens && lensRep.ranked && lensRep.ranked.length ? `
                <div class="sub-panel" style="margin-bottom:14px;">
                  <div class="sub-head"><h3 class="sub-title">Структура себестоимости по статьям</h3><span class="badge mono">${fmt(calc.effectiveCostPct, 2)}% · ${fmtRub(calc.totalCostMon)}/мес</span></div>
                  <div class="ai-econ-bars">
                    ${lensRep.ranked.map(r => {
                      const share = calc.effectiveCostPct > 0 ? Math.min(100, (r.effPct / calc.effectiveCostPct) * 100) : 0;
                      return `
                        <div class="ai-bar-row">
                          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${esc(r.name)}">${esc(r.name)}</span>
                          <div class="ai-bar-track"><div class="ai-bar-fill" style="width:${share.toFixed(1)}%;"></div></div>
                          <span class="mono" style="text-align:right;">${fmt(r.effPct, 2)}% · ${fmtRub(r.rubMon)}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}

              ${liveSignals.map(sig => `
                <div class="ai-live-alert ${sig.tone === 'good' ? 'good' : (sig.tone === 'danger' ? 'danger' : '')}">
                  <strong>${esc(sig.title)}:</strong> ${esc(sig.text)}
                </div>
              `).join('')}

              <div class="info-grid">
                ${lensRep.cards.map(c => `<div class="info-box"><h4>${esc(c.title)}</h4><p>${esc(c.body)}</p></div>`).join('')}
              </div>

              <!-- Interactive Q&A Box -->
              <div class="ai-qa-box">
                <div style="font-size:13px; font-weight:700; color:var(--heading); margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                  ${ico('sparkle', 14)} Задать вопрос ИИ-консультанту по схеме ${esc(scheme.code)}
                </div>
                <div class="ai-q-chips">
                  ${STAGE2.AI_QUICK_QS.map(q => `<button class="chip" data-aiq="${esc(q)}">${esc(q)}</button>`).join('')}
                </div>
                <form class="ai-q-form" id="aiQuestionForm">
                  <input type="text" id="aiQuestionInput" class="ai-q-input" placeholder="Спросите о рисках, МОСТЕ, ставке 0,30%, обратном выводе или переговорах..." />
                  <button type="submit" class="btn primary sm">Спросить</button>
                </form>
                ${chatList.length ? `
                  <div class="ai-chat-feed">
                    ${chatList.map(m => `<div class="ai-msg ${m.role === 'user' ? 'user-msg' : 'bot-msg'}">${esc(m.text)}</div>`).join('')}
                  </div>
                ` : `<div style="font-size:12px; color:var(--text-soft);">Выберите быстрый вопрос выше или введите свой — ответ строится на актуальных комиссиях, сроках и параметрах этой схемы.</div>`}
              </div>
            `;
          })()}
        </div>
      </section>
    `;

    bindSingleViewEvents(scheme, variant, eff, calc, nodes, steps);
    applySvgSimHighlights(steps[ui.simStep]);
    fitAllSvgTexts(document.getElementById('schemeSvg'));
  }

  function applySvgSimHighlights(step) {
    const svg = document.getElementById('schemeSvg');
    if (!svg || !step) return;
    svg.querySelectorAll('.node-group').forEach(g => {
      const id = g.dataset.node;
      g.classList.toggle('selected', id === ui.selectedNode && document.getElementById('nodeDrawer').classList.contains('open'));
      g.classList.toggle('sim-active', step.nodes.includes(id));
      g.classList.toggle('sim-error', Boolean(step.isErr && step.nodes.includes(id)));
    });
    svg.querySelectorAll('.flow-path').forEach(p => {
      const hit = step.paths.includes(p.id);
      p.classList.toggle('highlighted', hit);
      p.classList.toggle('flow-animated', hit);
    });
  }

  function bindSingleViewEvents(scheme, variant, eff, calc, nodes, steps) {
    const ov = getOv(scheme.id);

    const btnFav = document.getElementById('btnFavCurrent');
    if (btnFav) btnFav.addEventListener('click', () => { ov.fav = !ov.fav; saveStore(); renderAll(); });

    const btnCmp = document.getElementById('btnCmpCurrent');
    if (btnCmp) btnCmp.addEventListener('click', () => {
      if (!Array.isArray(store.compareIds)) store.compareIds = [];
      if (store.compareIds.includes(scheme.id)) {
        store.compareIds = store.compareIds.filter(x => x !== scheme.id);
      } else {
        if (store.compareIds.length >= 6) store.compareIds.shift();
        store.compareIds.push(scheme.id);
      }
      saveStore(); renderTopBarAndDrawer(); renderSingleView();
    });

    const btnHyp = document.getElementById('btnHypCurrent');
    if (btnHyp) btnHyp.addEventListener('click', () => {
      ov.isHypothesis = !eff.isHypothesis;
      if (ov.isHypothesis) ov.actualStatus = 'Гипотеза';
      else if (ov.actualStatus === 'Гипотеза') ov.actualStatus = scheme.actualStatus;
      saveStore(); renderAll();
    });

    const btnEditTog = document.getElementById('btnEditSchemeToggle');
    if (btnEditTog) btnEditTog.addEventListener('click', () => {
      ui.schemeEditOpen = !ui.schemeEditOpen;
      renderSingleView();
    });
    const btnCloseEd = document.getElementById('btnCloseSchemeEditor');
    if (btnCloseEd) btnCloseEd.addEventListener('click', () => {
      ui.schemeEditOpen = false;
      renderSingleView();
    });

    const collectSchemeEdits = () => {
      const titleVal = (document.getElementById('edTitle').value || '').trim();
      const jursVal = (document.getElementById('edJurs').value || '').split(',').map(s => s.trim()).filter(Boolean);
      const sumVal = (document.getElementById('edSummary').value || '').trim();
      const legVal = (document.getElementById('edLegalBasis').value || '').trim();
      const actVal = document.getElementById('edActualStatus').value;
      const tlVal = (document.getElementById('edTimeline').value || '').trim();
      const hypVal = document.getElementById('edIsHypothesis').checked;
      return {
        title: titleVal || eff.title,
        shortTitle: titleVal ? (titleVal.length > 34 ? titleVal.slice(0, 32) + '…' : titleVal) : eff.shortTitle,
        jurisdictions: jursVal.length ? jursVal : eff.jurisdictions,
        summary: sumVal,
        legalBasis: legVal,
        actualStatus: hypVal ? 'Гипотеза' : actVal,
        timelineSummary: tlVal,
        isHypothesis: hypVal
      };
    };

    const applySaveSchemeEdits = () => {
      const eObj = collectSchemeEdits();
      ov.title = eObj.title;
      ov.shortTitle = eObj.shortTitle;
      ov.jurisdictions = eObj.jurisdictions;
      ov.summary = eObj.summary;
      ov.legalBasis = eObj.legalBasis;
      ov.actualStatus = eObj.actualStatus;
      ov.isHypothesis = eObj.isHypothesis;
      if (eObj.timelineSummary) {
        const tlObj = ensureEditableTimeline(scheme);
        tlObj.summary = eObj.timelineSummary;
      }
      ui.schemeEditOpen = false;
      ui.activeTab = 'autoq';
      saveStore();
      renderAll();
      showSavedToast(`Сохранено: ${eObj.shortTitle}`);
    };

    const btnSaveEd = document.getElementById('btnSaveSchemeEdits');
    if (btnSaveEd) btnSaveEd.addEventListener('click', applySaveSchemeEdits);
    const edTitleInp = document.getElementById('edTitle');
    if (edTitleInp) edTitleInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); applySaveSchemeEdits(); }
    });

    const btnCreateEd = document.getElementById('btnCreateSchemeFromEdits');
    if (btnCreateEd) btnCreateEd.addEventListener('click', () => {
      const eObj = collectSchemeEdits();
      const created = createNewSchemeFromEdits(scheme, eff, eObj, null);
      ui.activeTab = 'autoq';
      renderAll();
      showSavedToast(`Создана новая схема: ${created.code}`);
    });

    const btnCardAutoQ = document.getElementById('btnCardAutoQ');
    if (btnCardAutoQ) btnCardAutoQ.addEventListener('click', () => {
      ui.activeTab = 'autoq';
      renderSingleView();
      document.getElementById('workspaceTabsCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const btnCardComm = document.getElementById('btnCardComments');
    if (btnCardComm) btnCardComm.addEventListener('click', () => openCommentsDrawer('Вся схема'));
    const btnCardSet = document.getElementById('btnCardSettings');
    if (btnCardSet) btnCardSet.addEventListener('click', openSettingsDrawer);

    // Inline Layer Filter
    const btnLF = document.getElementById('btnLayerFilter');
    if (btnLF) btnLF.addEventListener('click', (e) => {
      e.stopPropagation();
      ui.layerFilterOpen = !ui.layerFilterOpen;
      renderSingleView();
    });
    const btnCloseLF = document.getElementById('btnCloseLayerFilter');
    if (btnCloseLF) btnCloseLF.addEventListener('click', () => { ui.layerFilterOpen = false; renderSingleView(); });
    document.querySelectorAll('[data-flayer]').forEach(b => b.addEventListener('click', () => {
      ui.layers[b.dataset.flayer] = !ui.layers[b.dataset.flayer];
      persistSchemePref();
      renderSingleView();
    }));
    document.querySelectorAll('#flowLabelsMode [data-flmode]').forEach(b => b.addEventListener('click', () => {
      ui.showFlowLabels = b.dataset.flmode === 'full';
      renderSingleView();
    }));

    // Floating Design-System Tooltip on Flow Pins (hover or click)
    const stageEl = document.getElementById('schemeSvgStage');
    const tipEl = document.getElementById('flowTooltip');
    if (stageEl && tipEl) {
      const KIND_LABELS = {
        money: 'Движение денег · RUB',
        api: 'Технический обмен · API',
        kycapi: 'KYC + API · Сверка',
        contract: 'Документы и договоры',
        warn: 'Гипотеза · Не подтверждено',
        fee: 'Комиссия и экономика'
      };
      const showTip = (pinEl) => {
        const kind = pinEl.dataset.tipKind || 'money';
        const title = pinEl.dataset.tipTitle || '';
        const sub = pinEl.dataset.tipSub || '';
        const route = pinEl.dataset.tipRoute || '';
        tipEl.innerHTML = `
          <span class="ft-kicker ${esc(kind)}">${esc(KIND_LABELS[kind] || 'Поток')}</span>
          <div class="ft-title">${esc(title)}</div>
          ${sub ? `<div class="ft-sub">${esc(sub)}</div>` : ''}
          ${route ? `<div class="ft-route">${esc(route)}</div>` : ''}
        `;
        const stRect = stageEl.getBoundingClientRect();
        const pRect = pinEl.getBoundingClientRect();
        let left = (pRect.left - stRect.left) + pRect.width / 2 + stageEl.scrollLeft;
        const top = (pRect.top - stRect.top) + stageEl.scrollTop;
        const minL = 155, maxL = Math.max(minL, stageEl.scrollWidth - 155);
        left = Math.max(minL, Math.min(maxL, left));
        const flip = top < 185;
        tipEl.style.left = `${left}px`;
        tipEl.style.top = `${flip ? (top + pRect.height) : top}px`;
        tipEl.classList.toggle('flip-below', flip);
        tipEl.classList.add('visible');
        pinEl.classList.add('active-pin');
      };
      const hideTip = (pinEl) => {
        tipEl.classList.remove('visible');
        if (pinEl) pinEl.classList.remove('active-pin');
      };
      stageEl.querySelectorAll('.flow-pin').forEach(pin => {
        pin.addEventListener('mouseenter', () => showTip(pin));
        pin.addEventListener('mouseleave', () => hideTip(pin));
        pin.addEventListener('click', (e) => { e.stopPropagation(); showTip(pin); });
      });
      stageEl.addEventListener('click', () => hideTip());
    }

    // Editable Questions Tab Interactions (Add / Edit / Delete / On-Demand AI / Accept hides textarea)
    const qList = getSchemeQuestionsList(scheme, variant, eff, nodes, calc);
    const ensureAutoQ = () => { if (!ov.autoQReplies) ov.autoQReplies = {}; return ov.autoQReplies; };

    const btnTogAddQ = document.getElementById('btnToggleAddSchemeQ');
    if (btnTogAddQ) btnTogAddQ.addEventListener('click', () => {
      ui.addingQOpen = !ui.addingQOpen;
      renderSingleView();
      if (ui.addingQOpen) {
        const inp = document.getElementById('newSchemeQInput');
        if (inp) inp.focus();
      }
    });
    const btnCancelAddQ = document.getElementById('btnCancelAddSchemeQ');
    if (btnCancelAddQ) btnCancelAddQ.addEventListener('click', () => { ui.addingQOpen = false; renderSingleView(); });

    const addQForm = document.getElementById('addSchemeQForm');
    if (addQForm) addQForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const txt = (document.getElementById('newSchemeQInput').value || '').trim();
      if (!txt) return;
      const list = ensureEditableQuestions(scheme, variant, eff, nodes, calc);
      list.push({ id: 'sq_' + Date.now(), q: txt });
      ui.addingQOpen = false;
      saveStore(); renderSingleView();
      showSavedToast('Вопрос добавлен');
    });

    // Request AI answer on demand
    document.querySelectorAll('[data-aq-ask-ai]').forEach(b => b.addEventListener('click', () => {
      const qid = b.dataset.aqAskAi;
      const item = qList.find(x => x.id === qid);
      if (!item) return;
      ui.aiDrafts[`${scheme.id}:${qid}`] = computeAiAnswerForQuestion(item, scheme, variant, eff, nodes, calc);
      renderSingleView();
    }));
    document.querySelectorAll('[data-aq-close-ai]').forEach(b => b.addEventListener('click', () => {
      delete ui.aiDrafts[`${scheme.id}:${b.dataset.aqCloseAi}`];
      renderSingleView();
    }));
    document.querySelectorAll('[data-aq-use-ai]').forEach(b => b.addEventListener('click', () => {
      const qid = b.dataset.aqUseAi;
      const draft = ui.aiDrafts[`${scheme.id}:${qid}`];
      if (!draft) return;
      const map = ensureAutoQ();
      map[qid] = { answer: draft, status: 'Принят' };
      delete ui.aiDrafts[`${scheme.id}:${qid}`];
      saveStore(); renderSingleView();
      showSavedToast('Ответ принят');
    }));

    // Manual text input & Accept button
    document.querySelectorAll('[data-aq-text]').forEach(ta => ta.addEventListener('change', () => {
      const qid = ta.dataset.aqText;
      const map = ensureAutoQ();
      const prev = map[qid] || {};
      map[qid] = { answer: ta.value, status: prev.status || 'Ожидает' };
      saveStore();
    }));
    document.querySelectorAll('[data-aq-accept-manual]').forEach(b => b.addEventListener('click', () => {
      const qid = b.dataset.aqAcceptManual;
      const ta = document.querySelector(`[data-aq-text="${qid}"]`);
      const val = ta ? ta.value.trim() : ((eff.autoQReplies[qid] || {}).answer || '');
      const map = ensureAutoQ();
      map[qid] = { answer: val, status: 'Принят' };
      delete ui.aiDrafts[`${scheme.id}:${qid}`];
      saveStore(); renderSingleView();
      showSavedToast('Ответ принят');
    }));
    document.querySelectorAll('[data-aq-status]').forEach(sel => sel.addEventListener('change', () => {
      const qid = sel.dataset.aqStatus;
      const ta = document.querySelector(`[data-aq-text="${qid}"]`);
      const map = ensureAutoQ();
      const prev = map[qid] || {};
      map[qid] = { answer: ta ? ta.value : (prev.answer || ''), status: sel.value };
      saveStore(); renderSingleView();
    }));

    // Edit & Delete questions
    document.querySelectorAll('[data-aq-edit]').forEach(b => b.addEventListener('click', () => {
      ui.editingQId = b.dataset.aqEdit;
      renderSingleView();
      const inp = document.querySelector(`[data-aq-edit-inp="${ui.editingQId}"]`);
      if (inp) inp.focus();
    }));
    document.querySelectorAll('[data-aq-edit-cancel]').forEach(b => b.addEventListener('click', () => {
      ui.editingQId = null; renderSingleView();
    }));
    const commitQEdit = (qid) => {
      const inp = document.querySelector(`[data-aq-edit-inp="${qid}"]`);
      const val = inp ? inp.value.trim() : '';
      if (val) {
        const list = ensureEditableQuestions(scheme, variant, eff, nodes, calc);
        const found = list.find(x => x.id === qid);
        if (found) found.q = val;
        saveStore();
        showSavedToast('Вопрос обновлён');
      }
      ui.editingQId = null;
      renderSingleView();
    };
    document.querySelectorAll('[data-aq-edit-save]').forEach(b => b.addEventListener('click', () => commitQEdit(b.dataset.aqEditSave)));
    document.querySelectorAll('[data-aq-edit-inp]').forEach(inp => inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); commitQEdit(inp.dataset.aqEditInp); }
      if (e.key === 'Escape') { ui.editingQId = null; renderSingleView(); }
    }));
    document.querySelectorAll('[data-aq-del]').forEach(b => b.addEventListener('click', () => {
      const qid = b.dataset.aqDel;
      const list = ensureEditableQuestions(scheme, variant, eff, nodes, calc);
      const idx = list.findIndex(x => x.id === qid);
      if (idx >= 0) list.splice(idx, 1);
      if (ov.autoQReplies) delete ov.autoQReplies[qid];
      saveStore(); renderSingleView();
      showSavedToast('Вопрос удалён');
    }));

    const btnOpenQ = document.getElementById('btnOpenSchemeQuestions');
    if (btnOpenQ) btnOpenQ.addEventListener('click', () => {
      ui.qCtx = scheme.id;
      ui.qCat = 'all';
      store.viewMode = 'questions';
      saveStore(); renderAll();
    });

    // Compact Direction & ООО «Мост» controls right inside the card
    document.querySelectorAll('#cardDirSwitch [data-cdir]').forEach(b => b.addEventListener('click', () => {
      ui.direction = b.dataset.cdir; persistSchemePref(); renderSingleView();
    }));
    document.querySelectorAll('#cardMostSwitch [data-cmost]').forEach(b => b.addEventListener('click', () => {
      ui.mostMode = b.dataset.cmost; persistSchemePref(); renderSingleView();
    }));
    const mpSel = document.getElementById('cardMostPreset');
    if (mpSel) mpSel.addEventListener('change', () => {
      ui.mostPreset = mpSel.value; persistSchemePref(); renderSingleView();
    });

    const pillStatus = document.getElementById('pillStatus');
    if (pillStatus) pillStatus.addEventListener('click', () => { ui.schemeEditOpen = true; renderSingleView(); });

    const pillTl = document.getElementById('pillTimeline');
    if (pillTl) pillTl.addEventListener('click', () => {
      ui.activeTab = 'timeline';
      renderSingleView();
      document.getElementById('workspaceTabsCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const pillFees = document.getElementById('pillFees');
    if (pillFees) pillFees.addEventListener('click', () => {
      ui.activeTab = 'econ';
      renderSingleView();
      document.getElementById('workspaceTabsCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const btnRestore = document.getElementById('btnRestoreCurrent');
    if (btnRestore) btnRestore.addEventListener('click', () => { delete store.hidden[scheme.id]; saveStore(); renderAll(); });

    document.querySelectorAll('#variantSwitcher .seg-btn').forEach(b => b.addEventListener('click', () => {
      ui.variantIdx = Number(b.dataset.v);
      persistSchemePref();
      renderSingleView();
    }));

    // Node Click: 1st click focuses & dims others; 2nd click on the focused node opens the side drawer
    document.querySelectorAll('#schemeSvg .node-group').forEach(g => g.addEventListener('click', (e) => {
      e.stopPropagation();
      const nid = g.dataset.node;
      if (ui.focusedNode === nid) {
        ui.selectedNode = nid;
        ui.nodeEditMode = false;
        openNodeDrawer(nodes[nid] || nodes.partner);
      } else {
        ui.selectedNode = nid;
        ui.focusedNode = nid;
        ui.nodeEditMode = false;
        renderSingleView();
      }
    }));

    const btnOpenFoc = document.getElementById('btnOpenFocusedNode');
    if (btnOpenFoc) btnOpenFoc.addEventListener('click', () => {
      if (ui.focusedNode && nodes[ui.focusedNode]) {
        ui.selectedNode = ui.focusedNode;
        ui.nodeEditMode = false;
        openNodeDrawer(nodes[ui.focusedNode]);
      }
    });

    // Background click or "Show all nodes" clears Focus Dimming
    document.querySelectorAll('#schemeSvg .svg-bg-clear').forEach(bg => bg.addEventListener('click', () => {
      if (ui.focusedNode) {
        ui.focusedNode = null;
        renderSingleView();
      }
    }));
    const btnClearFocus = document.getElementById('btnClearFocus');
    if (btnClearFocus) btnClearFocus.addEventListener('click', () => {
      ui.focusedNode = null;
      renderSingleView();
    });

    document.getElementById('btnToggleSimPanel').addEventListener('click', () => {
      ui.simExpanded = !ui.simExpanded;
      if (ui.simExpanded && !ui.simTimer) startSim();
      renderSingleView();
    });

    if (ui.simExpanded) {
      document.querySelectorAll('#simScenarioSwitcher .seg-btn').forEach(b => b.addEventListener('click', () => {
        ui.simScenario = b.dataset.sc; ui.simStep = 0; renderSingleView();
      }));
      document.getElementById('btnSimPlay').addEventListener('click', () => {
        if (ui.simTimer) stopSim(); else startSim();
        renderSingleView();
      });
      document.getElementById('btnSimPrev').addEventListener('click', () => { stopSim(); ui.simStep = (ui.simStep - 1 + steps.length) % steps.length; renderSingleView(); });
      document.getElementById('btnSimNext').addEventListener('click', () => { stopSim(); ui.simStep = (ui.simStep + 1) % steps.length; renderSingleView(); });
      document.getElementById('btnSimReset').addEventListener('click', () => { stopSim(); ui.simStep = 0; renderSingleView(); });
      document.querySelectorAll('.sim-pill').forEach(b => b.addEventListener('click', () => { stopSim(); ui.simStep = Number(b.dataset.step); renderSingleView(); }));
      document.getElementById('simAmountInput').addEventListener('change', (e) => {
        ui.simAmount = Math.max(10000, Number(e.target.value) || 1000000); renderSingleView();
      });
    }

    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
      ui.activeTab = b.dataset.tab; renderSingleView();
    }));

    if (!ov.econ) ov.econ = {};
    document.querySelectorAll('#volPresets .chip').forEach(c => c.addEventListener('click', () => {
      ov.econ.dailyVolMln = Number(c.dataset.vol); saveStore(); renderSingleView();
    }));
    document.querySelectorAll('#daysSwitcher [data-days]').forEach(b => b.addEventListener('click', () => {
      ov.econ.workDays = Number(b.dataset.days); saveStore(); renderSingleView();
    }));
    document.querySelectorAll('input[data-ek]').forEach(inp => inp.addEventListener('change', () => {
      ov.econ[inp.dataset.ek] = Math.max(1, parseFloat(inp.value) || 1); saveStore(); renderSingleView();
    }));

    const btnAddFee = document.getElementById('btnAddFee');
    if (btnAddFee) btnAddFee.addEventListener('click', () => {
      const fees = ensureEditableFees(scheme);
      fees.push({ id: 'f_' + Date.now(), name: 'Новая комиссия', role: 'cost', type: 'pct', value: 0.10, status: 'Гипотеза', enabled: true });
      saveStore(); renderSingleView();
    });

    document.querySelectorAll('#feeList .fee-row').forEach(row => {
      const idx = Number(row.dataset.fidx);
      row.querySelectorAll('[data-fprop]').forEach(ctrl => {
        ctrl.addEventListener('change', () => {
          const fees = ensureEditableFees(scheme);
          const item = fees[idx];
          if (!item) return;
          const prop = ctrl.dataset.fprop;
          if (prop === 'enabled') item.enabled = ctrl.checked;
          else if (prop === 'value') item.value = Math.max(0, parseFloat(ctrl.value) || 0);
          else item[prop] = ctrl.value;
          saveStore(); renderSingleView();
        });
      });
      const delBtn = row.querySelector('[data-fdel]');
      if (delBtn) delBtn.addEventListener('click', () => {
        const fees = ensureEditableFees(scheme);
        fees.splice(idx, 1); saveStore(); renderSingleView();
      });
    });

    document.querySelectorAll('[data-quick-fee]').forEach(b => b.addEventListener('click', () => {
      const kind = b.dataset.quickFee;
      if (kind === 'reset') ov.feeItems = buildDefaultFees(scheme);
      else {
        const fees = ensureEditableFees(scheme);
        const presets = {
          most: { name: 'Агентский слой МОСТ', role: 'cost', type: 'pct', value: 0.05, status: 'Гипотеза' },
          out: { name: 'Обратный вывод в РФ', role: 'cost', type: 'pct', value: 0.15, status: 'Гипотеза' },
          sbp: { name: 'СБП / приёмный шлюз', role: 'cost', type: 'pct', value: 0.10, status: 'Предложение' }
        };
        fees.push(Object.assign({ id: 'f_' + Date.now(), enabled: true }, presets[kind]));
      }
      saveStore(); renderSingleView();
    }));

    const bindTl = (id, key, isNum) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        const tlObj = ensureEditableTimeline(scheme);
        tlObj[key] = isNum ? Math.max(0, parseInt(el.value, 10) || 0) : el.value.trim();
        saveStore(); renderAll();
      });
    };
    bindTl('tlSummary', 'summary', false);
    bindTl('tlTargetDate', 'targetDate', false);
    bindTl('tlBlocker', 'blocker', false);
    bindTl('tlContractW', 'contractW', true);
    bindTl('tlTechW', 'techW', true);
    bindTl('tlPilotW', 'pilotW', true);

    const btnApplyW = document.getElementById('btnApplyWeeksSum');
    if (btnApplyW) btnApplyW.addEventListener('click', () => {
      const tlObj = ensureEditableTimeline(scheme);
      const sum = (Number(tlObj.contractW) || 0) + (Number(tlObj.techW) || 0) + (Number(tlObj.pilotW) || 0);
      tlObj.summary = sum >= 16 ? `${Math.round(sum / 4)} мес. (${sum} нед.)` : `${sum} нед.`;
      saveStore(); renderAll();
    });

    const mO = document.getElementById('mgmtOwner');
    const mN = document.getElementById('mgmtNextStep');
    if (mO) mO.addEventListener('change', () => { ov.owner = mO.value; saveStore(); });
    if (mN) mN.addEventListener('change', () => { ov.nextStep = mN.value; saveStore(); });

    const btnBrief = document.getElementById('btnCopyAiBrief');
    if (btnBrief) btnBrief.addEventListener('click', () => {
      const mp = getMostPreset(ui.mostPreset);
      const feesTxt = eff.feeItems.filter(f => f.enabled).map(f => `- ${f.name}: ${f.value} (${f.type}, ${f.status})`).join('\n');
      const activeNodes = ui.mostMode === 'with'
        ? [nodes.client_rf, nodes.most_node, nodes.partner, nodes.client_kr, nodes.alfabroker]
        : [nodes.client_rf, nodes.partner, nodes.client_kr, nodes.alfabroker];
      const nodesTxt = activeNodes.map(n => `- ${n.title} [${n.type} · ${n.jurisdiction}]: ${n.routeFunction} (Основание: ${n.legalBasis})`).join('\n');
      const mostBlock = ui.mostMode === 'with'
        ? `- Режим Моста: Включён (Мост)\n- Тип Моста: ${nodes.most_node.title} · ${nodes.most_node.jurisdiction} · ${nodes.most_node.type}\n- Функция Моста: ${nodes.most_node.routeFunction}\n- Способ / основание Моста: ${nodes.most_node.method} | ${nodes.most_node.legalBasis}`
        : `- Режим Моста: Без Моста (прямой режим «Брокер»)\n- Тип Моста (выбранный профиль на будущее): ${mp.label}`;
      const brief = `Разбери схему ${scheme.code} «${eff.title}» (${cleanText(variant.label)}):\n- Направление: ${ui.direction === 'out' ? 'Обратный вывод (КР → РФ)' : 'Ввод (РФ → КР)'}\n${mostBlock}\n- Юрисдикции: ${eff.jurisdictions.join(' → ')}\n- Статус: ${eff.isHypothesis ? 'Гипотеза' : eff.actualStatus} / Решение: ${eff.decision}\n- Правовое основание маршрута: ${eff.legalBasis}\n- Оборот: ${eff.econ.dailyVolMln} млн ₽/д (ср. чек ${eff.econ.avgTicketK} тыс. ₽, ${eff.econ.workDays} дн.), себестоимость ${fmt(calc.effectiveCostPct, 2)}%\n\nУчастники маршрута:\n${nodesTxt}\n\nКомиссии:\n${feesTxt}\n\nПроверь юридические и комплаенс-риски (115-ФЗ, ЦБ РФ, НБКР) с учётом указанного типа Моста, корректность правовых оснований и как удержать/снизить ставку до 0,30%.`;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(brief).catch(() => {});
      ui.briefCopied = true; renderSingleView();
      showSavedToast('Бриф с типом Моста скопирован');
      setTimeout(() => { ui.briefCopied = false; if (store.viewMode === 'single') renderSingleView(); }, 2200);
    });

    // AI Consultant Lenses + Target 0.30% Simulation + Interactive Q&A
    document.querySelectorAll('#aiLensGrid [data-lens]').forEach(b => b.addEventListener('click', () => {
      ui.aiLens = b.dataset.lens; renderSingleView();
    }));

    const btnTarget = document.getElementById('btnAiTarget030');
    if (btnTarget) btnTarget.addEventListener('click', () => {
      const fees = ensureEditableFees(scheme);
      const pctCosts = fees.filter(f => f.enabled && f.role !== 'margin' && f.type === 'pct');
      const sumPct = pctCosts.reduce((a, f) => a + (Number(f.value) || 0), 0);
      if (sumPct > 0.28) {
        const k = 0.28 / sumPct;
        pctCosts.forEach(f => { f.value = Math.max(0.02, Number((f.value * k).toFixed(2))); });
        saveStore(); renderSingleView();
      }
    });

    const askAi = (text) => {
      const clean = (text || '').trim();
      if (!clean) return;
      if (!ui.aiChat[scheme.id]) ui.aiChat[scheme.id] = [];
      ui.aiChat[scheme.id].push({ role: 'user', text: clean });
      ui.aiChat[scheme.id].push({ role: 'bot', text: STAGE2.answerConsultantQuestion(clean, scheme, eff, calc, ui) });
      renderSingleView();
    };
    document.querySelectorAll('[data-aiq]').forEach(b => b.addEventListener('click', () => askAi(b.dataset.aiq)));
    const aiForm = document.getElementById('aiQuestionForm');
    if (aiForm) aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('aiQuestionInput');
      if (inp) askAi(inp.value);
    });
  }

  // ---------- Right Drawer 1: Unified Settings (Design System + Diagram Controls + Statuses) ----------
  function openSettingsDrawer() {
    closeDrawers();
    renderSettingsDrawer();
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('settingsDrawer').classList.add('open');
  }

  function renderSettingsDrawer() {
    const scheme = getScheme(store.activeSchemeId);
    const eff = getEffective(scheme);
    document.getElementById('settingsDrawerSub').textContent = `${scheme.code} · ${eff.shortTitle}`;

    const body = document.getElementById('settingsDrawerBody');
    body.innerHTML = `
      <!-- APPEARANCE SECTION: 3 Styles · 5 Palettes · 3 Fonts · Light/Dark -->
      <div class="drawer-section">
        <div class="drawer-label">Стиль интерфейса (3 системы)</div>
        <div class="segmented" style="width:100%;" id="setStyle">
          ${DESIGN_STYLES.map(s => `<button class="seg-btn ${store.style === s.id ? 'active' : ''}" style="flex:1;" data-style="${s.id}">${esc(s.name)}</button>`).join('')}
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">Цветовая схема (11 палитр · выпадающий список)</div>
        ${(() => {
          const curP = DESIGN_PALETTES.find(p => p.id === store.palette) || DESIGN_PALETTES[0];
          const grpOrder = [...new Set(DESIGN_PALETTES.map(p => p.grp))];
          return `
            <div class="pal-dropdown">
              <button type="button" class="pal-trigger" id="btnPalTrigger">
                <span style="display:flex; align-items:center; gap:9px; min-width:0;">
                  <span class="pal-dots">${curP.dots.map(c => `<i style="background:${c};"></i>`).join('')}</span>
                  <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(curP.name)}</span>
                </span>
                <span style="font-size:11px; color:var(--text-soft);">${ui.palMenuOpen ? '▲' : '▼'}</span>
              </button>
              <div class="pal-menu ${ui.palMenuOpen ? '' : 'hidden'}" id="setPalette">
                ${grpOrder.map(g => `
                  <div class="pal-group-title">${esc(g)}</div>
                  ${DESIGN_PALETTES.filter(p => p.grp === g).map(p => `
                    <button type="button" class="pal-opt ${store.palette === p.id ? 'active' : ''}" data-pal="${p.id}">
                      <span>${esc(p.name)}</span>
                      <span class="pal-dots">${p.dots.map(c => `<i style="background:${c};"></i>`).join('')}</span>
                    </button>
                  `).join('')}
                `).join('')}
              </div>
            </div>
          `;
        })()}
      </div>

      <div class="drawer-section">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <div class="drawer-label">Тема</div>
            <div class="segmented" style="width:100%;" id="setTheme">
              <button class="seg-btn ${store.theme === 'light' ? 'active' : ''}" style="flex:1;" data-th="light">${ico('sun', 13)} Светлая</button>
              <button class="seg-btn ${store.theme === 'dark' ? 'active' : ''}" style="flex:1;" data-th="dark">${ico('moon', 13)} Тёмная</button>
            </div>
          </div>
          <div>
            <div class="drawer-label">Шрифт (3)</div>
            <select id="setFont" class="fee-select" style="padding:7px 9px;">
              ${DESIGN_FONTS.map(f => `<option value="${f.id}" ${store.font === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">Статусы и решение</div>
        <div class="field-stack" style="border:none; padding:0; margin:0;">
          <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border-radius:10px; border:1px solid ${eff.isHypothesis ? 'var(--violet-border)' : 'var(--border)'}; background:${eff.isHypothesis ? 'var(--violet-soft)' : 'var(--surface-subtle)'}; cursor:pointer;">
            <span style="display:inline-flex; align-items:center; gap:7px; font-size:12.5px; font-weight:700; color:${eff.isHypothesis ? 'var(--violet)' : 'var(--heading)'};">${ico('flask', 14)} Статус «Гипотеза»</span>
            <input type="checkbox" id="setHypothesisCb" ${eff.isHypothesis ? 'checked' : ''} />
          </label>
          <div>
            <label style="font-size:11.5px; color:var(--text-soft);">А. Готовность проработки</label>
            <select id="setReadiness">${STATUS_OPTS.readiness.map(o => `<option ${o === eff.readiness ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
          </div>
          <div>
            <label style="font-size:11.5px; color:var(--text-soft);">Б. Фактическое состояние</label>
            <select id="setActual">${STATUS_OPTS.actualStatus.map(o => `<option ${o === eff.actualStatus ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
          </div>
          <div>
            <label style="font-size:11.5px; color:var(--text-soft);">В. Управленческое решение</label>
            <select id="setDecision">${STATUS_OPTS.decision.map(o => `<option ${o === eff.decision ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>
          </div>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">Быстрый срок реализации (шапочно)</div>
        <input id="setQuickTl" class="fee-input" value="${esc(eff.timeline.summary)}" placeholder="например: 4–6 нед." />
      </div>

      <div class="drawer-section internal-only">
        <div class="drawer-label">Действия со схемой</div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button class="btn" id="setHideBtn" style="justify-content:center;">${ico('eyeOff', 14)} Временно скрыть эту схему</button>
          <button class="btn rose" id="setResetBtn" style="justify-content:center;">${ico('rotate', 14)} Сбросить правки этой схемы</button>
          ${scheme.isCustom ? `<button class="btn rose" id="setDeleteCustomBtn" style="justify-content:center;">${ico('x', 14)} Удалить пользовательскую схему</button>` : ''}
        </div>
      </div>
    `;

    // Bind Appearance Switchers
    body.querySelectorAll('#setStyle [data-style]').forEach(b => b.addEventListener('click', () => {
      store.style = b.dataset.style; saveStore(); renderAll(); renderSettingsDrawer();
    }));
    const palTrig = document.getElementById('btnPalTrigger');
    if (palTrig) palTrig.addEventListener('click', () => {
      ui.palMenuOpen = !ui.palMenuOpen; renderSettingsDrawer();
    });
    body.querySelectorAll('#setPalette [data-pal]').forEach(b => b.addEventListener('click', () => {
      store.palette = b.dataset.pal; ui.palMenuOpen = false; saveStore(); renderAll(); renderSettingsDrawer();
    }));
    body.querySelectorAll('#setTheme [data-th]').forEach(b => b.addEventListener('click', () => {
      store.theme = b.dataset.th; saveStore(); renderAll(); renderSettingsDrawer();
    }));
    document.getElementById('setFont').addEventListener('change', (e) => {
      store.font = e.target.value; saveStore(); renderAll();
    });

    // Bind Diagram & Status Controls
    const ov = getOv(scheme.id);
    body.querySelectorAll('#setDir [data-dir]').forEach(b => b.addEventListener('click', () => {
      ui.direction = b.dataset.dir; persistSchemePref(); renderSettingsDrawer(); renderSingleView();
    }));
    body.querySelectorAll('#setMost [data-most]').forEach(b => b.addEventListener('click', () => {
      ui.mostMode = b.dataset.most; persistSchemePref(); renderSettingsDrawer(); renderSingleView();
    }));
    body.querySelectorAll('#setLayers [data-layer]').forEach(b => b.addEventListener('click', () => {
      ui.layers[b.dataset.layer] = !ui.layers[b.dataset.layer]; persistSchemePref(); renderSettingsDrawer(); renderSingleView();
    }));
    const sHyp = document.getElementById('setHypothesisCb');
    if (sHyp) sHyp.addEventListener('change', () => {
      ov.isHypothesis = sHyp.checked;
      if (ov.isHypothesis) ov.actualStatus = 'Гипотеза';
      else if (ov.actualStatus === 'Гипотеза') ov.actualStatus = scheme.actualStatus;
      saveStore(); renderSettingsDrawer(); renderAll();
    });
    const sR = document.getElementById('setReadiness');
    const sA = document.getElementById('setActual');
    const sD = document.getElementById('setDecision');
    if (sR) sR.addEventListener('change', () => { ov.readiness = sR.value; saveStore(); renderAll(); });
    if (sA) sA.addEventListener('change', () => { ov.actualStatus = sA.value; saveStore(); renderAll(); });
    if (sD) sD.addEventListener('change', () => { ov.decision = sD.value; saveStore(); renderAll(); });

    const sTl = document.getElementById('setQuickTl');
    if (sTl) sTl.addEventListener('change', () => {
      const tlObj = ensureEditableTimeline(scheme); tlObj.summary = sTl.value.trim(); saveStore(); renderAll();
    });

    const hideBtn = document.getElementById('setHideBtn');
    if (hideBtn) hideBtn.addEventListener('click', () => { closeDrawers(); openHideModal(scheme.id); });

    const resetBtn = document.getElementById('setResetBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      delete store.overrides[scheme.id]; saveStore(); renderSettingsDrawer(); renderAll();
    });

    const delCustomBtn = document.getElementById('setDeleteCustomBtn');
    if (delCustomBtn) delCustomBtn.addEventListener('click', () => {
      store.customSchemes = (store.customSchemes || []).filter(x => x.id !== scheme.id);
      store.activeSchemeId = 's01';
      saveStore(); closeDrawers(); renderAll();
    });
  }

  // ---------- Right Drawer 2: On-Demand Editable Node Inspector ----------
  function openNodeDrawer(node) {
    closeDrawers(true);
    const scheme = getScheme(store.activeSchemeId);
    const eff = getEffective(scheme);
    document.getElementById('nodeDrawerTitle').textContent = node.title;
    document.getElementById('nodeDrawerSub').textContent = `${node.type} · ${node.jurisdiction}`;
    const body = document.getElementById('nodeDrawerBody');

    if (ui.nodeEditMode) {
      body.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px;">
          <strong style="font-size:13px; color:var(--heading);">Редактирование участника</strong>
          <button class="btn sm" id="btnCancelNodeEdit">← К просмотру</button>
        </div>
        <div class="field-stack" style="border:none; padding:0; margin:0 0 14px;">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <div class="editor-field">
              <label>Тип участника</label>
              <input id="neType" type="text" list="entityTypesList" value="${esc(node.type)}" placeholder="Техпартнёр / Брокер / Банк..." />
              <datalist id="entityTypesList">${ENTITY_TYPE_SUGGESTIONS.map(t => `<option value="${esc(t)}">`).join('')}</datalist>
            </div>
            <div class="editor-field">
              <label>Юрисдикция</label>
              <input id="neJur" type="text" list="entityJursList" value="${esc(node.jurisdiction)}" placeholder="РФ / Кыргызстан..." />
              <datalist id="entityJursList">${JURISDICTION_SUGGESTIONS.map(j => `<option value="${esc(j)}">`).join('')}</datalist>
            </div>
          </div>
          <div class="editor-field">
            <label>Название / ФИО</label>
            <input id="neTitle" type="text" value="${esc(node.title)}" placeholder="ООО «Мост» / ОсОО «АльфаБрокер»" />
          </div>
          <div class="editor-field">
            <label>Функция в маршруте (что делает)</label>
            <textarea id="neFunc">${esc(node.routeFunction)}</textarea>
          </div>
          <div class="editor-field">
            <label>Каким способом / канал</label>
            <input id="neMethod" type="text" value="${esc(node.method)}" />
          </div>
          <div class="editor-field">
            <label>Правовое основание</label>
            <input id="neLegal" type="text" value="${esc(node.legalBasis)}" />
          </div>
          <div class="editor-field">
            <label>Комиссия / экономика</label>
            <input id="neFee" type="text" value="${esc(node.meta.fee || '')}" />
          </div>
          <div class="editor-field">
            <label>Вопросы к решению</label>
            <textarea id="neOpenQ">${esc(node.meta.openQuestions || '')}</textarea>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px; padding-top:10px; border-top:1px solid var(--border);">
          <button class="btn primary" id="btnSaveNodeCurrent" style="justify-content:center;">${ico('check', 14)} Сохранить в текущей схеме</button>
          <button class="btn amber" id="btnCreateSchemeFromNode" style="justify-content:center;">${ico('plus', 14)} Создать новую схему с этой правкой</button>
        </div>
      `;

      const collectPatch = () => ({
        type: (document.getElementById('neType').value || '').trim() || node.type,
        jurisdiction: (document.getElementById('neJur').value || '').trim() || node.jurisdiction,
        title: (document.getElementById('neTitle').value || '').trim() || node.title,
        routeFunction: (document.getElementById('neFunc').value || '').trim() || node.routeFunction,
        method: (document.getElementById('neMethod').value || '').trim() || node.method,
        legalBasis: (document.getElementById('neLegal').value || '').trim() || node.legalBasis,
        fee: (document.getElementById('neFee').value || '').trim(),
        openQuestions: (document.getElementById('neOpenQ').value || '').trim()
      });

      document.getElementById('btnCancelNodeEdit').addEventListener('click', () => {
        ui.nodeEditMode = false;
        openNodeDrawer(node);
      });
      const saveNodeNow = () => {
        const ov = getOv(scheme.id);
        if (!ov.nodeOverrides) ov.nodeOverrides = {};
        const patch = collectPatch();
        ov.nodeOverrides[node.id] = patch;
        ui.nodeEditMode = false;
        saveStore();
        closeDrawers();
        renderAll();
        showSavedToast(`Узел сохранён: ${patch.title}`);
      };
      document.getElementById('btnSaveNodeCurrent').addEventListener('click', saveNodeNow);
      const neTitleInp = document.getElementById('neTitle');
      if (neTitleInp) neTitleInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); saveNodeNow(); }
      });
      document.getElementById('btnCreateSchemeFromNode').addEventListener('click', () => {
        const patch = collectPatch();
        const created = createNewSchemeFromEdits(scheme, eff, null, { nodeId: node.id, patch });
        closeDrawers();
        renderAll();
        showSavedToast(`Создана новая схема: ${created.code}`);
      });
    } else {
      body.innerHTML = `
        <div style="margin-bottom:14px; display:flex; justify-content:space-between; gap:8px;">
          <button class="btn sm" id="btnStartNodeEdit">${ico('edit', 13)} Редактировать узел</button>
          <button class="btn primary sm" id="btnCommentFromNode">${ico('message', 13)} Комментарий</button>
        </div>
        <div class="node-meta-grid">
          <div class="meta-tile"><label>Тип · Юрисдикция</label><div><strong>${esc(node.type)}</strong> · ${esc(node.jurisdiction)}</div></div>
          <div class="meta-tile"><label>Название / ФИО</label><div><strong>${esc(node.title)}</strong></div></div>
          <div class="meta-tile"><label>Функция в маршруте</label><div>${esc(node.routeFunction)}</div></div>
          <div class="meta-tile"><label>Каким способом</label><div>${esc(node.method)}</div></div>
          <div class="meta-tile"><label>Правовое основание</label><div>${esc(node.legalBasis)}</div></div>
          <div class="meta-tile"><label>Входящие / исходящие деньги</label><div>Вход: ${esc(node.meta.moneyIn)}<br/>Выход: ${esc(node.meta.moneyOut)}</div></div>
          <div class="meta-tile"><label>Комиссия / экономика</label><div>${esc(node.meta.fee)}</div></div>
          <div class="meta-tile" style="border-color:var(--amber-border);"><label style="color:var(--amber);">Вопросы к решению</label><div>${esc(node.meta.openQuestions)}</div></div>
        </div>
      `;
      document.getElementById('btnStartNodeEdit').addEventListener('click', () => {
        ui.nodeEditMode = true;
        openNodeDrawer(node);
      });
      const btnC = document.getElementById('btnCommentFromNode');
      if (btnC) btnC.addEventListener('click', () => openCommentsDrawer(node.title));
    }

    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('nodeDrawer').classList.add('open');
  }

  // ---------- Render Overview Grid (Simplified Cards + 2-Row Metrics + Icon Actions) ----------
  function renderOverview() {
    const all = getAllSchemes();
    const q = (store.searchQuery || '').toLowerCase();
    const list = all.filter(s => {
      const eff = getEffective(s);
      if (!store.showHidden && isHidden(s.id)) return false;
      if (store.groupFilter !== 'all' && s.group !== store.groupFilter) return false;
      if (q && !(eff.title + ' ' + s.code + ' ' + eff.summary + ' ' + eff.jurisdictions.join(' ')).toLowerCase().includes(q)) return false;
      return true;
    });
    const ovGroups = (store.customSchemes || []).length
      ? GROUPS.concat([{ id: 'custom', label: `Новые (${store.customSchemes.length})` }])
      : GROUPS;

    const el = document.getElementById('viewOverview');
    el.innerHTML = `
      <div style="margin-bottom:18px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:12px;">
        <div>
          <h1 style="margin:0 0 4px; font-family:var(--font-heading); font-size:var(--h1-size); font-weight:var(--h1-weight); color:var(--heading);">Карта маршрутов 2027 (${all.length} схем)</h1>
          <p style="margin:0; font-size:13.5px; color:var(--desc-color);">Кликните на карточку для открытия схемы на весь экран или добавьте новый маршрут.</p>
        </div>
        <button class="btn primary sm" id="btnOvOpenBuilder">${ico('plus', 13)} Добавить маршрут</button>
      </div>

      <div class="overview-toolbar">
        <div class="segmented">
          ${ovGroups.map(g => `<button class="seg-btn ${store.groupFilter === g.id ? 'active' : ''}" data-grp="${g.id}">${esc(cleanText(g.label))}</button>`).join('')}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
          <input id="overviewSearch" class="search-input" value="${esc(store.searchQuery)}" placeholder="Поиск по банку, Paygine, стране..." />
          <label style="font-size:13px; color:var(--text-muted); display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
            <input type="checkbox" id="ovShowHidden" ${store.showHidden ? 'checked' : ''} /> Показать скрытые (${getHiddenCount()})
          </label>
        </div>
      </div>

      <div class="schemes-grid">
        ${list.map(s => {
          const eff = getEffective(s);
          const calc = calcEcon(eff.econ, eff.feeItems);
          const hid = store.hidden[s.id];
          const openC = getOpenUserCommentCount(s.id);
          const inCmp = (store.compareIds || []).includes(s.id);
          return `
            <div class="scheme-card ${hid ? 'is-hidden-card' : ''}" data-open-id="${s.id}" style="${eff.isHypothesis ? 'border-style:dashed;' : ''}">
              <div>
                <div class="badge-row" style="justify-content:space-between; margin-bottom:6px;">
                  <div class="badge-row">
                    <span class="badge mono">${esc(s.code)}</span>
                    ${eff.isHypothesis ? `<span class="badge violet">${ico('flask', 11)} Гипотеза</span>` : `<span class="badge ${eff.decision === 'Приоритет №1' ? 'green' : (eff.decision === 'Исключить' ? 'rose' : 'amber')}">${esc(eff.decision)}</span>`}
                  </div>
                  <div class="card-icon-bar">
                    <button class="icon-action ${eff.fav ? 'is-fav' : ''}" style="min-width:28px; height:28px; padding:0;" data-ov-fav="${s.id}" title="В избранное">${ico('star', 13)}</button>
                    <button class="icon-action ${inCmp ? 'is-cmp' : ''}" style="min-width:28px; height:28px; padding:0;" data-ov-cmp="${s.id}" title="${inCmp ? 'В сравнении' : 'Добавить к сравнению'}">${ico('compare', 13)}</button>
                    <button class="icon-action" style="min-width:28px; height:28px; padding:0;" data-ov-q="${s.id}" title="Вопросы по схеме">${ico('help', 13)}</button>
                  </div>
                </div>
                <h3>${esc(eff.title)}</h3>
                <p>${esc(eff.summary)}</p>
                <div class="kpi-two-row" style="margin-top:12px;">
                  <div class="kpi-mini" style="cursor:default;">
                    <span class="km-top">Статус</span>
                    <span class="km-val" style="font-size:12px; overflow:hidden; text-overflow:ellipsis; max-width:165px;">${esc(eff.isHypothesis ? 'Гипотеза' : eff.actualStatus)}</span>
                  </div>
                  <div class="kpi-mini ${calc.effectiveCostPct <= 0.32 ? 'accent-green' : 'accent-amber'}" style="cursor:default;">
                    <span class="km-top">Ставка</span>
                    <span class="km-val mono" style="font-size:12px;">${fmt(calc.effectiveCostPct, 2)}%</span>
                  </div>
                </div>
                ${hid ? `<div style="margin-top:8px; font-size:12px; color:var(--amber); font-weight:600;">Скрыта: ${esc(formatHideLabel(hid))}</div>` : ''}
              </div>
              <div class="scheme-card-foot">
                <span>${esc(eff.jurisdictions.join(' → '))}${openC ? ` · ${openC} комм.` : ''}</span>
                <div style="display:flex; gap:6px;">
                  ${hid
                    ? `<button class="btn sm primary" data-restore-id="${s.id}">Восстановить</button>`
                    : `<button class="btn sm icon" data-hide-id="${s.id}" title="Скрыть временно">${ico('eyeOff', 13)}</button>`}
                  <button class="btn sm primary" data-open-btn="${s.id}">Открыть →</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const ovB = document.getElementById('btnOvOpenBuilder');
    if (ovB) ovB.addEventListener('click', () => { store.viewMode = 'builder'; saveStore(); renderAll(); });
    el.querySelectorAll('[data-grp]').forEach(b => b.addEventListener('click', () => { store.groupFilter = b.dataset.grp; saveStore(); renderOverview(); }));
    document.getElementById('overviewSearch').addEventListener('input', (e) => { store.searchQuery = e.target.value; renderOverview(); });
    document.getElementById('ovShowHidden').addEventListener('change', (e) => { store.showHidden = e.target.checked; saveStore(); renderAll(); });
    el.querySelectorAll('[data-ov-fav]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const ov = getOv(b.dataset.ovFav); ov.fav = !ov.fav; saveStore(); renderOverview();
    }));
    el.querySelectorAll('[data-ov-cmp]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = b.dataset.ovCmp;
      if (!Array.isArray(store.compareIds)) store.compareIds = [];
      if (store.compareIds.includes(id)) store.compareIds = store.compareIds.filter(x => x !== id);
      else { if (store.compareIds.length >= 6) store.compareIds.shift(); store.compareIds.push(id); }
      saveStore(); renderTopBarAndDrawer(); renderOverview();
    }));
    el.querySelectorAll('[data-ov-q]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      ui.activeTab = 'autoq';
      selectScheme(b.dataset.ovQ, true);
    }));
    el.querySelectorAll('[data-hide-id]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); openHideModal(b.dataset.hideId); }));
    el.querySelectorAll('[data-restore-id]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); delete store.hidden[b.dataset.restoreId]; saveStore(); renderAll(); }));
    el.querySelectorAll('.scheme-card').forEach(card => card.addEventListener('click', () => { selectScheme(card.dataset.openId, true); }));
  }

  // ---------- Render Top Bar & Left Quick Drawer ----------
  function renderTopBarAndDrawer() {
    cleanExpiredHides();
    const visible = getVisibleSchemes();
    const hiddenCount = getHiddenCount();
    const cur = getScheme(store.activeSchemeId);
    const curEff = getEffective(cur);
    const idx = visible.findIndex(s => s.id === cur.id);

    document.getElementById('topVisibleCount').textContent = visible.length;
    document.getElementById('topHiddenCount').textContent = hiddenCount;
    document.getElementById('topHiddenBadge').classList.toggle('hidden', hiddenCount === 0);
    document.getElementById('drawerHiddenCount').textContent = hiddenCount;
    document.getElementById('drawerShowHidden').checked = store.showHidden;

    document.getElementById('stepperTitle').textContent = `${cur.code} · ${curEff.shortTitle}`;
    document.getElementById('stepperPos').textContent = idx >= 0 ? `${idx + 1} / ${visible.length}` : 'Скрыта';
    document.getElementById('topCommentCount').textContent = getOpenUserCommentCount(cur.id);

    const cmpCount = (store.compareIds || []).length;
    const cmpPill = document.getElementById('topCmpCount');
    if (cmpPill) {
      cmpPill.textContent = cmpCount;
      cmpPill.classList.toggle('hidden', cmpCount === 0);
    }

    document.getElementById('btnOverview').classList.toggle('active-toggle', store.viewMode === 'overview');
    document.getElementById('btnBuilder').classList.toggle('active-toggle', store.viewMode === 'builder');
    document.getElementById('btnQuestions').classList.toggle('active-toggle', store.viewMode === 'questions');
    document.getElementById('btnRevisions').classList.toggle('active-toggle', store.viewMode === 'revisions');
    document.getElementById('btnCompare').classList.toggle('active-toggle', store.viewMode === 'compare');

    const totalOpenRev = getAllSchemes().reduce((acc, s) => acc + getOpenUserCommentCount(s.id), 0);
    const revPill = document.getElementById('topRevCount');
    if (revPill) {
      revPill.textContent = totalOpenRev;
      revPill.classList.toggle('hidden', totalOpenRev === 0);
    }

    const dq = (document.getElementById('drawerSearch').value || '').toLowerCase();
    const listHtml = getAllSchemes().filter(s => {
      const se = getEffective(s);
      if (!store.showHidden && isHidden(s.id)) return false;
      if (dq && !(s.code + ' ' + se.title + ' ' + se.jurisdictions.join(' ')).toLowerCase().includes(dq)) return false;
      return true;
    }).map(s => {
      const eff = getEffective(s);
      const calc = calcEcon(eff.econ, eff.feeItems);
      const hid = isHidden(s.id);
      const openC = getOpenUserCommentCount(s.id);
      return `
        <div class="drawer-item ${s.id === store.activeSchemeId ? 'active' : ''}" data-pick="${s.id}" style="${hid ? 'opacity:0.65; border-style:dashed;' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <strong style="font-size:13px; color:var(--heading);">${esc(s.code)} · ${esc(eff.shortTitle)}</strong>
            <span class="badge mono" style="font-size:11px;">${fmt(calc.effectiveCostPct, 2)}%</span>
          </div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px; display:flex; justify-content:space-between;">
            <span>${esc(eff.timeline.summary)} · ${esc(eff.decision)}</span>
            <span>${openC ? `${openC} комм.` : ''}${hid ? ' · скрыта' : ''}</span>
          </div>
        </div>
      `;
    }).join('');
    const dEl = document.getElementById('drawerSchemeList');
    dEl.innerHTML = listHtml || '<div style="font-size:13px; color:var(--text-muted);">Ничего не найдено</div>';
    dEl.querySelectorAll('[data-pick]').forEach(it => it.addEventListener('click', () => { selectScheme(it.dataset.pick, true); closeDrawers(); }));
  }

  // ---------- Comments Drawer ----------
  function openCommentsDrawer(preselectTarget) {
    closeDrawers();
    const scheme = getScheme(store.activeSchemeId);
    const eff = getEffective(scheme);
    const variant = scheme.variants[ui.variantIdx] || scheme.variants[0];
    const calc = calcEcon(eff.econ, eff.feeItems);
    const nodes = buildNodes(scheme, variant, eff, calc);
    document.getElementById('commentsDrawerSub').textContent = `${scheme.code} · ${eff.shortTitle}`;

    const targetSel = document.getElementById('cTargetNode');
    const opts = ['Вся схема', nodes.client_rf.title, nodes.partner.title, nodes.client_kr.title, nodes.alfabroker.title]
      .concat(ui.mostMode === 'with' ? [nodes.most_node.title] : [])
      .concat(['Стрелка: Ввод RUB', 'Стрелка: РФ → КР', 'Стрелка: Транзит в Брокер']);
    targetSel.innerHTML = opts.map(o => `<option value="${esc(o)}" ${o === preselectTarget ? 'selected' : ''}>Привязка: ${esc(o)}</option>`).join('');

    renderCommentsList();
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('commentsDrawer').classList.add('open');
  }

  function renderCommentsList() {
    const id = store.activeSchemeId;
    const onlyOpen = document.getElementById('filterOpenComments').checked;
    const showHid = document.getElementById('showHiddenComments').checked;
    const all = getSchemeComments(id).filter(c => {
      if (!showHid && c.hidden) return false;
      if (onlyOpen && !c.isAi && ['Выполнен', 'Отклонён'].includes(c.status)) return false;
      return true;
    });

    const listEl = document.getElementById('commentsList');
    listEl.innerHTML = all.map(c => `
      <div class="comment-card ${c.isAi ? 'ai-comment' : ''} ${c.hidden ? 'hidden-comment' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
          <span class="badge ${c.isAi ? 'green' : 'neutral'}" style="font-size:11px;">${esc(c.type)} · ${esc(c.author)}</span>
          <span style="font-size:11px; color:var(--text-soft);">${esc(c.createdAt)}</span>
        </div>
        <div style="font-size:11.5px; color:var(--text-soft); margin-bottom:5px;">Узел: <strong>${esc(c.target)}</strong>${c.owner ? ` · Отв.: ${esc(c.owner)}` : ''}${c.due ? ` · Срок: ${esc(c.due)}` : ''}</div>
        <div style="font-size:13px; line-height:1.5;">${esc(c.text)}</div>
        ${c.isAi ? '' : `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; margin-top:9px; padding-top:9px; border-top:1px solid var(--border);">
            <select data-cstatus="${c.id}" style="padding:4px 7px; border-radius:7px; border:1px solid var(--border); background:var(--surface); color:var(--text); font-size:12px;">
              ${['Новый', 'Требует обсуждения', 'Принят в работу', 'На доработке', 'Выполнен', 'Отклонён', 'Отложен'].map(st => `<option ${st === c.status ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
            <div style="display:flex; gap:5px;">
              <button class="btn sm" data-cdone="${c.id}">${c.status === 'Выполнен' ? 'Вернуть' : 'Готово'}</button>
              <button class="btn sm" data-chide="${c.id}">${c.hidden ? 'Показать' : 'Скрыть'}</button>
            </div>
          </div>
        `}
      </div>
    `).join('');

    listEl.querySelectorAll('[data-cstatus]').forEach(sel => sel.addEventListener('change', () => {
      const item = (store.comments[id] || []).find(x => x.id === sel.dataset.cstatus);
      if (item) { item.status = sel.value; saveStore(); renderCommentsList(); renderTopBarAndDrawer(); }
    }));
    listEl.querySelectorAll('[data-cdone]').forEach(b => b.addEventListener('click', () => {
      const item = (store.comments[id] || []).find(x => x.id === b.dataset.cdone);
      if (item) { item.status = item.status === 'Выполнен' ? 'Новый' : 'Выполнен'; saveStore(); renderCommentsList(); renderTopBarAndDrawer(); }
    }));
    listEl.querySelectorAll('[data-chide]').forEach(b => b.addEventListener('click', () => {
      const item = (store.comments[id] || []).find(x => x.id === b.dataset.chide);
      if (item) { item.hidden = !item.hidden; saveStore(); renderCommentsList(); renderTopBarAndDrawer(); }
    }));
  }

  // ---------- Temporary Hide Modal ----------
  function formatHideLabel(rec) {
    if (!rec) return '';
    if (rec.mode === 'session') return 'до конца обсуждения';
    if (rec.mode === 'manual') return 'до ручного восстановления';
    if (rec.untilTs) return 'до ' + new Date(rec.untilTs).toLocaleDateString('ru-RU');
    return 'временно';
  }
  function openHideModal(schemeId) {
    ui.hideTargetId = schemeId;
    const s = getScheme(schemeId);
    const se = getEffective(s);
    document.getElementById('hideModalSub').textContent = `Схема «${s.code} · ${se.title}» исчезнет из основного списка, но сохранит все комментарии, комиссии, сроки и статусы в разделе «Скрытые».`;
    document.getElementById('hideReason').value = '';
    document.getElementById('hideModal').classList.add('open');
  }

  // ---------- Executive One-Page Builder ----------
  function buildOnePageHtml() {
    const scheme = getScheme(store.activeSchemeId);
    const eff = getEffective(scheme);
    const variant = scheme.variants[ui.variantIdx] || scheme.variants[0];
    const calc = calcEcon(eff.econ, eff.feeItems);
    const today = new Date().toLocaleDateString('ru-RU');

    const svgOrig = document.getElementById('schemeSvg');
    let svgOut = '';
    if (svgOrig) {
      const clone = svgOrig.cloneNode(true);
      clone.removeAttribute('id');
      clone.setAttribute('style', 'width:100%; height:auto; display:block; min-width:0;');
      clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
      clone.querySelectorAll('[filter]').forEach(n => n.removeAttribute('filter'));
      clone.querySelectorAll('.flow-path').forEach(p => p.classList.remove('highlighted', 'flow-animated'));
      clone.querySelectorAll('.node-group').forEach(g => g.classList.remove('selected', 'focused', 'sim-active', 'sim-error'));
      svgOut = clone.outerHTML;
    }

    return `
      <div class="onepage-sheet">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; border-bottom:2px solid #0f172a; padding-bottom:10px; margin-bottom:12px;">
          <div>
            <div style="font-size:10px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:#2c4a61;">Executive One-Pager · Стратегическая архитектура 2027 · ${esc(scheme.code)}</div>
            <div style="font-size:18px; font-weight:700; margin-top:2px;">${esc(eff.title)} — ${esc(cleanText(variant.label))}</div>
            <div style="font-size:11.5px; color:#475569; margin-top:3px;">${esc(eff.summary)}</div>
          </div>
          <div style="text-align:right; font-size:10.5px; color:#475569; white-space:nowrap;">
            <div style="font-weight:700; color:#0f172a;">Партнёрская версия</div>
            <div>Дата: ${today}</div>
            <div>Срок запуска: <strong>${esc(eff.timeline.summary)}</strong></div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:12px;">
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; background:#f8fafc;">
            <div style="font-size:9.5px; font-weight:700; text-transform:uppercase; color:#475569;">Расчётный оборот</div>
            <div style="font-size:15px; font-weight:800; color:#2c4a61; margin-top:2px;">${fmt(eff.econ.dailyVolMln)} млн ₽/д</div>
            <div style="font-size:10px; color:#64748b;">${fmtRub(calc.volMon)}/мес (${eff.econ.workDays} дн.)</div>
          </div>
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; background:#f8fafc;">
            <div style="font-size:9.5px; font-weight:700; text-transform:uppercase; color:#475569;">Расчётная себестоимость</div>
            <div style="font-size:15px; font-weight:800; margin-top:2px;">${fmt(calc.effectiveCostPct, 2)}%</div>
            <div style="font-size:10px; color:#64748b;">Параметр предложения</div>
          </div>
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; background:#f8fafc;">
            <div style="font-size:9.5px; font-weight:700; text-transform:uppercase; color:#475569;">Комиссионный объём</div>
            <div style="font-size:15px; font-weight:800; color:#3c6a88; margin-top:2px;">${fmtRub(calc.totalCostDay)}/д</div>
            <div style="font-size:10px; color:#475569; font-weight:600;">${fmtRub(calc.totalCostMon)}/мес · ${fmtRub(calc.totalCostYear)}/год</div>
          </div>
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; background:#f8fafc;">
            <div style="font-size:9.5px; font-weight:700; text-transform:uppercase; color:#475569;">Ориентир запуска</div>
            <div style="font-size:15px; font-weight:800; margin-top:2px;">${esc(eff.timeline.summary)}</div>
            <div style="font-size:10px; color:#64748b;">~${fmt(calc.txDay)} оп./д (чек ${fmt(eff.econ.avgTicketK)} тыс. ₽)</div>
          </div>
        </div>

        <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px; background:#f8fafc; margin-bottom:12px;">
          <div style="font-size:10.5px; font-weight:700; margin-bottom:4px;">Архитектура маршрута (${esc(cleanText(variant.label))} · ${ui.mostMode === 'with' ? `Мост: ${esc(getMostPreset(ui.mostPreset).label)}` : 'Брокер'})</div>
          ${svgOut}
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:10px 12px;">
            <div style="font-size:11.5px; font-weight:800; margin-bottom:6px;">Юридическая и комплаенс-модель</div>
            <ul style="margin:0; padding-left:15px; font-size:10.5px; color:#334155; line-height:1.45;">
              ${scheme.legal.map(x => `<li style="margin-bottom:4px;">${esc(x)}</li>`).join('')}
            </ul>
          </div>
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:10px 12px;">
            <div style="font-size:11.5px; font-weight:800; margin-bottom:6px;">Ключевые вопросы к согласованию</div>
            <ul style="margin:0; padding-left:15px; font-size:10.5px; color:#334155; line-height:1.45;">
              ${scheme.questions.map(x => `<li style="margin-bottom:4px;">${esc(x)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- Navigation & Simulation Lifecycle ----------
  function stopSim() { if (ui.simTimer) { clearInterval(ui.simTimer); ui.simTimer = null; } }
  function startSim() {
    stopSim();
    ui.simTimer = setInterval(() => {
      if (store.viewMode !== 'single') return;
      ui.simStep = (ui.simStep + 1) % 6;
      const scheme = getScheme(store.activeSchemeId);
      const eff = getEffective(scheme);
      const variant = scheme.variants[ui.variantIdx] || scheme.variants[0];
      const steps = buildSimSteps(scheme, variant, calcEcon(eff.econ, eff.feeItems));
      if (ui.simExpanded) renderSingleView();
      else applySvgSimHighlights(steps[ui.simStep]);
    }, 2800);
  }

  function selectScheme(id, switchToSingle) {
    store.activeSchemeId = id;
    if (switchToSingle) store.viewMode = 'single';
    const pref = (store.schemePrefs && store.schemePrefs[id]) || {};
    ui.variantIdx = Number(pref.variantIdx) || 0;
    ui.direction = pref.direction || 'in';
    ui.mostMode = pref.mostMode || 'without';
    ui.mostPreset = pref.mostPreset || 'rf_tech';
    ui.simStep = 0; ui.simScenario = 'ok'; ui.selectedNode = 'partner';
    ui.focusedNode = null; ui.schemeEditOpen = false; ui.layerFilterOpen = false;
    saveStore(); renderAll();
  }
  function stepScheme(delta) {
    const visible = getVisibleSchemes();
    if (!visible.length) return;
    const idx = visible.findIndex(s => s.id === store.activeSchemeId);
    const nextIdx = idx < 0 ? 0 : (idx + delta + visible.length) % visible.length;
    selectScheme(visible[nextIdx].id, true);
  }

  function closeDrawers(keepFocus) {
    document.getElementById('drawerBackdrop').classList.remove('open');
    document.getElementById('listDrawer').classList.remove('open');
    document.getElementById('settingsDrawer').classList.remove('open');
    document.getElementById('nodeDrawer').classList.remove('open');
    document.getElementById('commentsDrawer').classList.remove('open');
    if (!keepFocus && ui.focusedNode) {
      ui.focusedNode = null;
      if (store.viewMode === 'single') renderSingleView();
    }
  }

  function applyDesignAttrs() {
    const root = document.documentElement;
    root.setAttribute('data-style', store.style);
    root.setAttribute('data-palette', store.palette);
    root.setAttribute('data-theme', store.theme);
    root.setAttribute('data-font', store.font);
  }

  // ---------- STAGE 2: Interactive 5-Slot Route Constructor ----------
  function getBuilderSelection() {
    const S = STAGE2.BUILDER_SLOTS;
    const b = ui.builder;
    return {
      railIn: S.railIn.find(x => x.id === b.railInId) || S.railIn[0],
      rfPartner: S.rfPartner.find(x => x.id === b.rfPartnerId) || S.rfPartner[0],
      most: S.most.find(x => x.id === b.mostId) || S.most[0],
      targetBank: S.targetBank.find(x => x.id === b.targetBankId) || S.targetBank[0],
      destAccount: S.destAccount.find(x => x.id === b.destAccountId) || S.destAccount[0]
    };
  }

  function buildBuilderFees(sel, customNames) {
    const rfName = (sel.rfPartner.isCustom && customNames.rf) ? customNames.rf : sel.rfPartner.name;
    const fgName = (sel.targetBank.isCustom && customNames.fg) ? customNames.fg : sel.targetBank.name;
    const items = [
      { id: 'bf_in', name: `Способ ввода: ${sel.railIn.name.split(' (')[0]}`, role: 'cost', type: 'pct', value: sel.railIn.pct, status: 'Гипотеза', enabled: sel.railIn.pct > 0 },
      { id: 'bf_rf', name: rfName, role: 'cost', type: 'pct', value: sel.rfPartner.pct, status: sel.rfPartner.confirmed ? 'Предложение' : 'Гипотеза', enabled: true },
      { id: 'bf_fg', name: fgName, role: 'cost', type: 'pct', value: sel.targetBank.pct, status: sel.targetBank.confirmed ? 'Предложение' : 'Гипотеза', enabled: sel.targetBank.pct > 0 }
    ];
    if (sel.most.id !== 'none') {
      items.push({ id: 'bf_most', name: sel.most.name, role: 'cost', type: 'pct', value: sel.most.pct, status: 'Гипотеза', enabled: true });
    }
    items.push({ id: 'bf_kyc', name: 'KYC и сверка документов', role: 'cost', type: 'fix_op', value: 100, status: 'Внутр.', enabled: true });
    items.push({ id: 'bf_our', name: 'Наша маржа (сверх себестоимости)', role: 'margin', type: 'pct', value: 0.20, status: 'Внутр.', enabled: true });
    return items;
  }

  function renderBuilderView() {
    const S = STAGE2.BUILDER_SLOTS;
    const b = ui.builder;
    if (!b.mode) b.mode = 'text'; // 'text' | 'scratch' | 'template'
    if (!b.templateId) b.templateId = store.activeSchemeId || 's01';
    const allSchemes = getAllSchemes();
    const nextNum = allSchemes.length + 1;
    const nextCode = 'S' + String(nextNum).padStart(2, '0');
    const el = document.getElementById('viewBuilder');

    const modeTabsHtml = `
      <div class="segmented" id="builderModeSwitch">
        <button class="seg-btn ${b.mode === 'text' ? 'active' : ''}" data-bmode="text">${ico('sparkle', 12)} По описанию</button>
        <button class="seg-btn ${b.mode === 'scratch' ? 'active' : ''}" data-bmode="scratch">С нуля (5 блоков)</button>
        <button class="seg-btn ${b.mode === 'template' ? 'active' : ''}" data-bmode="template">На основе схемы</button>
      </div>
    `;

    // ----- MODE 1: ADD SCHEME BY TEXT DESCRIPTION + CLARIFYING QUESTIONS -----
    if (b.mode === 'text' && QNLP) {
      const tw = ui.textWiz;
      const examples = [
        'Принимаем рубли по СБП через Озон Банк, дальше через ООО Мост как IT-оператор отправляем на личные счета клиентов в Бакай Банк в Кыргызстане с транзитом в АльфаБрокер, оборот 150 млн в день, цель 0,35%',
        'Прямой межбанк СПФС для крупных клиентов (чек от 10 млн руб) через БКС Банк на личный рублёвый счёт в Айыл Банк (Кыргызстан) без Моста, целевая ставка 0,15%, оборот 100 млн в день',
        'Резервный коридор через банк-корреспондент Армении: ввод RUB по СБП и межбанку через МТС Банк, зачисление на счёт клиента и транзит в АльфаБрокер, ставка 0,55%, оборот 50 млн в день'
      ];

      if (tw.step === 2 && tw.parsed) {
        const qs = QNLP.buildClarifyingQuestions(tw.parsed);
        const ans = tw.ans || {};
        const draftScheme = QNLP.generateSchemeFromDescription(nextNum, tw.rawText, tw.parsed, ans, MOST_PRESETS);
        const draftEff = getEffective(draftScheme);
        const draftCalc = calcEcon(draftEff.econ, draftEff.feeItems);
        const prevMost = ui.mostMode, prevPreset = ui.mostPreset, prevDir = ui.direction, prevFocus = ui.focusedNode;
        ui.mostMode = ans.mostMode || tw.parsed.mostMode || 'without';
        ui.mostPreset = ans.mostPreset || tw.parsed.mostPreset || 'rf_tech';
        ui.direction = tw.parsed.direction || 'in';
        ui.focusedNode = null;
        const draftNodes = buildNodes(draftScheme, draftScheme.variants[0], draftEff, draftCalc);
        const draftSvg = renderSvgHtml(draftScheme, draftScheme.variants[0], draftNodes, draftCalc, 'wiz');
        ui.mostMode = prevMost; ui.mostPreset = prevPreset; ui.direction = prevDir; ui.focusedNode = prevFocus;

        el.innerHTML = `
          <div class="scheme-hero">
            <div class="hero-left">
              <div class="hero-kicker">Добавить маршрут · Шаг 2 из 2 · Уточняющие вопросы (${esc(nextCode)})</div>
              <h1>Уточните детали маршрута</h1>
              <p class="scheme-summary">Я разобрал ваше описание и подготовил уточняющие вопросы. Ответы сразу обновляют схему ниже и формируют индивидуальный список вопросов для ${esc(nextCode)}.</p>
            </div>
            ${modeTabsHtml}
          </div>

          <!-- Original Text Summary -->
          <section class="card" style="padding:14px 18px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
            <div style="font-size:13px; color:var(--text-muted); flex:1; min-width:240px;">
              <strong style="color:var(--heading);">Исходное описание:</strong> «${esc(tw.rawText)}»
            </div>
            <button type="button" class="btn sm" id="btnWizBack">← Изменить текст</button>
          </section>

          <!-- Clarifying Questions Form -->
          <section class="card" style="padding:18px 20px;">
            <div class="editor-grid" style="gap:14px;">
              <div class="editor-field" style="grid-column:1 / -1;">
                <label>Название будущей схемы (${esc(nextCode)})</label>
                <input id="wizTitle" type="text" value="${esc(ans.title !== undefined ? ans.title : draftScheme.title)}" />
              </div>

              ${qs.map(q => {
                if (q.type === 'text_chips') {
                  const key = q.id === 'cq_partner' ? 'partner' : (q.id === 'cq_target' ? 'target' : (q.id === 'cq_rail' ? 'rail' : 'legal'));
                  const curVal = ans[key] !== undefined ? ans[key] : q.value;
                  return `
                    <div class="editor-field" ${key === 'legal' ? 'style="grid-column:1 / -1;"' : ''}>
                      <label>${esc(q.label)}</label>
                      <div style="font-size:11.5px; color:var(--text-soft); margin-bottom:5px;">${esc(q.hint)}</div>
                      <input type="text" data-wiz-key="${key}" value="${esc(curVal)}" style="margin-bottom:6px;" />
                      <div class="preset-chips">
                        ${q.chips.map(ch => `<button type="button" class="chip ${curVal === ch ? 'active' : ''}" data-wiz-chip="${key}" data-wiz-val="${esc(ch)}">${esc(ch)}</button>`).join('')}
                      </div>
                    </div>
                  `;
                }
                if (q.type === 'most_select') {
                  const curM = ans.mostMode || q.mostMode;
                  const curP = ans.mostPreset || q.mostPreset;
                  return `
                    <div class="editor-field">
                      <label>${esc(q.label)}</label>
                      <div style="font-size:11.5px; color:var(--text-soft); margin-bottom:6px;">${esc(q.hint)}</div>
                      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                        <div class="mini-seg">
                          <button type="button" class="mini-seg-btn ${curM === 'without' ? 'active' : ''}" data-wiz-most="without">Брокер</button>
                          <button type="button" class="mini-seg-btn ${curM === 'with' ? 'active-amber' : ''}" data-wiz-most="with">${ico('bridge', 12)} Мост</button>
                        </div>
                        ${curM === 'with' ? `
                          <select id="wizMostPreset" class="most-type-select">
                            ${MOST_PRESETS.map(mp => `<option value="${mp.id}" ${mp.id === curP ? 'selected' : ''}>${esc(mp.label)}</option>`).join('')}
                          </select>
                        ` : ''}
                      </div>
                    </div>
                  `;
                }
                if (q.type === 'econ_row') {
                  return `
                    <div class="editor-field" style="grid-column:1 / -1;">
                      <label>${esc(q.label)}</label>
                      <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin-top:6px;">
                        <div class="inline-num-field" style="gap:8px; padding:0 12px;">
                          <span style="font-size:12px; color:var(--text-soft); white-space:nowrap;">Ставка (%):</span>
                          <input id="wizFeePct" type="number" step="0.05" min="0.01" value="${ans.feePct !== undefined ? ans.feePct : q.targetFeePct}" style="width:68px; border:0; background:transparent; box-shadow:none; padding:0; text-align:right; font-family:var(--font-mono); font-weight:700;" />
                        </div>
                        <div class="inline-num-field" style="gap:8px; padding:0 12px;">
                          <span style="font-size:12px; color:var(--text-soft); white-space:nowrap;">Оборот (млн/д):</span>
                          <input id="wizVolMln" type="number" step="10" min="1" value="${ans.volMln !== undefined ? ans.volMln : q.dailyVolMln}" style="width:68px; border:0; background:transparent; box-shadow:none; padding:0; text-align:right; font-family:var(--font-mono); font-weight:700;" />
                        </div>
                        <div class="inline-num-field" style="gap:8px; padding:0 12px;">
                          <span style="font-size:12px; color:var(--text-soft); white-space:nowrap;">Ср. чек (тыс. ₽):</span>
                          <input id="wizTicketK" type="number" step="50" min="10" value="${ans.ticketK !== undefined ? ans.ticketK : q.avgTicketK}" style="width:68px; border:0; background:transparent; box-shadow:none; padding:0; text-align:right; font-family:var(--font-mono); font-weight:700;" />
                        </div>
                        <div style="display:inline-flex; align-items:center; gap:7px; font-size:12.5px; font-weight:600; color:var(--violet); cursor:pointer; padding:0 6px;">
                          <input type="checkbox" id="wizIsHyp" ${ans.isHypothesis !== false ? 'checked' : ''} style="width:15px; height:15px; margin:0; padding:0; flex-shrink:0; cursor:pointer;" />
                          <span onclick="document.getElementById('wizIsHyp').click()">В статусе «Гипотеза»</span>
                        </div>
                      </div>
                    </div>
                  `;
                }
                return `
                  <div class="editor-field" style="grid-column:1 / -1;">
                    <label>${esc(q.label)}</label>
                    <div style="font-size:11.5px; color:var(--text-soft); margin-bottom:5px;">${esc(q.hint)}</div>
                    <textarea id="wizExtra" placeholder="Например: нужно проверить лимит 1 млн ₽ в сутки и готовность к обратному выводу...">${esc(ans.extra || '')}</textarea>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:16px; padding-top:14px; border-top:1px solid var(--border);">
              <span style="font-size:12.5px; color:var(--text-muted);">Будет сформировано <strong>${draftScheme.individualQuestions.length} индивидуальных вопросов</strong> специально для ${esc(nextCode)}.</span>
              <button type="button" class="btn primary" id="btnWizCreateScheme">${ico('plus', 14)} Создать схему ${esc(nextCode)} в реестре</button>
            </div>
          </section>

          <!-- Live Preview of Resulting Scheme -->
          <section class="card">
            <div class="card-header">
              <strong style="font-size:13.5px; color:var(--heading);">Предпросмотр новой схемы ${esc(nextCode)} · ${esc(draftScheme.shortTitle)}</strong>
              <span class="badge mono">${fmt(draftCalc.effectiveCostPct, 2)}% · ${fmt(draftEff.econ.dailyVolMln)} млн ₽/д</span>
            </div>
            <div class="card-body" style="padding:16px 18px;">
              <div class="svg-stage ${draftEff.isHypothesis ? 'is-hypothesis' : ''}">${draftSvg}</div>
            </div>
          </section>
        `;

        fitAllSvgTexts(document.getElementById('wizSvg'));

        el.querySelectorAll('#builderModeSwitch [data-bmode]').forEach(btn => btn.addEventListener('click', () => {
          b.mode = btn.dataset.bmode; persistBuilderState(); renderBuilderView();
        }));
        document.getElementById('btnWizBack').addEventListener('click', () => { tw.step = 1; renderBuilderView(); });
        document.getElementById('wizTitle').addEventListener('change', (e) => { tw.ans.title = e.target.value; renderBuilderView(); });
        el.querySelectorAll('[data-wiz-key]').forEach(inp => inp.addEventListener('change', () => {
          tw.ans[inp.dataset.wizKey] = inp.value; renderBuilderView();
        }));
        el.querySelectorAll('[data-wiz-chip]').forEach(ch => ch.addEventListener('click', () => {
          tw.ans[ch.dataset.wizChip] = ch.dataset.wizVal; renderBuilderView();
        }));
        el.querySelectorAll('[data-wiz-most]').forEach(btn => btn.addEventListener('click', () => {
          tw.ans.mostMode = btn.dataset.wizMost; renderBuilderView();
        }));
        const wmp = document.getElementById('wizMostPreset');
        if (wmp) wmp.addEventListener('change', () => { tw.ans.mostPreset = wmp.value; renderBuilderView(); });
        document.getElementById('wizFeePct').addEventListener('change', (e) => { tw.ans.feePct = parseFloat(e.target.value) || 0.30; renderBuilderView(); });
        document.getElementById('wizVolMln').addEventListener('change', (e) => { tw.ans.volMln = parseInt(e.target.value, 10) || 200; renderBuilderView(); });
        document.getElementById('wizTicketK').addEventListener('change', (e) => { tw.ans.ticketK = parseInt(e.target.value, 10) || 250; renderBuilderView(); });
        document.getElementById('wizIsHyp').addEventListener('change', (e) => { tw.ans.isHypothesis = e.target.checked; renderBuilderView(); });
        document.getElementById('wizExtra').addEventListener('change', (e) => { tw.ans.extra = e.target.value; });

        document.getElementById('btnWizCreateScheme').addEventListener('click', () => {
          // Capture latest live values in case user didn't blur an input
          tw.ans.title = (document.getElementById('wizTitle').value || '').trim();
          el.querySelectorAll('[data-wiz-key]').forEach(inp => { tw.ans[inp.dataset.wizKey] = inp.value; });
          tw.ans.feePct = parseFloat(document.getElementById('wizFeePct').value) || tw.parsed.targetFeePct;
          tw.ans.volMln = parseInt(document.getElementById('wizVolMln').value, 10) || tw.parsed.dailyVolMln;
          tw.ans.ticketK = parseInt(document.getElementById('wizTicketK').value, 10) || tw.parsed.avgTicketK;
          tw.ans.isHypothesis = document.getElementById('wizIsHyp').checked;
          tw.ans.extra = (document.getElementById('wizExtra').value || '').trim();

          const created = QNLP.generateSchemeFromDescription(nextNum, tw.rawText, tw.parsed, tw.ans, MOST_PRESETS);
          if (!Array.isArray(store.customSchemes)) store.customSchemes = [];
          store.customSchemes.push(created);
          if (!store.schemePrefs) store.schemePrefs = {};
          store.schemePrefs[created.id] = {
            variantIdx: 0,
            direction: (created._initPref && created._initPref.direction) || 'in',
            mostMode: (created._initPref && created._initPref.mostMode) || 'without',
            mostPreset: (created._initPref && created._initPref.mostPreset) || 'rf_tech'
          };
          store.activeSchemeId = created.id;
          store.viewMode = 'single';
          ui.mostMode = store.schemePrefs[created.id].mostMode;
          ui.mostPreset = store.schemePrefs[created.id].mostPreset;
          ui.direction = store.schemePrefs[created.id].direction;
          ui.activeTab = 'autoq';
          tw.step = 1; tw.rawText = ''; tw.parsed = null; tw.ans = {};
          saveStore(); renderAll();
          showSavedToast(`Создана схема ${created.code} с индивидуальными вопросами`);
        });
        return;
      }

      // Step 1: Enter free-text route description
      el.innerHTML = `
        <div class="scheme-hero">
          <div class="hero-left">
            <div class="hero-kicker">Добавить маршрут · Шаг 1 из 2 · По текстовому описанию (${esc(nextCode)})</div>
            <h1>Добавить маршрут по описанию</h1>
            <p class="scheme-summary">Опишите идею финансового маршрута своими словами — система разберёт участников, канал, юрисдикции и ставки, задаст уточняющие вопросы и соберёт интерактивную схему ${esc(nextCode)}.</p>
          </div>
          ${modeTabsHtml}
        </div>

        <section class="card" style="padding:20px 22px;">
          <div class="editor-field" style="margin-bottom:12px;">
            <label>Опишите маршрут свободным текстом</label>
            <textarea id="wizRawInput" style="min-height:110px; font-size:14px; line-height:1.55;" placeholder="Например: Хотим принимать рубли по СБП через Озон Банк, дальше через ООО Мост как IT-оператор отправлять на личные счета клиентов в Бакай Банк в Кыргызстане с транзитом в АльфаБрокер, оборот 150 млн в день, цель 0,35%...">${esc(tw.rawText)}</textarea>
          </div>

          <div style="margin-bottom:16px;">
            <div style="font-size:11.5px; font-weight:700; text-transform:uppercase; color:var(--text-soft); margin-bottom:6px;">Быстрые примеры (клик — подставить):</div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${examples.map((ex, i) => `<button type="button" class="btn sm ghost" style="justify-content:flex-start; text-align:left; white-space:normal; line-height:1.4; padding:7px 10px; border:1px dashed var(--border);" data-wiz-ex="${i}">${ico('sparkle', 12)} ${esc(ex)}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end;">
            <button type="button" class="btn primary" id="btnWizAnalyze">${ico('sparkle', 14)} Проанализировать и задать уточняющие вопросы →</button>
          </div>
        </section>
      `;

      el.querySelectorAll('#builderModeSwitch [data-bmode]').forEach(btn => btn.addEventListener('click', () => {
        b.mode = btn.dataset.bmode; persistBuilderState(); renderBuilderView();
      }));
      el.querySelectorAll('[data-wiz-ex]').forEach(btn => btn.addEventListener('click', () => {
        const txt = examples[Number(btn.dataset.wizEx)] || '';
        tw.rawText = txt;
        document.getElementById('wizRawInput').value = txt;
      }));
      document.getElementById('btnWizAnalyze').addEventListener('click', () => {
        const txt = (document.getElementById('wizRawInput').value || '').trim();
        if (!txt) {
          document.getElementById('wizRawInput').focus();
          showSavedToast('Введите краткое описание маршрута');
          return;
        }
        tw.rawText = txt;
        tw.parsed = QNLP.parseRouteDescription(txt);
        tw.ans = {
          partner: tw.parsed.rfPartnerName || undefined,
          target: tw.parsed.targetBankName || undefined,
          rail: tw.parsed.railIn,
          mostMode: tw.parsed.mostMode,
          mostPreset: tw.parsed.mostPreset,
          legal: tw.parsed.legalBasis,
          feePct: tw.parsed.targetFeePct,
          volMln: tw.parsed.dailyVolMln,
          ticketK: tw.parsed.avgTicketK,
          isHypothesis: true,
          extra: ''
        };
        tw.step = 2;
        renderBuilderView();
      });
      return;
    }

    if (b.mode === 'template') {
      const baseScheme = getScheme(b.templateId);
      const baseEff = getEffective(baseScheme);
      const baseCalc = calcEcon(baseEff.econ, baseEff.feeItems);
      const baseNodes = buildNodes(baseScheme, baseScheme.variants[0], baseEff, baseCalc);
      const prevFocus = ui.focusedNode;
      ui.focusedNode = null;
      const baseSvg = renderSvgHtml(baseScheme, baseScheme.variants[0], baseNodes, baseCalc, 'tpl');
      ui.focusedNode = prevFocus;

      el.innerHTML = `
        <div class="scheme-hero">
          <div class="hero-left">
            <div class="hero-kicker">Добавить маршрут · Создание новой схемы (${esc(nextCode)})</div>
            <h1>Добавить маршрут</h1>
            <p class="scheme-summary">Создайте маршрут по текстовому описанию, с нуля из 5 блоков или на основе любой существующей схемы — исходная схема при этом не изменится.</p>
          </div>
          ${modeTabsHtml}
        </div>

        <section class="card" style="padding:18px 20px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-bottom:16px;">
            <label style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--text-soft);">Базовая схема:</label>
            <select id="bldTemplateSelect" class="fee-select" style="width:auto; min-width:320px; padding:8px 12px; font-weight:600;">
              ${allSchemes.map(s => {
                const se = getEffective(s);
                return `<option value="${s.id}" ${s.id === b.templateId ? 'selected' : ''}>${esc(s.code)} · ${esc(se.title)}</option>`;
              }).join('')}
            </select>
            <span class="badge mono">${esc(baseEff.timeline.summary)} · ${fmt(baseCalc.effectiveCostPct, 2)}%</span>
          </div>

          <div class="editor-grid" style="margin-bottom:14px;">
            <div class="editor-field">
              <label>Название нового маршрута</label>
              <input id="tplNewTitle" type="text" value="${esc(baseEff.title + ' — вариант 2')}" />
            </div>
            <div class="editor-field">
              <label>Юрисдикции (через запятую)</label>
              <input id="tplNewJurs" type="text" value="${esc(baseEff.jurisdictions.join(', '))}" />
            </div>
            <div class="editor-field" style="grid-column:1 / -1;">
              <label>Краткая суть</label>
              <textarea id="tplNewSummary">${esc(baseEff.summary)}</textarea>
            </div>
            <div class="editor-field">
              <label>Правовое основание маршрута</label>
              <input id="tplNewLegal" type="text" value="${esc(baseEff.legalBasis)}" />
            </div>
            <div class="editor-field">
              <label>Срок запуска (шапочно)</label>
              <input id="tplNewTimeline" type="text" value="${esc(baseEff.timeline.summary)}" />
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; padding-top:10px; border-top:1px solid var(--border);">
            <label style="display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:600; color:var(--violet); cursor:pointer;">
              <input type="checkbox" id="tplNewHyp" ${baseEff.isHypothesis ? 'checked' : ''} /> Создать в статусе «Гипотеза»
            </label>
            <button type="button" class="btn primary" id="btnCreateFromTemplate">${ico('plus', 14)} Создать маршрут ${esc(nextCode)} (исходная не изменится)</button>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <strong style="font-size:13.5px; color:var(--heading);">Предпросмотр базовой архитектуры (${esc(baseScheme.code)} · ${esc(baseEff.shortTitle)})</strong>
            <span style="font-size:12px; color:var(--text-soft);">После создания вы сможете отредактировать каждого участника отдельно</span>
          </div>
          <div class="card-body" style="padding:16px 18px;">
            <div class="svg-stage">${baseSvg}</div>
          </div>
        </section>
      `;

      fitAllSvgTexts(document.getElementById('tplSvg'));

      el.querySelectorAll('#builderModeSwitch [data-bmode]').forEach(btn => btn.addEventListener('click', () => {
        b.mode = btn.dataset.bmode; persistBuilderState(); renderBuilderView();
      }));
      document.getElementById('bldTemplateSelect').addEventListener('change', (e) => {
        b.templateId = e.target.value; persistBuilderState(); renderBuilderView();
      });
      document.getElementById('btnCreateFromTemplate').addEventListener('click', () => {
        const titleVal = (document.getElementById('tplNewTitle').value || '').trim() || (baseEff.title + ' (копия)');
        const jursVal = (document.getElementById('tplNewJurs').value || '').split(',').map(s => s.trim()).filter(Boolean);
        const hypVal = document.getElementById('tplNewHyp').checked;
        createNewSchemeFromEdits(baseScheme, baseEff, {
          title: titleVal,
          shortTitle: titleVal.length > 34 ? titleVal.slice(0, 32) + '…' : titleVal,
          jurisdictions: jursVal.length ? jursVal : baseEff.jurisdictions,
          summary: (document.getElementById('tplNewSummary').value || '').trim(),
          legalBasis: (document.getElementById('tplNewLegal').value || '').trim(),
          timelineSummary: (document.getElementById('tplNewTimeline').value || '').trim(),
          actualStatus: hypVal ? 'Гипотеза' : baseEff.actualStatus,
          isHypothesis: hypVal
        }, null);
        store.viewMode = 'single';
        ui.activeTab = 'autoq';
        saveStore(); renderAll();
      });
      return;
    }

    const sel = getBuilderSelection();
    const customNames = { rf: b.customRfName.trim(), fg: b.customFgName.trim() };
    const feeItems = Array.isArray(b.customFees) ? b.customFees : buildBuilderFees(sel, customNames);
    const econ = { dailyVolMln: b.dailyVolMln || 200, avgTicketK: 250, workDays: 22 };
    const calc = calcEcon(econ, feeItems);
    const autoWeeks = Math.max(2, sel.railIn.weeks + sel.rfPartner.weeks + sel.most.weeks + sel.targetBank.weeks + sel.destAccount.weeks);
    const tlWeeks = b.weeksOverride ? Math.max(1, parseInt(b.weeksOverride, 10) || autoWeeks) : autoWeeks;
    const evalRes = STAGE2.evaluateBuiltRoute(sel, customNames, calc.effectiveCostPct, tlWeeks, econ.dailyVolMln);

    const rfTitle = (sel.rfPartner.isCustom && customNames.rf) ? customNames.rf : sel.rfPartner.name;
    const fgTitle = (sel.targetBank.isCustom && customNames.fg) ? customNames.fg : sel.targetBank.name;
    const autoTitle = `${rfTitle}${sel.most.id !== 'none' ? ' + МОСТ' : ''} → ${fgTitle}`;

    // Temporary preview scheme object for our exact SVG renderer
    const previewScheme = STAGE2.buildCustomSchemeObject(nextNum, b.title || autoTitle, sel, customNames, feeItems, tlWeeks, econ.dailyVolMln, evalRes);
    const prevMost = ui.mostMode;
    const prevDir = ui.direction;
    const prevFocus = ui.focusedNode;
    ui.mostMode = sel.most.id === 'none' ? 'without' : 'with';
    ui.direction = 'in';
    ui.focusedNode = null;
    const previewEff = getEffective(previewScheme);
    const previewNodes = buildNodes(previewScheme, previewScheme.variants[0], previewEff, calc);
    const previewSvg = renderSvgHtml(previewScheme, previewScheme.variants[0], previewNodes, calc, 'builder');
    ui.mostMode = prevMost;
    ui.direction = prevDir;
    ui.focusedNode = prevFocus;

    el.innerHTML = `
      <!-- Header -->
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">Добавить маршрут · Создание с нуля (${esc(nextCode)})</div>
          <h1>Добавить маршрут</h1>
          <p class="scheme-summary">Выберите «С нуля» для сборки из 5 блоков или «На основе схемы» для быстрого клонирования и доработки существующего маршрута.</p>
        </div>
        <div class="hero-right-col">
          ${modeTabsHtml}
          <div class="kpi-two-row">
            <div class="kpi-mini ${evalRes.ratingTone === 'good' ? 'accent-green' : 'accent-amber'}" style="cursor:default;">
              <span class="km-top">ИИ-оценка</span>
              <span class="km-val mono">${evalRes.score}/100</span>
            </div>
            <div class="kpi-mini" style="cursor:default;">
              <span class="km-top">Срок</span>
              <span class="km-val mono">~${tlWeeks} нед.</span>
            </div>
            <div class="kpi-mini ${calc.effectiveCostPct <= 0.32 ? 'accent-green' : 'accent-amber'}" style="cursor:default;">
              <span class="km-top">Ставка</span>
              <span class="km-val mono">${fmt(calc.effectiveCostPct, 2)}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Save & Parameters Bar -->
      <div class="builder-save-bar">
        <div style="flex:1; min-width:240px;">
          <input id="bldTitle" class="search-input" style="width:100%; min-width:0;" value="${esc(b.title)}" placeholder="Название схемы (по умолчанию: ${esc(autoTitle)})" />
        </div>
        <div class="num-field" style="width:136px; padding:5px 10px;">
          <label>Оборот (млн ₽/д)</label>
          <input id="bldVol" class="mono" type="number" step="10" min="1" value="${econ.dailyVolMln}" />
        </div>
        <div class="num-field" style="width:120px; padding:5px 10px;">
          <label>Срок (нед.)</label>
          <input id="bldWeeks" class="mono" type="number" step="1" min="1" value="${tlWeeks}" />
        </div>
        <button class="btn primary" id="btnSaveBuiltScheme">${ico('plus', 14)} Сохранить как ${esc(nextCode)}</button>
        <button class="btn sm ghost" id="btnResetBuilder">${ico('rotate', 13)} Сброс</button>
      </div>

      <!-- Live 5-Node SVG Preview -->
      <section class="card">
        <div class="card-body" style="padding:16px 18px;">
          <div class="svg-stage">${previewSvg}</div>
        </div>
      </section>

      <!-- 5-Slot Lego Builder -->
      <section class="builder-slots">
        <div class="slot-col">
          <div class="slot-head">${ico('arrowDown', 13)} 1. Ввод (РФ)</div>
          ${S.railIn.map(x => `
            <button class="slot-opt ${b.railInId === x.id ? 'active' : ''}" data-slot="railInId" data-val="${x.id}">
              <strong>${esc(x.name)}</strong>
              <span>${esc(x.sub)}</span>
              <div class="slot-meta">${fmt(x.pct, 2)}% · +${x.weeks} нед.</div>
            </button>
          `).join('')}
        </div>

        <div class="slot-col">
          <div class="slot-head">${ico('landmark', 13)} 2. РФ-партнёр</div>
          ${S.rfPartner.map(x => `
            <button class="slot-opt ${b.rfPartnerId === x.id ? 'active' : ''}" data-slot="rfPartnerId" data-val="${x.id}">
              <strong>${esc(x.name)}</strong>
              <span>${esc(x.sub)}</span>
              <div class="slot-meta">${fmt(x.pct, 2)}% · +${x.weeks} нед.</div>
            </button>
          `).join('')}
          ${sel.rfPartner.isCustom ? `<input id="bldCustomRf" class="fee-input" value="${esc(b.customRfName)}" placeholder="Название РФ-партнёра..." />` : ''}
        </div>

        <div class="slot-col">
          <div class="slot-head">${ico('bridge', 13)} 3. Слой МОСТ</div>
          ${S.most.map(x => `
            <button class="slot-opt ${b.mostId === x.id ? 'active' : ''}" data-slot="mostId" data-val="${x.id}">
              <strong>${esc(x.name)}</strong>
              <span>${esc(x.sub)}</span>
              <div class="slot-meta">${fmt(x.pct, 2)}% · +${x.weeks} нед.</div>
            </button>
          `).join('')}
        </div>

        <div class="slot-col">
          <div class="slot-head">${ico('landmark', 13)} 4. Заруб. банк</div>
          ${S.targetBank.map(x => `
            <button class="slot-opt ${b.targetBankId === x.id ? 'active' : ''}" data-slot="targetBankId" data-val="${x.id}">
              <strong>${esc(x.name)}</strong>
              <span>${esc(x.sub)}</span>
              <div class="slot-meta">${fmt(x.pct, 2)}% · +${x.weeks} нед.</div>
            </button>
          `).join('')}
          ${sel.targetBank.isCustom ? `<input id="bldCustomFg" class="fee-input" value="${esc(b.customFgName)}" placeholder="Название банка..." />` : ''}
        </div>

        <div class="slot-col">
          <div class="slot-head">${ico('card', 13)} 5. Получатель</div>
          ${S.destAccount.map(x => `
            <button class="slot-opt ${b.destAccountId === x.id ? 'active' : ''}" data-slot="destAccountId" data-val="${x.id}">
              <strong>${esc(x.name)}</strong>
              <span>${esc(x.sub)}</span>
              <div class="slot-meta">${x.pct ? fmt(x.pct, 2) + '% · ' : ''}+${x.weeks} нед.</div>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- Bottom 2-Column Live AI Validator + Editable Route Fees -->
      <section class="validator-grid">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <strong style="font-size:14.5px; color:var(--heading); display:flex; align-items:center; gap:7px;">${ico('sparkle', 15)} ИИ-валидатор совместимости</strong>
            <span class="badge mono">${evalRes.score} / 100</span>
          </div>
          <div class="card-body">
            ${evalRes.flags.map(f => `
              <div class="ai-live-alert ${f.level === 'good' ? 'good' : (f.level === 'danger' ? 'danger' : '')}">
                <strong>${esc(f.title)}:</strong> ${esc(f.text)}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <strong style="font-size:14.5px; color:var(--heading); display:flex; align-items:center; gap:7px;">${ico('coins', 15)} Комиссии собранной схемы</strong>
            <button class="btn sm primary" id="btnBldAddFee">${ico('plus', 12)} Добавить</button>
          </div>
          <div class="card-body">
            <div class="fee-list" id="bldFeeList">
              ${feeItems.map((f, idx) => `
                <div class="fee-row ${!f.enabled ? 'disabled-fee' : ''} ${f.role === 'margin' ? 'our-margin internal-only' : ''}" data-bfidx="${idx}">
                  <input type="checkbox" data-bfprop="enabled" ${f.enabled ? 'checked' : ''} />
                  <input class="fee-input" type="text" data-bfprop="name" value="${esc(f.name)}" />
                  <select class="fee-select" data-bfprop="role">
                    <option value="cost" ${f.role !== 'margin' ? 'selected' : ''}>Себестоимость</option>
                    <option value="margin" ${f.role === 'margin' ? 'selected' : ''}>Наша маржа</option>
                  </select>
                  <select class="fee-select" data-bfprop="type">
                    <option value="pct" ${f.type === 'pct' ? 'selected' : ''}>% оборота</option>
                    <option value="fix_op" ${f.type === 'fix_op' ? 'selected' : ''}>₽ / опер.</option>
                    <option value="fix_mo" ${f.type === 'fix_mo' ? 'selected' : ''}>₽ / мес</option>
                  </select>
                  <input class="fee-input num" type="number" step="${f.type === 'pct' ? '0.05' : '10'}" min="0" data-bfprop="value" value="${f.value}" />
                  <select class="fee-select" data-bfprop="status">
                    ${['Предложение', 'Подтверждено', 'Гипотеза', 'Внутр.'].map(st => `<option ${f.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                  <button class="btn sm ghost icon" data-bfdel="${idx}">${ico('x', 13)}</button>
                </div>
              `).join('')}
            </div>

            <table class="tbl">
              <tbody>
                <tr class="hl-amber"><td>Себестоимость (${fmt(calc.effectiveCostPct, 2)}%)</td><td class="num">${fmtRub(calc.totalCostDay)}/д</td><td class="num">${fmtRub(calc.totalCostMon)}/мес</td></tr>
                <tr class="hl-green internal-only"><td>Наша маржа (${fmt(calc.marginPct, 2)}%)</td><td class="num">${fmtRub(calc.opProfitDay)}/д</td><td class="num">${fmtRub(calc.opProfitMon)}/мес</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;

    fitAllSvgTexts(document.getElementById('builderSvg'));

    // Bind Builder Events
    el.querySelectorAll('#builderModeSwitch [data-bmode]').forEach(btn => btn.addEventListener('click', () => {
      b.mode = btn.dataset.bmode; persistBuilderState(); renderBuilderView();
    }));
    el.querySelectorAll('[data-slot]').forEach(btn => btn.addEventListener('click', () => {
      b[btn.dataset.slot] = btn.dataset.val;
      b.customFees = null;
      b.weeksOverride = '';
      persistBuilderState();
      renderBuilderView();
    }));

    const titleInp = document.getElementById('bldTitle');
    if (titleInp) titleInp.addEventListener('input', () => { b.title = titleInp.value; persistBuilderState(); });
    const volInp = document.getElementById('bldVol');
    if (volInp) volInp.addEventListener('change', () => { b.dailyVolMln = Math.max(1, parseFloat(volInp.value) || 200); persistBuilderState(); renderBuilderView(); });
    const wkInp = document.getElementById('bldWeeks');
    if (wkInp) wkInp.addEventListener('change', () => { b.weeksOverride = wkInp.value; persistBuilderState(); renderBuilderView(); });
    const cRf = document.getElementById('bldCustomRf');
    if (cRf) cRf.addEventListener('change', () => { b.customRfName = cRf.value; b.customFees = null; persistBuilderState(); renderBuilderView(); });
    const cFg = document.getElementById('bldCustomFg');
    if (cFg) cFg.addEventListener('change', () => { b.customFgName = cFg.value; b.customFees = null; persistBuilderState(); renderBuilderView(); });

    const addFeeBtn = document.getElementById('btnBldAddFee');
    if (addFeeBtn) addFeeBtn.addEventListener('click', () => {
      if (!Array.isArray(b.customFees)) b.customFees = buildBuilderFees(sel, customNames);
      b.customFees.push({ id: 'bf_' + Date.now(), name: 'Доп. комиссия', role: 'cost', type: 'pct', value: 0.05, status: 'Гипотеза', enabled: true });
      persistBuilderState();
      renderBuilderView();
    });

    el.querySelectorAll('#bldFeeList .fee-row').forEach(row => {
      const idx = Number(row.dataset.bfidx);
      row.querySelectorAll('[data-bfprop]').forEach(ctrl => ctrl.addEventListener('change', () => {
        if (!Array.isArray(b.customFees)) b.customFees = buildBuilderFees(sel, customNames);
        const item = b.customFees[idx];
        if (!item) return;
        const prop = ctrl.dataset.bfprop;
        if (prop === 'enabled') item.enabled = ctrl.checked;
        else if (prop === 'value') item.value = Math.max(0, parseFloat(ctrl.value) || 0);
        else item[prop] = ctrl.value;
        persistBuilderState();
        renderBuilderView();
      }));
      const del = row.querySelector('[data-bfdel]');
      if (del) del.addEventListener('click', () => {
        if (!Array.isArray(b.customFees)) b.customFees = buildBuilderFees(sel, customNames);
        b.customFees.splice(idx, 1);
        persistBuilderState();
        renderBuilderView();
      });
    });

    document.getElementById('btnResetBuilder').addEventListener('click', () => {
      ui.builder = { railInId: 'sbp', rfPartnerId: 'tkb', mostId: 'none', targetBankId: 'esb', destAccountId: 'self_rub', customRfName: '', customFgName: '', title: '', dailyVolMln: 200, weeksOverride: '', customFees: null };
      persistBuilderState();
      renderBuilderView();
    });

    document.getElementById('btnSaveBuiltScheme').addEventListener('click', () => {
      const finalTitle = (b.title || '').trim() || autoTitle;
      const newScheme = STAGE2.buildCustomSchemeObject(nextNum, finalTitle, sel, customNames, JSON.parse(JSON.stringify(feeItems)), tlWeeks, econ.dailyVolMln, evalRes);
      if (!Array.isArray(store.customSchemes)) store.customSchemes = [];
      store.customSchemes.push(newScheme);
      store.activeSchemeId = newScheme.id;
      store.viewMode = 'single';
      ui.mostMode = sel.most.id === 'none' ? 'without' : 'with';
      ui.activeTab = 'ai';
      b.title = '';
      saveStore();
      renderAll();
    });
  }

  // ---------- Text Export Modal (TZ / Protocol / Partner Agenda) ----------
  function openTextExportModal(title, text, fileName) {
    ui.exportFileName = fileName || 'document.txt';
    document.getElementById('textExportTitle').textContent = title;
    document.getElementById('textExportArea').value = text;
    document.getElementById('textExportModal').classList.add('open');
  }

  // ---------- STAGE 2B-1: Universal Partner Questionnaire (Paygine 62 + Port to Any Scheme) ----------
  function renderQuestionsView() {
    const allSchemes = getAllSchemes();
    const ctx = ui.qCtx || 'paygine';
    const targetScheme = ctx === 'paygine' ? null : getScheme(ctx);
    const useFull62 = Boolean((store.questionFull62 || {})[ctx]);
    if (!store.questionAnswers) store.questionAnswers = {};
    if (!store.questionAnswers[ctx]) store.questionAnswers[ctx] = {};
    if (!store.customQuestions) store.customQuestions = {};
    const answers = store.questionAnswers[ctx];
    const customList = store.customQuestions[ctx] || [];

    const allQ = STAGE2B.getQuestionsForContext(ctx, targetScheme, useFull62, customList);
    const cats = ['all'].concat([...new Set(allQ.map(q => q.cat))]);

    const visiblePool = allQ.filter(q => {
      const a = answers[q.qid] || {};
      return ui.qShowHidden || !a.hidden;
    });
    const answeredCount = visiblePool.filter(q => {
      const a = answers[q.qid] || {};
      return (a.answer && a.answer.trim()) || a.status === 'Получен ответ' || a.status === 'Подтверждён';
    }).length;
    const revisitCount = visiblePool.filter(q => (answers[q.qid] || {}).revisit).length;
    const hiddenCount = allQ.length - allQ.filter(q => !(answers[q.qid] || {}).hidden).length;
    const pctDone = visiblePool.length ? Math.round((answeredCount / visiblePool.length) * 100) : 0;

    const qSearch = (ui.qSearch || '').toLowerCase();
    const filtered = visiblePool.filter(q => {
      const a = answers[q.qid] || {};
      if (ui.qCat !== 'all' && q.cat !== ui.qCat) return false;
      if (ui.qStatus !== 'all' && (a.status || 'Не задан') !== ui.qStatus) return false;
      if (ui.qOnlyRevisit && !a.revisit) return false;
      if (qSearch && !(q.text + ' ' + (a.answer || '') + ' ' + (a.comment || '') + ' ' + q.cat).toLowerCase().includes(qSearch)) return false;
      return true;
    });

    const ctxTitle = ctx === 'paygine'
      ? 'Paygine · Полный опросный лист (62 вопроса)'
      : `${targetScheme.code} · ${getEffective(targetScheme).title}`;

    const el = document.getElementById('viewQuestions');
    el.innerHTML = `
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">Универсальный опросный лист · Paygine (62) + портирование на любую схему</div>
          <h1>${esc(ctxTitle)}</h1>
          <p class="scheme-summary">Переключайте контекст между Paygine (62 вопроса) и любой из ${allSchemes.length} схем: система автоматически подставляет спецвопросы схемы и адаптированный банковский стандарт.</p>
        </div>
        <div class="summary-strip">
          <span class="stat-pill accent-green"><span>Прогресс:</span><span class="sp-val mono">${answeredCount} / ${visiblePool.length} (${pctDone}%)</span></span>
          <span class="stat-pill accent-amber"><span>Повторно обсудить:</span><span class="sp-val mono">${revisitCount}</span></span>
        </div>
      </div>

      <div class="q-progress-track"><div class="q-progress-fill" style="width:${pctDone}%;"></div></div>

      <!-- Context Switcher + Porting Controls -->
      <div class="card" style="padding:16px 18px;">
        <div class="q-toolbar" style="margin-bottom:12px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
            <label style="font-size:12px; font-weight:700; color:var(--text-soft); text-transform:uppercase;">Объект опроса:</label>
            <select id="qContextSelect" class="fee-select" style="width:auto; min-width:290px; padding:7px 11px; font-weight:600;">
              <option value="paygine" ${ctx === 'paygine' ? 'selected' : ''}>Paygine — эталонный опросный лист (62 вопроса)</option>
              ${allSchemes.map(s => `<option value="${s.id}" ${ctx === s.id ? 'selected' : ''}>${esc(s.code)} · ${esc(getEffective(s).shortTitle)} (портированный лист)</option>`).join('')}
            </select>
            ${ctx !== 'paygine' ? `
              <label style="font-size:12.5px; color:var(--text-muted); display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="checkbox" id="qToggleFull62" ${useFull62 ? 'checked' : ''} /> Расширить до всех 62 вопросов стандарта
              </label>
            ` : ''}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            ${ctx !== 'paygine' ? `<button class="btn sm" id="btnJumpToQScheme">Открыть схему ${esc(targetScheme.code)} →</button>` : ''}
            <button class="btn sm primary" id="btnToggleAddQ">${ico('plus', 13)} Добавить вопрос</button>
          </div>
        </div>

        <!-- Inline Add Custom Question Form -->
        <form id="addCustomQForm" class="hidden" style="display:grid; grid-template-columns:180px 1fr auto; gap:8px; margin-bottom:12px; padding-top:10px; border-top:1px solid var(--border);">
          <select id="newQCat" class="fee-select">
            ${['Спецвопросы схемы', 'Организационные', 'Банковская инфраструктура', 'Ввод и вывод денег', 'Комплаенс', 'Технические', 'Экономика'].map(c => `<option>${c}</option>`).join('')}
          </select>
          <input id="newQText" class="fee-input" placeholder="Введите формулировку нового вопроса партнёру..." required />
          <button type="submit" class="btn primary sm">Сохранить</button>
        </form>

        <!-- Category & Status Filters -->
        <div class="q-toolbar" style="margin-bottom:0;">
          <div class="segmented">
            ${cats.map(c => `<button class="seg-btn ${ui.qCat === c ? 'active' : ''}" data-qcat="${esc(c)}">${c === 'all' ? `Все (${visiblePool.length})` : esc(c)}</button>`).join('')}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <input id="qSearchInput" class="search-input" style="min-width:190px; padding:6px 11px;" value="${esc(ui.qSearch)}" placeholder="Поиск по вопросам..." />
            <select id="qStatusFilter" class="fee-select" style="width:auto;">
              <option value="all">Все статусы</option>
              ${STAGE2B.Q_STATUSES.map(st => `<option ${ui.qStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
            <label style="font-size:12px; color:var(--text-muted); display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
              <input type="checkbox" id="qOnlyRevisitCb" ${ui.qOnlyRevisit ? 'checked' : ''} /> Повторно
            </label>
            <label style="font-size:12px; color:var(--text-muted); display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
              <input type="checkbox" id="qShowHiddenCb" ${ui.qShowHidden ? 'checked' : ''} /> Скрытые (${hiddenCount})
            </label>
          </div>
        </div>
      </div>

      <!-- Questions List -->
      <div class="q-list">
        ${filtered.map(q => {
          const a = answers[q.qid] || {};
          const st = a.status || 'Не задан';
          const isOpen = Boolean(ui.qOpenIds[q.qid]);
          const stTone = st === 'Подтверждён' || st === 'Получен ответ' ? 'green' : (st === 'Повторно обсудить' ? 'amber' : 'neutral');
          return `
            <div class="q-item ${a.hidden ? 'q-hidden' : ''} ${a.revisit ? 'q-revisit' : ''}" data-qid="${esc(q.qid)}">
              <div class="q-head" data-qtoggle="${esc(q.qid)}">
                <span class="q-num">${esc(q.numLabel)}</span>
                <div class="q-title">
                  ${esc(q.text)}
                  ${a.answer ? `<div style="font-size:12px; font-weight:400; color:var(--primary); margin-top:3px;">Ответ: ${esc(a.answer.slice(0, 140))}${a.answer.length > 140 ? '…' : ''}</div>` : ''}
                </div>
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                  <span class="badge neutral" style="font-size:11px;">${esc(q.cat)}</span>
                  <span class="badge ${stTone}" style="font-size:11px;">${esc(st)}</span>
                  ${a.revisit ? '<span class="badge amber" style="font-size:11px;">Повторно</span>' : ''}
                </div>
              </div>

              ${isOpen ? `
                <div class="q-details">
                  <div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="num-field">
                      <label>Ответ партнёра</label>
                      <textarea rows="2" data-qfield="answer" placeholder="Зафиксируйте полученный ответ...">${esc(a.answer || '')}</textarea>
                    </div>
                    <div class="num-field internal-only">
                      <label>Внутренний комментарий</label>
                      <input type="text" data-qfield="comment" value="${esc(a.comment || '')}" placeholder="Заметка для команды / юристов..." />
                    </div>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:8px;">
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                      <div class="num-field">
                        <label>Статус</label>
                        <select data-qfield="status">${STAGE2B.Q_STATUSES.map(o => `<option ${o === st ? 'selected' : ''}>${o}</option>`).join('')}</select>
                      </div>
                      <div class="num-field">
                        <label>Дата ответа</label>
                        <input type="date" data-qfield="date" value="${esc(a.date || '')}" />
                      </div>
                    </div>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                      <div class="num-field">
                        <label>Ответственный</label>
                        <input type="text" data-qfield="owner" value="${esc(a.owner || '')}" placeholder="Кто ведёт" />
                      </div>
                      <div class="num-field">
                        <label>Источник подтверждения</label>
                        <input type="text" data-qfield="source" value="${esc(a.source || '')}" placeholder="Письмо / созвон / договор" />
                      </div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-top:4px;">
                      <label style="font-size:12px; color:var(--text-muted); display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                        <input type="checkbox" data-qfield="revisit" ${a.revisit ? 'checked' : ''} /> Отметить для повторного обсуждения
                      </label>
                      <button class="btn sm" data-qhide="${esc(q.qid)}">${a.hidden ? 'Восстановить вопрос' : 'Скрыть вопрос'}</button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('') || `<div class="card" style="padding:22px; text-align:center; color:var(--text-muted);">По выбранным фильтрам вопросов нет.</div>`}
      </div>
    `;

    // Bind Questions View Events
    document.getElementById('qContextSelect').addEventListener('change', (e) => {
      ui.qCtx = e.target.value; store.qCtx = ui.qCtx; saveStore(); ui.qCat = 'all'; ui.qOpenIds = {}; renderQuestionsView();
    });
    const fullCb = document.getElementById('qToggleFull62');
    if (fullCb) fullCb.addEventListener('change', (e) => {
      if (!store.questionFull62) store.questionFull62 = {};
      store.questionFull62[ctx] = e.target.checked; saveStore(); renderQuestionsView();
    });
    const jumpBtn = document.getElementById('btnJumpToQScheme');
    if (jumpBtn) jumpBtn.addEventListener('click', () => selectScheme(ctx, true));

    document.getElementById('btnToggleAddQ').addEventListener('click', () => {
      document.getElementById('addCustomQForm').classList.toggle('hidden');
    });
    document.getElementById('addCustomQForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const txt = document.getElementById('newQText').value.trim();
      if (!txt) return;
      if (!store.customQuestions[ctx]) store.customQuestions[ctx] = [];
      store.customQuestions[ctx].push({ qid: `${ctx}_cq_${Date.now()}`, cat: document.getElementById('newQCat').value, text: txt });
      saveStore(); renderQuestionsView();
    });

    el.querySelectorAll('[data-qcat]').forEach(b => b.addEventListener('click', () => { ui.qCat = b.dataset.qcat; renderQuestionsView(); }));
    document.getElementById('qSearchInput').addEventListener('input', (e) => { ui.qSearch = e.target.value; renderQuestionsView(); });
    document.getElementById('qStatusFilter').addEventListener('change', (e) => { ui.qStatus = e.target.value; renderQuestionsView(); });
    document.getElementById('qOnlyRevisitCb').addEventListener('change', (e) => { ui.qOnlyRevisit = e.target.checked; renderQuestionsView(); });
    document.getElementById('qShowHiddenCb').addEventListener('change', (e) => { ui.qShowHidden = e.target.checked; renderQuestionsView(); });

    el.querySelectorAll('[data-qtoggle]').forEach(h => h.addEventListener('click', () => {
      const qid = h.dataset.qtoggle;
      ui.qOpenIds[qid] = !ui.qOpenIds[qid];
      renderQuestionsView();
    }));

    el.querySelectorAll('.q-item').forEach(card => {
      const qid = card.dataset.qid;
      card.querySelectorAll('[data-qfield]').forEach(ctrl => ctrl.addEventListener('change', () => {
        if (!answers[qid]) answers[qid] = {};
        const f = ctrl.dataset.qfield;
        answers[qid][f] = ctrl.type === 'checkbox' ? ctrl.checked : ctrl.value;
        if (f === 'answer' && ctrl.value.trim() && (!answers[qid].status || answers[qid].status === 'Не задан')) {
          answers[qid].status = 'Получен ответ';
        }
        saveStore(); renderQuestionsView();
      }));
      const hBtn = card.querySelector('[data-qhide]');
      if (hBtn) hBtn.addEventListener('click', () => {
        if (!answers[qid]) answers[qid] = {};
        answers[qid].hidden = !answers[qid].hidden;
        saveStore(); renderQuestionsView();
      });
    });
  }

  // ---------- STAGE 2B-2: Unified Revisions & Tasks Center + TZ Generator ----------
  function renderRevisionsView() {
    const allSchemes = getAllSchemes();
    const todayIso = new Date().toISOString().slice(0, 10);
    const flat = [];
    allSchemes.forEach(s => {
      const se = getEffective(s);
      (store.comments[s.id] || []).forEach(c => {
        if (c.hidden) return;
        flat.push(Object.assign({}, c, { schemeId: s.id, schemeCode: s.code, schemeShort: se.shortTitle, schemeTitle: se.title }));
      });
    });

    const openTotal = flat.filter(x => !['Выполнен', 'Отклонён'].includes(x.status)).length;
    const overdueTotal = flat.filter(x => x.due && x.due < todayIso && !['Выполнен', 'Отклонён'].includes(x.status)).length;
    const q = (ui.revSearch || '').toLowerCase();

    const filtered = flat.filter(x => {
      if (ui.revFilterOpen && ['Выполнен', 'Отклонён'].includes(x.status)) return false;
      if (ui.revType !== 'all' && x.type !== ui.revType) return false;
      if (q && !(x.text + ' ' + x.schemeCode + ' ' + x.schemeTitle + ' ' + (x.owner || '') + ' ' + (x.target || '')).toLowerCase().includes(q)) return false;
      return true;
    });

    const selectedItems = filtered.filter(x => ui.revSelected[x.id]);
    const exportPool = selectedItems.length ? selectedItems : filtered;

    const el = document.getElementById('viewRevisions');
    el.innerHTML = `
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">Центр доработок и поручений · Автосбор со всех схем</div>
          <h1>Комментарии, задачи и генератор ТЗ</h1>
          <p class="scheme-summary">Все замечания и задачи со всех ${allSchemes.length} схем собираются сюда. Отмечайте нужные пункты и формируйте готовое ТЗ на доработку или протокол поручений.</p>
        </div>
        <div class="summary-strip">
          <span class="stat-pill"><span>Открыто:</span><span class="sp-val mono">${openTotal}</span></span>
          ${overdueTotal ? `<span class="stat-pill accent-amber"><span>Просрочено:</span><span class="sp-val mono">${overdueTotal}</span></span>` : ''}
          <button class="btn primary sm" id="btnGenTz">${ico('file', 13)} Сформировать ТЗ (${exportPool.length})</button>
          <button class="btn sm" id="btnGenProtocol">${ico('copy', 13)} Протокол поручений</button>
        </div>
      </div>

      <div class="card" style="padding:15px 18px;">
        <div class="q-toolbar" style="margin-bottom:0;">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <input id="revSearchInp" class="search-input" style="min-width:230px; padding:6px 11px;" value="${esc(ui.revSearch)}" placeholder="Поиск по схеме, тексту, ответственному..." />
            <select id="revTypeSel" class="fee-select" style="width:auto;">
              <option value="all">Все типы</option>
              ${['Комментарий', 'Замечание', 'Вопрос', 'Поручение', 'Доработка', 'Итог переговоров', 'Решение', 'Новая идея'].map(t => `<option ${ui.revType === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <label style="font-size:12.5px; color:var(--text-muted); display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
              <input type="checkbox" id="revOpenCb" ${ui.revFilterOpen ? 'checked' : ''} /> Только открытые
            </label>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn sm" id="btnRevSelAll">Выбрать все (${filtered.length})</button>
            <button class="btn sm ghost" id="btnRevClearSel">Снять выбор</button>
          </div>
        </div>
      </div>

      <div>
        ${filtered.map(it => {
          const isOverdue = Boolean(it.due && it.due < todayIso && !['Выполнен', 'Отклонён'].includes(it.status));
          return `
            <div class="rev-item ${isOverdue ? 'overdue' : ''}">
              <input type="checkbox" data-revsel="${esc(it.id)}" ${ui.revSelected[it.id] ? 'checked' : ''} style="margin-top:4px;" />
              <div>
                <div class="badge-row" style="margin-bottom:6px;">
                  <span class="badge mono">${esc(it.schemeCode)} · ${esc(it.schemeShort)}</span>
                  <span class="badge neutral">${esc(it.type)}</span>
                  <span class="badge ${it.priority === 'Высокий' ? 'amber' : 'neutral'}">${esc(it.priority)}</span>
                  ${isOverdue ? '<span class="badge rose">Просрочено</span>' : ''}
                </div>
                <div style="font-size:13.5px; color:var(--heading); font-weight:500; margin-bottom:5px;">${esc(it.text)}</div>
                <div style="font-size:12px; color:var(--text-soft);">
                  Узел: <strong>${esc(it.target)}</strong> · Отв.: ${esc(it.owner || '—')} · Срок: ${esc(it.due || '—')} · Создано: ${esc(it.createdAt)}
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-end;">
                <select class="fee-select" style="width:150px;" data-revstatus="${esc(it.id)}" data-revsid="${esc(it.schemeId)}">
                  ${['Новый', 'Требует обсуждения', 'Принят в работу', 'На доработке', 'Выполнен', 'Отклонён', 'Отложен'].map(st => `<option ${st === it.status ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
                <button class="btn sm" data-revjump="${esc(it.schemeId)}">К схеме →</button>
              </div>
            </div>
          `;
        }).join('') || `
          <div class="card" style="padding:28px; text-align:center;">
            <div style="font-size:14.5px; font-weight:600; color:var(--heading); margin-bottom:6px;">Пока нет открытых замечаний</div>
            <div style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">Откройте любую схему и нажмите кнопку комментариев в верхней панели — все замечания и задачи автоматически появятся здесь.</div>
            <button class="btn primary sm" id="btnRevAddFirst">Добавить комментарий к текущей схеме</button>
          </div>
        `}
      </div>
    `;

    document.getElementById('revSearchInp').addEventListener('input', (e) => { ui.revSearch = e.target.value; renderRevisionsView(); });
    document.getElementById('revTypeSel').addEventListener('change', (e) => { ui.revType = e.target.value; renderRevisionsView(); });
    document.getElementById('revOpenCb').addEventListener('change', (e) => { ui.revFilterOpen = e.target.checked; renderRevisionsView(); });
    document.getElementById('btnRevSelAll').addEventListener('click', () => { filtered.forEach(x => { ui.revSelected[x.id] = true; }); renderRevisionsView(); });
    document.getElementById('btnRevClearSel').addEventListener('click', () => { ui.revSelected = {}; renderRevisionsView(); });

    document.getElementById('btnGenTz').addEventListener('click', () => {
      const txt = STAGE2B.buildRevisionsExport('tz', exportPool);
      openTextExportModal(`ТЗ на доработку (${exportPool.length} задач)`, txt, `tz-strategy-2027-${todayIso}.txt`);
    });
    document.getElementById('btnGenProtocol').addEventListener('click', () => {
      const txt = STAGE2B.buildRevisionsExport('protocol', exportPool);
      openTextExportModal(`Протокол поручений (${exportPool.length} пунктов)`, txt, `protocol-2027-${todayIso}.txt`);
    });

    const addFirst = document.getElementById('btnRevAddFirst');
    if (addFirst) addFirst.addEventListener('click', () => openCommentsDrawer('Вся схема'));

    el.querySelectorAll('[data-revsel]').forEach(cb => cb.addEventListener('change', () => {
      ui.revSelected[cb.dataset.revsel] = cb.checked; renderRevisionsView();
    }));
    el.querySelectorAll('[data-revstatus]').forEach(sel => sel.addEventListener('change', () => {
      const list = store.comments[sel.dataset.revsid] || [];
      const item = list.find(x => x.id === sel.dataset.revstatus);
      if (item) { item.status = sel.value; saveStore(); renderTopBarAndDrawer(); renderRevisionsView(); }
    }));
    el.querySelectorAll('[data-revjump]').forEach(b => b.addEventListener('click', () => selectScheme(b.dataset.revjump, true)));
  }

  // ---------- STAGE 2B-3: Side-by-Side Scheme Comparison + Speed-vs-Cost SVG Matrix ----------
  function renderCompareView() {
    const all = getAllSchemes();
    if (!Array.isArray(store.compareIds) || !store.compareIds.length) store.compareIds = ['s01', 's02', 's03', 's06'];
    const picked = store.compareIds.map(id => all.find(s => s.id === id)).filter(Boolean);
    const rows = picked.map(s => {
      const eff = getEffective(s);
      const calc = calcEcon(eff.econ, eff.feeItems);
      return {
        scheme: s,
        code: s.code,
        eff,
        calc,
        costPct: calc.effectiveCostPct,
        weeks: STAGE2B.estimateWeeks(eff.timeline)
      };
    });

    const el = document.getElementById('viewCompare');
    el.innerHTML = `
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">Матрица сравнения · Выбор приоритетов на 2027 год</div>
          <h1>Сравнение схем по ставке, срокам и рискам</h1>
          <p class="scheme-summary">Выберите от 2 до 6 схем — система построит карту «Срок запуска × Ставка» и сопоставит экономику, роль МОСТА и слабые места бок о бок.</p>
        </div>
        <div class="summary-strip">
          <button class="btn sm" data-cmppreset="top">Приоритетные (S01–S04)</button>
          <button class="btn sm" data-cmppreset="paygine">Семейство Paygine (S06–S10)</button>
          <button class="btn sm" data-cmppreset="fast">Быстрые ≤ 8 нед.</button>
        </div>
      </div>

      <div class="card" style="padding:16px 18px;">
        <div style="font-size:12px; font-weight:700; color:var(--text-soft); text-transform:uppercase; margin-bottom:8px;">Выберите схемы для сравнения (активно: ${picked.length}):</div>
        <div class="cmp-pick-grid">
          ${all.map(s => {
            const on = store.compareIds.includes(s.id);
            return `<button class="chip ${on ? 'active' : ''}" data-cmptog="${esc(s.id)}">${esc(s.code)} · ${esc(getEffective(s).shortTitle)}</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Visual Positioning Matrix -->
      <section class="card">
        <div class="card-header">
          <strong style="font-size:14.5px; color:var(--heading);">Карта позиционирования: Скорость запуска (нед.) × Себестоимость (%)</strong>
          <span class="badge mono">Оптимум: ≤ 8 нед. и ≤ 0,30%</span>
        </div>
        <div class="card-body">
          ${STAGE2B.renderCompareMatrixSvg(rows)}
        </div>
      </section>

      <!-- Side-by-Side Table -->
      <section class="card">
        <div class="card-body cmp-table-wrap">
          <table class="cmp-tbl">
            <thead>
              <tr>
                <th>Параметр</th>
                ${rows.map(r => `<th><button class="btn sm ghost" style="padding:0; font-weight:700; color:var(--heading);" data-cmpopen="${esc(r.scheme.id)}">${esc(r.code)} · ${esc(r.eff.shortTitle)} →</button></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              <tr><td>Себестоимость (%)</td>${rows.map(r => `<td class="mono" style="font-weight:700; color:${r.costPct <= 0.32 ? 'var(--primary)' : 'var(--amber)'};">${fmt(r.costPct, 2)}%</td>`).join('')}</tr>
              <tr><td>Расход / мес (22 дн.)</td>${rows.map(r => `<td class="mono">${fmtRub(r.calc.totalCostMon)}</td>`).join('')}</tr>
              <tr class="internal-only"><td>Наша маржа / мес</td>${rows.map(r => `<td class="mono" style="color:var(--primary); font-weight:700;">${fmtRub(r.calc.opProfitMon)}</td>`).join('')}</tr>
              <tr><td>Срок запуска</td>${rows.map(r => `<td class="mono" style="font-weight:700;">${esc(r.eff.timeline.summary)}</td>`).join('')}</tr>
              <tr><td>Факт по проекту</td>${rows.map(r => `<td><span class="badge neutral">${esc(r.eff.actualStatus)}</span></td>`).join('')}</tr>
              <tr><td>Решение</td>${rows.map(r => `<td><span class="badge ${r.eff.decision === 'Приоритет №1' ? 'green' : 'amber'}">${esc(r.eff.decision)}</span></td>`).join('')}</tr>
              <tr><td>Юрисдикции</td>${rows.map(r => `<td>${esc(r.scheme.jurisdictions.join(' → '))}</td>`).join('')}</tr>
              <tr><td>Роль МОСТА</td>${rows.map(r => `<td style="font-size:12px; color:var(--text-muted);">${esc(r.scheme.ai.needMost)}</td>`).join('')}</tr>
              <tr><td>Главный плюс</td>${rows.map(r => `<td style="font-size:12px;">${esc(r.scheme.ai.advantage)}</td>`).join('')}</tr>
              <tr><td>Слабое место</td>${rows.map(r => `<td style="font-size:12px; color:var(--amber);">${esc(r.scheme.ai.weakness)}</td>`).join('')}</tr>
              <tr><td>Проверить первым</td>${rows.map(r => `<td style="font-size:12px; color:var(--text-muted);">${esc(r.scheme.ai.checkFirst)}</td>`).join('')}</tr>
            </tbody>
          </table>
        </div>
      </section>
    `;

    el.querySelectorAll('[data-cmptog]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.cmptog;
      if (store.compareIds.includes(id)) {
        if (store.compareIds.length > 1) store.compareIds = store.compareIds.filter(x => x !== id);
      } else {
        if (store.compareIds.length >= 6) store.compareIds.shift();
        store.compareIds.push(id);
      }
      saveStore(); renderCompareView();
    }));

    el.querySelectorAll('[data-cmppreset]').forEach(b => b.addEventListener('click', () => {
      const p = b.dataset.cmppreset;
      if (p === 'top') store.compareIds = ['s01', 's02', 's03', 's04'];
      else if (p === 'paygine') store.compareIds = ['s06', 's07', 's08', 's09', 's10'];
      else if (p === 'fast') store.compareIds = all.filter(s => STAGE2B.estimateWeeks(getEffective(s).timeline) <= 8).slice(0, 6).map(s => s.id);
      saveStore(); renderCompareView();
    }));

    el.querySelectorAll('[data-cmpopen]').forEach(b => b.addEventListener('click', () => selectScheme(b.dataset.cmpopen, true)));
  }

  function renderAll() {
    applyDesignAttrs();
    document.getElementById('viewSingle').classList.toggle('hidden', store.viewMode !== 'single');
    document.getElementById('viewOverview').classList.toggle('hidden', store.viewMode !== 'overview');
    document.getElementById('viewBuilder').classList.toggle('hidden', store.viewMode !== 'builder');
    document.getElementById('viewQuestions').classList.toggle('hidden', store.viewMode !== 'questions');
    document.getElementById('viewRevisions').classList.toggle('hidden', store.viewMode !== 'revisions');
    document.getElementById('viewCompare').classList.toggle('hidden', store.viewMode !== 'compare');
    renderTopBarAndDrawer();
    if (store.viewMode === 'single') renderSingleView();
    else if (store.viewMode === 'overview') renderOverview();
    else if (store.viewMode === 'builder') renderBuilderView();
    else if (store.viewMode === 'questions') renderQuestionsView();
    else if (store.viewMode === 'revisions') renderRevisionsView();
    else if (store.viewMode === 'compare') renderCompareView();
  }

  // ---------- Global Events ----------
  document.getElementById('btnOverview').addEventListener('click', () => { store.viewMode = store.viewMode === 'overview' ? 'single' : 'overview'; saveStore(); renderAll(); });
  document.getElementById('btnBuilder').addEventListener('click', () => { store.viewMode = store.viewMode === 'builder' ? 'single' : 'builder'; saveStore(); renderAll(); });
  document.getElementById('btnQuestions').addEventListener('click', () => { store.viewMode = store.viewMode === 'questions' ? 'single' : 'questions'; saveStore(); renderAll(); });
  document.getElementById('btnRevisions').addEventListener('click', () => { store.viewMode = store.viewMode === 'revisions' ? 'single' : 'revisions'; saveStore(); renderAll(); });
  document.getElementById('btnCompare').addEventListener('click', () => { store.viewMode = store.viewMode === 'compare' ? 'single' : 'compare'; saveStore(); renderAll(); });

  const closeTxtModal = () => document.getElementById('textExportModal').classList.remove('open');
  document.getElementById('closeTextExportModal').addEventListener('click', closeTxtModal);
  document.getElementById('textExportModal').addEventListener('click', (e) => { if (e.target.id === 'textExportModal') closeTxtModal(); });
  document.getElementById('btnCopyExportTxt').addEventListener('click', () => {
    const val = document.getElementById('textExportArea').value;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).catch(() => {});
    const btn = document.getElementById('btnCopyExportTxt');
    btn.textContent = 'Скопировано';
    setTimeout(() => { btn.textContent = 'Скопировать текст'; }, 1800);
  });
  document.getElementById('btnDownloadExportTxt').addEventListener('click', () => {
    const blob = new Blob([document.getElementById('textExportArea').value], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ui.exportFileName; a.click();
  });
  document.getElementById('btnDrawerList').addEventListener('click', () => {
    closeDrawers(); renderTopBarAndDrawer();
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('listDrawer').classList.add('open');
  });
  document.getElementById('btnSettings').addEventListener('click', openSettingsDrawer);
  document.getElementById('topHiddenBadge').addEventListener('click', () => { store.showHidden = !store.showHidden; store.viewMode = 'overview'; saveStore(); renderAll(); });
  document.getElementById('btnPrevScheme').addEventListener('click', () => stepScheme(-1));
  document.getElementById('btnNextScheme').addEventListener('click', () => stepScheme(1));
  document.getElementById('btnComments').addEventListener('click', () => openCommentsDrawer('Вся схема'));
  document.getElementById('btnOnePage').addEventListener('click', () => {
    const html = buildOnePageHtml();
    document.getElementById('onePageHost').innerHTML = html;
    document.getElementById('printRoot').innerHTML = html;
    document.getElementById('onePageModal').classList.add('open');
  });
  document.getElementById('btnPrintNow').addEventListener('click', () => window.print());
  document.getElementById('closeOnePageModal').addEventListener('click', () => document.getElementById('onePageModal').classList.remove('open'));
  document.getElementById('onePageModal').addEventListener('click', (e) => { if (e.target.id === 'onePageModal') e.target.classList.remove('open'); });

  document.getElementById('drawerBackdrop').addEventListener('click', closeDrawers);
  document.getElementById('closeListDrawer').addEventListener('click', closeDrawers);
  document.getElementById('closeSettingsDrawer').addEventListener('click', closeDrawers);
  document.getElementById('closeNodeDrawer').addEventListener('click', closeDrawers);
  document.getElementById('closeCommentsDrawer').addEventListener('click', closeDrawers);
  document.getElementById('drawerSearch').addEventListener('input', renderTopBarAndDrawer);
  document.getElementById('drawerShowHidden').addEventListener('change', (e) => { store.showHidden = e.target.checked; saveStore(); renderAll(); });

  document.getElementById('hideDuration').addEventListener('change', (e) => { document.getElementById('hideUntilDate').classList.toggle('hidden', e.target.value !== 'date'); });
  const closeHide = () => document.getElementById('hideModal').classList.remove('open');
  document.getElementById('closeHideModal').addEventListener('click', closeHide);
  document.getElementById('cancelHideBtn').addEventListener('click', closeHide);
  document.getElementById('confirmHideBtn').addEventListener('click', () => {
    const id = ui.hideTargetId;
    const mode = document.getElementById('hideDuration').value;
    let untilTs = null;
    if (mode === 'tomorrow') untilTs = Date.now() + 24 * 3600 * 1000;
    else if (mode === 'week') untilTs = Date.now() + 7 * 24 * 3600 * 1000;
    else if (mode === 'date') { const val = document.getElementById('hideUntilDate').value; if (val) untilTs = new Date(val + 'T23:59:59').getTime(); }
    store.hidden[id] = { mode, untilTs, reason: document.getElementById('hideReason').value.trim(), hiddenAt: Date.now() };
    saveStore(); closeHide();
    if (store.activeSchemeId === id && !store.showHidden) { const vis = getVisibleSchemes(); if (vis.length) store.activeSchemeId = vis[0].id; }
    renderAll();
  });

  document.getElementById('commentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = store.activeSchemeId;
    const text = document.getElementById('cText').value.trim();
    if (!text) return;
    if (!store.comments[id]) store.comments[id] = [];
    store.comments[id].unshift({
      id: 'c_' + Date.now(), author: 'Руководство', isAi: false,
      type: document.getElementById('cType').value, priority: document.getElementById('cPriority').value,
      target: document.getElementById('cTargetNode').value, text,
      owner: document.getElementById('cOwner').value.trim(), due: document.getElementById('cDue').value,
      status: 'Новый', hidden: false,
      createdAt: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    });
    document.getElementById('cText').value = '';
    saveStore(); renderCommentsList(); renderTopBarAndDrawer();
    if (store.viewMode === 'single') renderSingleView();
  });
  document.getElementById('filterOpenComments').addEventListener('change', renderCommentsList);
  document.getElementById('showHiddenComments').addEventListener('change', renderCommentsList);

  document.getElementById('btnExportState').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `alfabroker-strategy-2027-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  });
  document.getElementById('btnImportState').addEventListener('click', () => document.getElementById('importFileInput').click());
  document.getElementById('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = () => { try { const parsed = JSON.parse(r.result); if (parsed && typeof parsed === 'object') { store = Object.assign(defaultStore(), parsed); saveStore(); renderAll(); } } catch (_) {} };
    r.readAsText(file);
  });

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'Escape') { closeDrawers(); closeHide(); closeTxtModal(); document.getElementById('onePageModal').classList.remove('open'); }
    if (store.viewMode === 'single' && e.key === 'ArrowRight') stepScheme(1);
    if (store.viewMode === 'single' && e.key === 'ArrowLeft') stepScheme(-1);
  });

  renderAll();
  startSim();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitAllSvgTexts(document.getElementById('schemeSvg')));
})();
