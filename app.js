(function () {
  const STORAGE_KEY = 'alfa_strategy_2027_stage1_v3';
  const LEGACY_KEYS = ['alfa_strategy_2027_stage1_v2', 'alfa_strategy_2027_stage1_v1'];
  const SCHEMES = window.SCHEMES_DATA || [];
  const STAGE2 = window.STAGE2_MODULES;
  const STAGE2B = window.STAGE2B_MODULES;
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
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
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
    s15: { summary: '9–18 мес.', contractW: 24, techW: 16, pilotW: 8, targetDate: '', blocker: 'Лицензирование собственной ПО/НКО и требования к капиталу' }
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
      demoMode: false,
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

  function loadStore() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const k of LEGACY_KEYS) {
          raw = localStorage.getItem(k);
          if (raw) break;
        }
      }
      if (raw) {
        const parsed = JSON.parse(raw);
        const merged = Object.assign(defaultStore(), parsed);
        if (!DESIGN_STYLES.some(s => s.id === merged.style)) merged.style = 'neo';
        if (!DESIGN_PALETTES.some(p => p.id === merged.palette)) merged.palette = 'ice';
        if (!DESIGN_FONTS.some(f => f.id === merged.font)) merged.font = 'soft';
        return merged;
      }
    } catch (_) {}
    return defaultStore();
  }

  let store = loadStore();

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {}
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

  // Runtime transient UI state (hydrated from persistent store)
  const initPref = (store.schemePrefs && store.schemePrefs[store.activeSchemeId]) || {};
  const ui = {
    variantIdx: Number(initPref.variantIdx) || 0,
    direction: initPref.direction || 'in',
    mostMode: initPref.mostMode || 'without',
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
    palMenuOpen: false
  };

  function persistSchemePref() {
    if (!store.schemePrefs) store.schemePrefs = {};
    store.schemePrefs[store.activeSchemeId] = {
      variantIdx: ui.variantIdx,
      direction: ui.direction,
      mostMode: ui.mostMode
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
    return {
      readiness: ov.readiness || scheme.readiness,
      actualStatus: ov.actualStatus || scheme.actualStatus,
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
        title: 'Включён режим «С МОСТОМ» — проверьте добавленную ценность',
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

  // ---------- Build 5 Participant Nodes (clean text, linear icon keys) ----------
  function buildNodes(scheme, variant, eff, calc) {
    const isWithMost = ui.mostMode === 'with';
    const isOut = ui.direction === 'out';
    return {
      client_rf: {
        id: 'client_rf', icon: 'user',
        badge: isOut ? 'Физлицо РФ (Получатель)' : 'Физлицо — резидент РФ',
        title: isOut ? 'Получатель возврата (RUB)' : 'Отправитель (RUB)',
        line1: 'Личный счёт / карта банка РФ',
        line2: isOut ? 'Зачисление на счёт в РФ (115-ФЗ)' : 'Паспорт РФ · СБП / перевод',
        meta: {
          title: 'Физическое лицо — резидент РФ', jurisdiction: 'Российская Федерация',
          role: isOut ? 'Получатель обратного вывода собственных средств в РФ' : 'Инициатор перевода собственных рублевых средств',
          legalStatus: 'Налоговый и валютный резидент РФ',
          moneyIn: isOut ? 'RUB из зарубежного банка (возврат/вывод)' : '— (исходный источник)',
          moneyOut: isOut ? '—' : 'RUB с личного счёта/карты в банке РФ',
          legalBasis: 'Перевод собственных средств (Transfer to Self)',
          fee: `Итоговая клиентская ставка: ${fmt(calc.clientRatePct, 2)}% (расчёт)`,
          openQuestions: isOut ? 'Подтверждающие документы для банка-получателя РФ по 115-ФЗ' : 'Соблюдение лимитов ЦБ РФ и совпадение ФИО',
          agreements: 'Клиентская оферта'
        }
      },
      platform: {
        id: 'platform', icon: isWithMost ? 'bridge' : 'building',
        badge: isWithMost ? 'МОСТ · Фиатный слой / UI' : 'ОсОО «АльфаБрокер» (КР)',
        title: isWithMost ? 'МОСТ (Без крипты)' : 'АльфаБрокер',
        line1: isWithMost ? '• Клиентский интерфейс и KYC' : '• Онбординг и первичный KYC',
        line2: isWithMost ? '• Роль: IT / Агент / White Label' : '• Сверка: ФИО РФ = ФИО КР',
        line3: isWithMost ? '• Режим: с участием МОСТА' : '• Прямая схема (без МОСТА)',
        meta: {
          title: isWithMost ? 'МОСТ (Опциональная фиатная надстройка)' : 'ОсОО «АльфаБрокер» (Прямое взаимодействие)',
          jurisdiction: isWithMost ? `Выбор юрисдикции (${scheme.jurisdictions.join(' / ')})` : 'Кыргызская Республика',
          role: isWithMost ? scheme.roleMostWith : scheme.roleMostWithout,
          legalStatus: isWithMost ? 'IT-компания / БПА / White Label / Лицензируемое лицо' : 'Лицензированный брокер КР',
          moneyIn: isWithMost ? 'Оптимально: 0 ₽ на себя (только IT/UI и ордера)' : 'Отдельный этап: пополнение брокерского счёта из банка КР',
          moneyOut: isWithMost ? 'Платёжные инструкции / API-ордера' : 'Вывод по поручению клиента',
          legalBasis: isWithMost ? 'Технологический / агентский договор с партнёром' : 'Брокерский договор (КР)',
          fee: `Наша маржа: ${fmt(calc.marginPct, 2)}% (${fmtRub(calc.opProfitDay)}/д)`,
          openQuestions: isWithMost ? 'Окупает ли добавление юрлица МОСТ его юридический и комиссионный оверхед?' : 'Нужна ли российская IT-обвязка для договора с банком РФ?',
          agreements: scheme.statusNote
        }
      },
      partner: {
        id: 'partner', icon: 'landmark',
        badge: cleanText(variant.partnerBadge),
        title: cleanText(variant.partnerName),
        legal: cleanText(variant.partnerLegal),
        bullets: (variant.partnerBullets || []).map(cleanText),
        meta: Object.assign({ title: cleanText(variant.partnerName) }, variant.partnerMeta)
      },
      target_bank: {
        id: 'target_bank', icon: 'landmark',
        badge: 'Принимающий банк / контур',
        title: cleanText(scheme.targetBank.name),
        line1: cleanText(variant.targetBankLine || scheme.targetBank.bullets[0]),
        line2: cleanText(scheme.targetBank.bullets[1] || ''),
        line3: cleanText(scheme.targetBank.bullets[2] || ''),
        meta: Object.assign({ title: cleanText(scheme.targetBank.name) }, scheme.targetBank.meta)
      },
      dest_account: {
        id: 'dest_account', icon: 'card',
        badge: isOut ? 'Источник вывода (счёт клиента)' : 'Конечный счёт (Transfer to Self)',
        title: cleanText(scheme.destAccount.name),
        line1: cleanText(scheme.destAccount.bullets[0] || ''),
        line2: cleanText(scheme.destAccount.bullets[1] || ''),
        line3: cleanText(scheme.destAccount.bullets[2] || '• Этап 2 → АльфаБрокер (отдельно)'),
        meta: Object.assign({ title: cleanText(scheme.destAccount.name) }, scheme.destAccount.meta)
      }
    };
  }

  // ---------- Simulation Steps ----------
  function buildSimSteps(scheme, variant, calc) {
    const isOut = ui.direction === 'out';
    const isWithMost = ui.mostMode === 'with';
    const actorName = isWithMost ? 'МОСТ' : 'АльфаБрокер';
    const feeRub = ui.simAmount * (calc.effectiveCostPct / 100);
    const netRub = Math.max(0, ui.simAmount - feeRub);

    if (ui.simScenario === 'refund') {
      return [
        { label: '1. Ордер', title: `Шаг 1. Создание заявки в ${actorName}`, desc: `Клиент инициирует перевод ${fmt(ui.simAmount)} ₽. Сформирован KYC-пакет и API-ордер.`, nodes: ['client_rf', 'platform'], paths: ['path-api-1', 'path-api-2'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Приём', title: `Шаг 2. Приём средств в ${variant.partnerName}`, desc: `Средства ${fmt(ui.simAmount)} ₽ поступили на приёмный контур (${variant.railInSub}).`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
        { label: '3. Отправка', title: `Шаг 3. Передача в ${scheme.targetBank.name}`, desc: `Партнёр направляет перевод по каналу «${variant.railCrossSub}».`, nodes: ['partner', 'target_bank'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '4. Ошибка', isErr: true, title: 'Шаг 4. Отказ зачисления (несовпадение ФИО / реквизитов)', desc: `Принимающий банк отклоняет зачисление из-за несовпадения реквизитов или статуса счёта.`, nodes: ['target_bank'], paths: ['path-unconf-1'], feeShown: feeRub, balance: netRub },
        { label: '5. Возврат', isErr: true, title: 'Шаг 5. Автоматический возврат средств (T+1 / T+3)', desc: `Средства возвращаются по корсчёту в ${variant.partnerName} с фиксацией причины возврата.`, nodes: ['target_bank', 'partner'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '6. Вернулись', title: 'Шаг 6. Возврат клиенту в РФ + Webhook', desc: `Клиент получает возврат на исходный счёт РФ; статус RETURNED передаётся в ${actorName}.`, nodes: ['partner', 'client_rf', 'platform'], paths: ['path-money-1', 'path-api-3'], feeShown: 0, balance: ui.simAmount }
      ];
    }
    if (ui.simScenario === 'hold') {
      return [
        { label: '1. Ордер', title: `Шаг 1. Создание заявки в ${actorName}`, desc: `Клиент отправляет поручение на ${fmt(ui.simAmount)} ₽ с базовыми данными KYC.`, nodes: ['client_rf', 'platform'], paths: ['path-api-1', 'path-api-2'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Приём', title: `Шаг 2. Поступление RUB в ${variant.partnerName}`, desc: `Деньги (${fmt(ui.simAmount)} ₽) зачислены на приёмный контур партнёра.`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
        { label: '3. HOLD', isErr: true, title: 'Шаг 3. Приостановка по 115-ФЗ / AML-триггеру', desc: `Сработало правило финмониторинга (дневной лимит или нетипичная сумма). Платёж переведён в статус HOLD.`, nodes: ['partner'], paths: ['path-api-3'], feeShown: 0, balance: ui.simAmount },
        { label: '4. Запрос', isErr: true, title: `Шаг 4. Запрос документов через API ${actorName}`, desc: `Партнёр отправляет webhook HOLD_DOC_REQUIRED: запрос подтверждения источника средств.`, nodes: ['partner', 'platform', 'client_rf'], paths: ['path-api-3', 'path-api-1'], feeShown: 0, balance: ui.simAmount },
        { label: '5. Решение', title: 'Шаг 5. Комплаенс-разбор (SLA 2–24 ч)', desc: `Офицер финмониторинга проверяет документы: разблокировка в КР или отказ с возвратом.`, nodes: ['partner'], paths: ['path-api-2'], feeShown: feeRub, balance: netRub },
        { label: '6. Итог', title: 'Шаг 6. Закрытие инцидента и запись в журнал', desc: `Платёж завершён или безопасно возвращён с записью в аудит-лог.`, nodes: ['partner', 'platform'], paths: ['path-api-3'], feeShown: feeRub, balance: netRub }
      ];
    }
    if (isOut) {
      return [
        { label: '1. Заявка', title: `Шаг 1. Заявка на обратный вывод (${actorName})`, desc: `Клиент инициирует обратный вывод ${fmt(ui.simAmount)} ₽ со счёта в ${scheme.targetBank.name} на счёт в банке РФ.`, nodes: ['dest_account', 'platform'], paths: ['path-api-4', 'path-api-2'], feeShown: 0, balance: ui.simAmount },
        { label: '2. Списание', title: `Шаг 2. Списание со счёта клиента в ${scheme.targetBank.name}`, desc: `Зарубежный банк списывает ${fmt(ui.simAmount)} ₽ с основанием «возврат собственных средств».`, nodes: ['dest_account', 'target_bank'], paths: ['path-money-3'], feeShown: 0, balance: ui.simAmount },
        { label: '3. Обратный мост', title: `Шаг 3. Обратный перевод → ${variant.partnerName}`, desc: `Перевод RUB по корсчёту в обратном направлении с пакетом документов для комплаенса РФ.`, nodes: ['target_bank', 'partner'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
        { label: '4. 115-ФЗ РФ', title: 'Шаг 4. Входящий контроль 115-ФЗ в РФ', desc: `${variant.partnerName} проверяет ФИО и удерживает себестоимость ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(feeRub)}).`, nodes: ['partner'], paths: ['path-fee-1'], feeShown: feeRub, balance: netRub },
        { label: '5. Выплата', title: 'Шаг 5. Зачисление на счёт клиента в банке РФ', desc: `Чистая сумма ${fmt(netRub)} ₽ зачисляется на личный рублёвый счёт клиента в РФ.`, nodes: ['partner', 'client_rf'], paths: ['path-money-1'], feeShown: feeRub, balance: netRub },
        { label: '6. Вебхук', title: `Шаг 6. Подтверждение и сверка реестра`, desc: `Финальный статус CREDITED_RF передаётся в ${actorName}.`, nodes: ['client_rf', 'platform'], paths: ['path-api-3', 'path-api-1'], feeShown: feeRub, balance: netRub }
      ];
    }
    return [
      { label: '1. KYC', title: `Шаг 1. Инициация в ${actorName} и сверка KYC`, desc: `Клиент создаёт заявку на ${fmt(ui.simAmount)} ₽. Проверяется паспорт РФ и совпадение ФИО; API-ордер уходит партнёру.`, nodes: ['client_rf', 'platform'], paths: ['path-api-1', 'path-api-2'], feeShown: 0, balance: ui.simAmount },
      { label: '2. Приём', title: `Шаг 2. Приём рублей в РФ (${variant.railInSub})`, desc: `Клиент оплачивает ${fmt(ui.simAmount)} ₽. Деньги поступают на приёмный контур ${variant.partnerName}.`, nodes: ['client_rf', 'partner'], paths: ['path-money-1'], feeShown: 0, balance: ui.simAmount },
      { label: '3. 115-ФЗ', title: 'Шаг 3. Комплаенс 115-ФЗ и контроль лимитов', desc: `${variant.partnerName} проверяет KYC-пакет, статус Transfer to Self и лимиты ЦБ РФ.`, nodes: ['partner'], paths: ['path-api-2'], feeShown: 0, balance: ui.simAmount },
      { label: '4. Комиссия', title: 'Шаг 4. Расчёт комиссий и клиринг', desc: `Удерживается расчётная себестоимость маршрута ${fmt(calc.effectiveCostPct, 2)}% (${fmtRub(feeRub)} с ${fmtRub(ui.simAmount)}).`, nodes: ['partner'], paths: ['path-fee-1'], feeShown: feeRub, balance: netRub },
      { label: '5. Перевод', title: `Шаг 5. Перевод RUB → ${scheme.targetBank.name}`, desc: `Средства (${fmt(netRub)} ₽) направляются через «${variant.railCrossSub}» в RUB без FX-потерь.`, nodes: ['partner', 'target_bank'], paths: ['path-money-2'], feeShown: feeRub, balance: netRub },
      { label: '6. Зачислено', title: 'Шаг 6. Зачисление на счёт клиента и Webhook', desc: `Зачислено ${fmt(netRub)} ₽ на личный счёт клиента. Статус возвращается в ${actorName}.`, nodes: ['target_bank', 'dest_account', 'platform'], paths: ['path-money-3', 'path-api-4', 'path-api-3'], feeShown: feeRub, balance: netRub }
    ];
  }

  // ---------- Render SVG Diagram (adapts cleanly to Neo / Satin / Bento + 5 Palettes + Monochrome Linear Icons) ----------
  function renderSvgHtml(scheme, variant, nodes, calc, idPrefix) {
    const p = idPrefix || 'sc';
    const isOut = ui.direction === 'out';
    const isNeo = store.style === 'neo';
    const sh = (SVG_SHADOWS[store.palette] || SVG_SHADOWS.ice)[store.theme] || SVG_SHADOWS.ice.light;
    const nodeFilter = isNeo ? `filter="url(#${p}_neoOut)"` : `filter="url(#${p}_softCard)"`;
    const pillFilter = isNeo ? `filter="url(#${p}_neoPill)"` : '';
    const crossText = isOut ? scheme.crossLabelOut : scheme.crossLabel;
    const m1End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const m2End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const m3End = isOut ? `marker-start="url(#${p}_arrowGreen)"` : `marker-end="url(#${p}_arrowGreen)"`;
    const warnClass = scheme.unconfirmedLinks ? 'warn-node' : '';

    return `
      <svg id="${p === 'sc' ? 'schemeSvg' : p + 'Svg'}" class="flow-svg" viewBox="0 0 1240 470" xmlns="http://www.w3.org/2000/svg">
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
          <marker id="${p}_arrowRose" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rose)" /></marker>
        </defs>

        <!-- Jurisdiction Zones -->
        <rect x="14" y="14" width="726" height="442" rx="18" fill="var(--zone-bg)" stroke="var(--border)" stroke-dasharray="5 5" />
        <text x="32" y="38" fill="var(--primary)" font-size="11.5" font-weight="700" letter-spacing="0.04em" data-max-w="686">${esc(cleanText(scheme.leftZone))}</text>

        <rect x="756" y="14" width="470" height="442" rx="18" fill="var(--zone-bg)" stroke="var(--border)" stroke-dasharray="5 5" />
        <text x="774" y="38" fill="var(--primary)" font-size="11.5" font-weight="700" letter-spacing="0.04em" data-max-w="432">${esc(cleanText(scheme.rightZone))}</text>

        <!-- Border Badge -->
        <g ${pillFilter}>
          <rect x="734" y="186" width="136" height="27" rx="13.5" fill="var(--node-bg)" stroke="${scheme.unconfirmedLinks ? 'var(--amber)' : 'var(--primary-border)'}" />
          <text x="802" y="204" text-anchor="middle" fill="${scheme.unconfirmedLinks ? 'var(--amber)' : 'var(--primary)'}" font-size="11.5" font-weight="700" data-max-w="122">${esc(cleanText(crossText))}</text>
        </g>

        <!-- Contract / Unconfirmed Layer -->
        <g data-flow-layer="contract" style="opacity:${ui.layers.contract ? '1' : '0.08'}">
          <path id="path-unconf-1" class="flow-path ${scheme.unconfirmedLinks ? 'unconfirmed' : 'contract'}" d="M 581 94 C 581 58, 720 40, 886 58" ${scheme.unconfirmedLinks ? `marker-end="url(#${p}_arrowRose)"` : ''} />
          <g ${pillFilter}>
            <rect x="520" y="45" width="186" height="25" rx="12.5" fill="var(--node-bg)" stroke="${scheme.unconfirmedLinks ? 'var(--rose-border)' : 'var(--border)'}" />
            <text x="613" y="61.5" text-anchor="middle" fill="${scheme.unconfirmedLinks ? 'var(--rose)' : 'var(--text-muted)'}" font-size="11" font-weight="700" data-max-w="170">${scheme.unconfirmedLinks ? 'Требует проверки' : 'Договорной контур'}</text>
          </g>
        </g>

        <!-- API / KYC Layer -->
        <g data-flow-layer="api" style="opacity:${ui.layers.api ? '1' : '0.08'}">
          <path id="path-api-1" class="flow-path api" d="M 140 150 L 140 276" marker-end="url(#${p}_arrowBlue)" />
          <g ${pillFilter}>
            <rect x="28" y="199" width="224" height="28" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="140" y="217" text-anchor="middle" fill="var(--api-color)" font-size="11.5" font-weight="600" data-max-w="204">1. Заявка + KYC (ФИО РФ = счёт)</text>
          </g>

          <path id="path-api-2" class="flow-path api" d="M 252 318 C 334 318, 370 230, 442 220" marker-end="url(#${p}_arrowBlue)" />
          <g ${pillFilter}>
            <rect x="258" y="252" width="182" height="28" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="349" y="270" text-anchor="middle" fill="var(--api-color)" font-size="11.5" font-weight="600" data-max-w="164">API-ордер + KYC-пакет</text>
          </g>

          <path id="path-api-3" class="flow-path api" d="M 446 250 C 386 294, 344 358, 256 358" marker-end="url(#${p}_arrowBlue)" />
          <g ${pillFilter}>
            <rect x="260" y="362" width="178" height="28" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="349" y="380" text-anchor="middle" fill="var(--api-color)" font-size="11.5" font-weight="600" data-max-w="160">Webhook: статус и реестр</text>
          </g>

          <path id="path-api-4" class="flow-path api" d="M 1048 388 L 1048 418 Q 1048 428, 1036 428 L 160 428 Q 140 428, 140 408 L 140 402" marker-end="url(#${p}_arrowBlue)" />
          <g ${pillFilter}>
            <rect x="492" y="413" width="286" height="28" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="635" y="431" text-anchor="middle" fill="var(--api-color)" font-size="11.5" font-weight="600" data-max-w="266">6. Подтверждение статуса и сверка (API)</text>
          </g>
        </g>

        <!-- Money Layer -->
        <g data-flow-layer="money" style="opacity:${ui.layers.money ? '1' : '0.08'}">
          <path id="path-money-1" class="flow-path money" d="M 252 102 C 318 102, 366 146, 442 146" ${m1End} />
          <g ${pillFilter}>
            <rect x="258" y="54" width="182" height="43" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="349" y="72" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700" data-max-w="164">${esc(cleanText(isOut ? 'Выплата RUB в РФ' : variant.railInTitle))}</text>
            <text x="349" y="89" text-anchor="middle" fill="var(--text-muted)" font-size="11" data-max-w="164">${esc(cleanText(variant.railInSub))}</text>
          </g>

          <path id="path-money-2" class="flow-path money" d="M 716 150 C 782 150, 818 114, 882 114" ${m2End} />
          <g ${pillFilter}>
            <rect x="720" y="47" width="162" height="44" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="801" y="65" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700" data-max-w="146">${esc(cleanText(isOut ? 'Обратный RUB' : variant.railCrossTitle))}</text>
            <text x="801" y="82" text-anchor="middle" fill="var(--text-muted)" font-size="11" data-max-w="146">${esc(cleanText(variant.railCrossSub))}</text>
          </g>

          <path id="path-money-3" class="flow-path money" d="M 1048 174 L 1048 262" ${m3End} />
          <g ${pillFilter}>
            <rect x="944" y="207" width="208" height="28" rx="14" fill="var(--node-bg)" stroke="${isNeo ? 'none' : 'var(--border)'}" />
            <text x="1048" y="225" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700" data-max-w="190">${isOut ? 'Списание RUB на возврат' : 'RUB → RUB (без FX-потерь)'}</text>
          </g>
        </g>

        <!-- Fee Layer -->
        <g data-flow-layer="fee" style="opacity:${ui.layers.fee ? '1' : '0.08'}">
          <path id="path-fee-1" class="flow-path fee" d="M 581 266 L 581 312" marker-end="url(#${p}_arrowAmber)" />
          <g ${pillFilter}>
            <rect x="452" y="314" width="258" height="46" rx="15" fill="var(--node-bg)" stroke="var(--amber-border)" stroke-width="1.3" />
            <text x="581" y="333" text-anchor="middle" fill="var(--amber)" font-size="12" font-weight="700" data-max-w="238">Себестоимость: ${fmt(calc.effectiveCostPct, 2)}%</text>
            <text x="581" y="350" text-anchor="middle" fill="var(--text-muted)" font-size="11" data-max-w="238">${esc(fmtRub(calc.totalCostDay))}/д · ${esc(fmtRub(calc.totalCostMon))}/мес</text>
          </g>
        </g>

        <!-- Node 1: Client RF -->
        <g class="node-group" data-node="client_rf" ${nodeFilter}>
          <rect class="node-rect" x="28" y="54" width="224" height="96" rx="16" />
          ${svgIco(nodes.client_rf.icon, 42, 66, 'var(--primary)', 13)}
          <text x="61" y="77" fill="var(--primary)" font-size="11" font-weight="700" data-max-w="176">${esc(nodes.client_rf.badge)}</text>
          <text class="svg-heading" x="44" y="100" fill="var(--heading)" font-size="14" font-weight="600" data-max-w="192">${esc(nodes.client_rf.title)}</text>
          <text x="44" y="119" fill="var(--text-muted)" font-size="11.5" data-max-w="192">${esc(nodes.client_rf.line1)}</text>
          <text x="44" y="136" fill="var(--text-soft)" font-size="11" data-max-w="192">${esc(nodes.client_rf.line2)}</text>
        </g>

        <!-- Node 2: Platform / MOST -->
        <g class="node-group" data-node="platform" ${nodeFilter}>
          <rect class="node-rect" x="28" y="280" width="224" height="118" rx="16" />
          ${svgIco(nodes.platform.icon, 42, 293, 'var(--amber)', 13)}
          <text x="61" y="304" fill="var(--amber)" font-size="11" font-weight="700" data-max-w="176">${esc(nodes.platform.badge)}</text>
          <text class="svg-heading" x="44" y="328" fill="var(--heading)" font-size="14" font-weight="600" data-max-w="192">${esc(nodes.platform.title)}</text>
          <text x="44" y="347" fill="var(--text-muted)" font-size="11.5" data-max-w="192">${esc(nodes.platform.line1)}</text>
          <text x="44" y="364" fill="var(--text-muted)" font-size="11.5" data-max-w="192">${esc(nodes.platform.line2)}</text>
          <text x="44" y="381" fill="var(--text-muted)" font-size="11.5" data-max-w="192">${esc(nodes.platform.line3)}</text>
        </g>

        <!-- Node 3: Central Partner -->
        <g class="node-group partner-node ${warnClass}" data-node="partner" ${nodeFilter}>
          <rect class="node-rect" x="446" y="94" width="270" height="172" rx="18" />
          <rect x="460" y="106" width="242" height="25" rx="10" fill="var(--primary-soft)" />
          ${svgIco(nodes.partner.icon, 470, 112, 'var(--primary)', 13)}
          <text x="488" y="123" fill="var(--primary)" font-size="11" font-weight="700" data-max-w="204">${esc(nodes.partner.badge)}</text>
          <text class="svg-heading" x="462" y="152" fill="var(--heading)" font-size="15" font-weight="600" data-max-w="238">${esc(nodes.partner.title)}</text>
          <text x="462" y="169" fill="var(--text-muted)" font-size="11.5" data-max-w="238">${esc(nodes.partner.legal)}</text>
          <line x1="462" y1="180" x2="700" y2="180" stroke="var(--border)" />
          <text x="462" y="198" fill="var(--text-muted)" font-size="11.5" data-max-w="238">${esc(nodes.partner.bullets[0] || '')}</text>
          <text x="462" y="215" fill="var(--text-muted)" font-size="11.5" data-max-w="238">${esc(nodes.partner.bullets[1] || '')}</text>
          <text x="462" y="232" fill="var(--text-muted)" font-size="11.5" data-max-w="238">${esc(nodes.partner.bullets[2] || '')}</text>
          <text x="462" y="250" fill="var(--amber)" font-size="11.5" font-weight="700" data-max-w="238">${esc(nodes.partner.bullets[3] || '')}</text>
        </g>

        <!-- Node 4: Target Bank -->
        <g class="node-group ${warnClass}" data-node="target_bank" ${nodeFilter}>
          <rect class="node-rect" x="886" y="54" width="324" height="120" rx="16" />
          ${svgIco(nodes.target_bank.icon, 902, 66, 'var(--primary)', 13)}
          <text x="921" y="77" fill="var(--primary)" font-size="11" font-weight="700" data-max-w="272">${esc(nodes.target_bank.badge)}</text>
          <text class="svg-heading" x="902" y="101" fill="var(--heading)" font-size="14" font-weight="600" data-max-w="292">${esc(nodes.target_bank.title)}</text>
          <text x="902" y="120" fill="var(--text-muted)" font-size="11.5" data-max-w="292">${esc(nodes.target_bank.line1)}</text>
          <text x="902" y="137" fill="var(--text-muted)" font-size="11.5" data-max-w="292">${esc(nodes.target_bank.line2)}</text>
          <text x="902" y="154" fill="var(--text-muted)" font-size="11.5" data-max-w="292">${esc(nodes.target_bank.line3)}</text>
        </g>

        <!-- Node 5: Destination Account -->
        <g class="node-group" data-node="dest_account" ${nodeFilter}>
          <rect class="node-rect" x="886" y="266" width="324" height="122" rx="16" />
          ${svgIco(nodes.dest_account.icon, 902, 278, 'var(--primary)', 13)}
          <text x="921" y="289" fill="var(--primary)" font-size="11" font-weight="700" data-max-w="272">${esc(nodes.dest_account.badge)}</text>
          <text class="svg-heading" x="902" y="313" fill="var(--heading)" font-size="14" font-weight="600" data-max-w="292">${esc(nodes.dest_account.title)}</text>
          <text x="902" y="332" fill="var(--text-muted)" font-size="11.5" data-max-w="292">${esc(nodes.dest_account.line1)}</text>
          <text x="902" y="349" fill="var(--text-muted)" font-size="11.5" data-max-w="292">${esc(nodes.dest_account.line2)}</text>
          <text x="902" y="367" fill="var(--primary)" font-size="11.5" font-weight="700" data-max-w="292">${esc(nodes.dest_account.line3)}</text>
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

  // ---------- Render Single Airy Full-Screen Scheme ----------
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
    const activeTab = (store.demoMode && ui.activeTab === 'ai') ? 'econ' : ui.activeTab;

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

      <!-- Block 1: Refined Compact Theme-Colored Header -->
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">
            <span>${esc(scheme.code)}</span>
            <span>·</span>
            <span>${esc(scheme.jurisdictions.join(' → '))}</span>
            ${scheme.unconfirmedLinks ? `<span style="color:var(--amber); display:inline-flex; align-items:center; gap:4px;">· ${ico('alert', 12)} Требует проверки</span>` : ''}
            ${ui.direction === 'out' ? `<span style="color:var(--amber);">· Обратный вывод</span>` : ''}
            ${ui.mostMode === 'with' ? `<span style="color:var(--amber);">· С МОСТОМ</span>` : ''}
          </div>
          <h1>${esc(scheme.title)}</h1>
          <p class="scheme-summary">${esc(scheme.summary)}</p>
        </div>

        <div class="summary-strip">
          <button class="stat-pill internal-only" id="pillStatus" title="Изменить статусы в настройках">
            <span>Статус:</span>
            <span class="sp-val">${esc(eff.actualStatus)}</span>
          </button>
          <button class="stat-pill accent-blue" id="pillTimeline" title="Редактировать сроки реализации">
            ${ico('clock', 13)}
            <span>Срок:</span>
            <span class="sp-val mono">${esc(tl.summary || 'Не задан')}</span>
          </button>
          <button class="stat-pill ${calc.effectiveCostPct <= 0.32 ? 'accent-green' : 'accent-amber'}" id="pillFees" title="Редактировать и добавлять комиссии">
            <span>Ставка:</span>
            <span class="sp-val mono">${fmt(calc.effectiveCostPct, 2)}% · ${fmtRub(calc.totalCostDay)}/д</span>
          </button>
          <button class="btn sm icon internal-only ${eff.fav ? 'amber' : ''}" id="btnFavCurrent" title="В избранное">
            ${ico('star', 14)}
          </button>
          <button class="btn sm ${(store.compareIds || []).includes(scheme.id) ? 'active-toggle' : ''}" id="btnCmpCurrent" title="Запомнить схему для сравнения">
            ${(store.compareIds || []).includes(scheme.id) ? 'В сравнении' : '+ В сравнение'}
          </button>
        </div>
      </div>

      <!-- Block 2: Hero Interactive SVG Stage -->
      <section class="card">
        <div class="card-header">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
            ${scheme.variants.length > 1 ? `
              <div class="segmented" id="variantSwitcher">
                ${scheme.variants.map((v, i) => `<button class="seg-btn ${i === ui.variantIdx ? 'active' : ''}" data-v="${i}">${esc(cleanText(v.label))}</button>`).join('')}
              </div>
            ` : `<span style="font-size:13.5px; font-weight:600; color:var(--heading);">${esc(cleanText(variant.label))}</span>`}
            <button class="btn sm ghost" id="btnQuickMode" title="Изменить Ввод/Вывод, МОСТ или слои в шторке Настройки">
              ${ico(ui.direction === 'out' ? 'arrowUp' : 'arrowDown', 13)}
              ${ui.direction === 'out' ? 'Вывод' : 'Ввод'} · ${ui.mostMode === 'with' ? 'С МОСТОМ' : 'Без МОСТА'}
            </button>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
            <span style="font-size:12px; color:var(--text-soft);">Клик по узлу — карточка участника</span>
            <button class="btn sm ${ui.simExpanded ? 'active-toggle' : ''}" id="btnToggleSimPanel">
              ${ico(ui.simExpanded ? 'x' : 'play', 13)}
              ${ui.simExpanded ? 'Скрыть плеер' : 'Симуляция'}
            </button>
          </div>
        </div>

        <div class="card-body">
          <div class="svg-stage">
            ${renderSvgHtml(scheme, variant, nodes, calc)}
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

      <!-- Block 3: Clean 4-Tab Workspace -->
      <section class="card" id="workspaceTabsCard">
        <div class="tab-bar">
          <button class="tab-btn ${activeTab === 'econ' ? 'active' : ''}" data-tab="econ">${ico('coins', 14)} Экономика и комиссии</button>
          <button class="tab-btn ${activeTab === 'timeline' ? 'active' : ''}" data-tab="timeline">${ico('clock', 14)} Сроки реализации (${esc(tl.summary)})</button>
          <button class="tab-btn ${activeTab === 'details' ? 'active' : ''}" data-tab="details">${ico('file', 14)} Суть, юридика и техника</button>
          <button class="tab-btn internal-only ${activeTab === 'ai' ? 'active' : ''}" data-tab="ai">${ico('sparkle', 14)} ИИ-советник</button>
        </div>

        <!-- TAB 1: Flexible Economics & Commissions -->
        <div class="tab-panel ${activeTab === 'econ' ? 'active' : ''}" id="tab-econ">
          <div class="econ-top-row">
            <div>
              <div style="font-size:12px; font-weight:600; color:var(--text-muted); margin-bottom:6px;">Дневной оборот (₽):</div>
              <div class="preset-chips" id="volPresets">
                ${[10, 30, 50, 100, 200, 350, 500, 1000].map(v => `<button class="chip ${eff.econ.dailyVolMln === v ? 'active' : ''}" data-vol="${v}">${v === 1000 ? '1 млрд ₽' : v + ' млн'}</button>`).join('')}
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
              <div class="num-field" style="width:136px; padding:6px 10px;">
                <label>Оборот (млн ₽/д)</label>
                <input class="mono" type="number" step="10" min="1" data-ek="dailyVolMln" value="${eff.econ.dailyVolMln}" />
              </div>
              <div class="num-field" style="width:142px; padding:6px 10px;">
                <label>Ср. чек (тыс. ₽)</label>
                <input class="mono" type="number" step="25" min="10" data-ek="avgTicketK" value="${eff.econ.avgTicketK}" />
              </div>
              <div class="segmented" id="daysSwitcher">
                <button class="seg-btn ${eff.econ.workDays === 22 ? 'active' : ''}" data-days="22">22 дня</button>
                <button class="seg-btn ${eff.econ.workDays === 30 ? 'active' : ''}" data-days="30">30 дней</button>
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
              <p style="margin-top:10px; font-size:12.5px;"><strong>Без МОСТА:</strong> ${esc(scheme.roleMostWithout)}</p>
              <p style="margin-top:4px; font-size:12.5px;"><strong>С МОСТОМ:</strong> ${esc(scheme.roleMostWith)}</p>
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
      saveStore(); renderSingleView();
    });

    const btnOpenQ = document.getElementById('btnOpenSchemeQuestions');
    if (btnOpenQ) btnOpenQ.addEventListener('click', () => {
      ui.qCtx = scheme.id;
      ui.qCat = 'all';
      store.viewMode = 'questions';
      saveStore(); renderAll();
    });

    const btnQuickMode = document.getElementById('btnQuickMode');
    if (btnQuickMode) btnQuickMode.addEventListener('click', openSettingsDrawer);

    const pillStatus = document.getElementById('pillStatus');
    if (pillStatus) pillStatus.addEventListener('click', openSettingsDrawer);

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

    document.querySelectorAll('#schemeSvg .node-group').forEach(g => g.addEventListener('click', () => {
      ui.selectedNode = g.dataset.node;
      openNodeDrawer(nodes[ui.selectedNode] || nodes.partner);
    }));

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
    document.querySelectorAll('#daysSwitcher .seg-btn').forEach(b => b.addEventListener('click', () => {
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
      const feesTxt = eff.feeItems.filter(f => f.enabled).map(f => `- ${f.name}: ${f.value} (${f.type}, ${f.status})`).join('\n');
      const brief = `Разбери схему ${scheme.code} «${scheme.title}» (${variant.label}):\n- Режим: ${ui.direction === 'out' ? 'Обратный вывод' : 'Ввод'}, ${ui.mostMode === 'with' ? 'С МОСТОМ' : 'Без МОСТА'}\n- Статус: ${eff.actualStatus} / Решение: ${eff.decision}\n- Срок запуска: ${eff.timeline.summary} (блокер: ${eff.timeline.blocker})\n- Оборот: ${eff.econ.dailyVolMln} млн ₽/д, себестоимость ${fmt(calc.effectiveCostPct, 2)}%\nКомиссии:\n${feesTxt}\n\nПроверь юридические/комплаенс риски, реалистичность срока и как снизить ставку до 0,30%.`;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(brief).catch(() => {});
      ui.briefCopied = true; renderSingleView();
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
    document.getElementById('settingsDrawerSub').textContent = `${scheme.code} · ${scheme.shortTitle}`;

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

      <!-- DIAGRAM CONTROLS -->
      <div class="drawer-section">
        <div class="drawer-label">Направление движения денег</div>
        <div class="segmented" style="width:100%;" id="setDir">
          <button class="seg-btn ${ui.direction === 'in' ? 'active-green' : ''}" style="flex:1;" data-dir="in">${ico('arrowDown', 13)} Ввод (РФ → ...)</button>
          <button class="seg-btn ${ui.direction === 'out' ? 'active-amber' : ''}" style="flex:1;" data-dir="out">${ico('arrowUp', 13)} Обратный вывод</button>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">Участие проекта МОСТ (фиат без крипты)</div>
        <div class="segmented" style="width:100%; margin-bottom:8px;" id="setMost">
          <button class="seg-btn ${ui.mostMode === 'without' ? 'active' : ''}" style="flex:1;" data-most="without">Без МОСТА</button>
          <button class="seg-btn ${ui.mostMode === 'with' ? 'active' : ''}" style="flex:1;" data-most="with">${ico('bridge', 13)} С МОСТОМ</button>
        </div>
        <div style="font-size:12px; color:var(--text-muted); line-height:1.45;">
          ${esc(ui.mostMode === 'with' ? scheme.roleMostWith : scheme.roleMostWithout)}
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">Слои на схеме</div>
        <div class="layer-pills" id="setLayers">
          <button class="layer-pill ${ui.layers.money ? 'active' : ''}" data-layer="money"><span class="dot" style="background:var(--emerald);"></span>Деньги (RUB)</button>
          <button class="layer-pill ${ui.layers.api ? 'active' : ''}" data-layer="api"><span class="dot" style="background:var(--api-color);"></span>API / KYC</button>
          <button class="layer-pill ${ui.layers.fee ? 'active' : ''}" data-layer="fee"><span class="dot" style="background:var(--amber);"></span>Комиссии</button>
          <button class="layer-pill ${ui.layers.contract ? 'active' : ''}" data-layer="contract"><span class="dot" style="background:${scheme.unconfirmedLinks ? 'var(--rose)' : 'var(--violet)'};"></span>${scheme.unconfirmedLinks ? 'Неподтв. зоны' : 'Договоры'}</button>
        </div>
      </div>

      <div class="drawer-section internal-only">
        <div class="drawer-label">Статусы и решение</div>
        <div class="field-stack" style="border:none; padding:0; margin:0;">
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

  // ---------- Right Drawer 2: On-Demand Node Inspector ----------
  function openNodeDrawer(node) {
    closeDrawers();
    document.getElementById('nodeDrawerTitle').textContent = node.meta.title;
    document.getElementById('nodeDrawerSub').textContent = node.meta.jurisdiction;
    const body = document.getElementById('nodeDrawerBody');
    body.innerHTML = `
      <div style="margin-bottom:14px; display:flex; justify-content:flex-end;" class="internal-only">
        <button class="btn primary sm" id="btnCommentFromNode">${ico('message', 13)} Комментарий к узлу</button>
      </div>
      <div class="node-meta-grid">
        <div class="meta-tile"><label>Правовой статус</label><div>${esc(node.meta.legalStatus)}</div></div>
        <div class="meta-tile"><label>Функция в маршруте</label><div>${esc(node.meta.role)}</div></div>
        <div class="meta-tile"><label>Правовое основание</label><div>${esc(node.meta.legalBasis)}</div></div>
        <div class="meta-tile"><label>Входящие деньги</label><div>${esc(node.meta.moneyIn)}</div></div>
        <div class="meta-tile"><label>Исходящие деньги</label><div>${esc(node.meta.moneyOut)}</div></div>
        <div class="meta-tile"><label>Комиссия / экономика</label><div>${esc(node.meta.fee)}</div></div>
        <div class="meta-tile"><label>Текущие договорённости</label><div>${esc(node.meta.agreements)}</div></div>
        <div class="meta-tile" style="border-color:var(--amber-border);"><label style="color:var(--amber);">Вопросы к решению</label><div>${esc(node.meta.openQuestions)}</div></div>
      </div>
    `;
    const btnC = document.getElementById('btnCommentFromNode');
    if (btnC) btnC.addEventListener('click', () => openCommentsDrawer(node.meta.title));
    document.getElementById('drawerBackdrop').classList.add('open');
    document.getElementById('nodeDrawer').classList.add('open');
  }

  // ---------- Render Overview Grid ----------
  function renderOverview() {
    const all = getAllSchemes();
    const q = (store.searchQuery || '').toLowerCase();
    const list = all.filter(s => {
      if (!store.showHidden && isHidden(s.id)) return false;
      if (store.groupFilter !== 'all' && s.group !== store.groupFilter) return false;
      if (q && !(s.title + ' ' + s.code + ' ' + s.summary + ' ' + s.jurisdictions.join(' ')).toLowerCase().includes(q)) return false;
      return true;
    });
    const ovGroups = (store.customSchemes || []).length
      ? GROUPS.concat([{ id: 'custom', label: `Конструктор (${store.customSchemes.length})` }])
      : GROUPS;

    const el = document.getElementById('viewOverview');
    el.innerHTML = `
      <div style="margin-bottom:18px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:12px;">
        <div>
          <h1 style="margin:0 0 4px; font-family:var(--font-heading); font-size:var(--h1-size); font-weight:var(--h1-weight); color:var(--heading);">Стратегическая карта маршрутов 2027 (${all.length} схем)</h1>
          <p style="margin:0; font-size:13.5px; color:var(--desc-color);">Нажмите на карточку, чтобы открыть схему на весь экран, или соберите новый маршрут в Конструкторе.</p>
        </div>
        <button class="btn primary sm" id="btnOvOpenBuilder">${ico('plus', 13)} Собрать новую схему</button>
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
          return `
            <div class="scheme-card ${hid ? 'is-hidden-card' : ''}" data-open-id="${s.id}">
              <div>
                <div class="badge-row" style="justify-content:space-between;">
                  <div class="badge-row">
                    <span class="badge mono">${esc(s.code)}</span>
                    <span class="badge ${eff.decision === 'Приоритет №1' ? 'green' : (eff.decision === 'Исключить' ? 'rose' : 'amber')}">${esc(eff.decision)}</span>
                  </div>
                  ${eff.fav ? `<span style="color:var(--amber);">${ico('star', 14)}</span>` : ''}
                </div>
                <h3>${esc(s.title)}</h3>
                <p>${esc(s.summary)}</p>
                <div class="badge-row" style="margin-top:11px;">
                  <span class="badge neutral">${ico('clock', 11)} ${esc(eff.timeline.summary)}</span>
                  <span class="badge ${calc.effectiveCostPct <= 0.32 ? 'green' : 'neutral'} mono">${fmt(calc.effectiveCostPct, 2)}%</span>
                  <span class="badge neutral internal-only">${esc(eff.actualStatus)}</span>
                </div>
                ${hid ? `<div style="margin-top:8px; font-size:12px; color:var(--amber); font-weight:600;">Скрыта: ${esc(formatHideLabel(hid))}</div>` : ''}
              </div>
              <div class="scheme-card-foot">
                <span>${s.variants.length} вар. · ${esc(s.jurisdictions.join(' → '))}${openC ? ` · ${openC} комм.` : ''}</span>
                <div style="display:flex; gap:6px;">
                  ${hid
                    ? `<button class="btn sm primary" data-restore-id="${s.id}">Восстановить</button>`
                    : `<button class="btn sm icon internal-only" data-hide-id="${s.id}" title="Скрыть временно">${ico('eyeOff', 13)}</button>`}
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
    const idx = visible.findIndex(s => s.id === cur.id);

    document.getElementById('topVisibleCount').textContent = visible.length;
    document.getElementById('topHiddenCount').textContent = hiddenCount;
    document.getElementById('topHiddenBadge').classList.toggle('hidden', hiddenCount === 0);
    document.getElementById('drawerHiddenCount').textContent = hiddenCount;
    document.getElementById('drawerShowHidden').checked = store.showHidden;

    document.getElementById('stepperTitle').textContent = `${cur.code} · ${cur.shortTitle}`;
    document.getElementById('stepperPos').textContent = idx >= 0 ? `${idx + 1} / ${visible.length}` : 'Скрыта';
    document.getElementById('topCommentCount').textContent = getOpenUserCommentCount(cur.id);

    document.getElementById('btnOverview').classList.toggle('active-toggle', store.viewMode === 'overview');
    document.getElementById('btnBuilder').classList.toggle('active-toggle', store.viewMode === 'builder');
    document.getElementById('btnQuestions').classList.toggle('active-toggle', store.viewMode === 'questions');
    document.getElementById('btnRevisions').classList.toggle('active-toggle', store.viewMode === 'revisions');
    document.getElementById('btnCompare').classList.toggle('active-toggle', store.viewMode === 'compare');
    document.getElementById('btnDemoMode').classList.toggle('active-toggle', store.demoMode);
    document.body.classList.toggle('demo-mode', store.demoMode);

    const totalOpenRev = getAllSchemes().reduce((acc, s) => acc + getOpenUserCommentCount(s.id), 0);
    const revPill = document.getElementById('topRevCount');
    if (revPill) {
      revPill.textContent = totalOpenRev;
      revPill.classList.toggle('hidden', totalOpenRev === 0);
    }

    const dq = (document.getElementById('drawerSearch').value || '').toLowerCase();
    const listHtml = getAllSchemes().filter(s => {
      if (!store.showHidden && isHidden(s.id)) return false;
      if (dq && !(s.code + ' ' + s.title + ' ' + s.jurisdictions.join(' ')).toLowerCase().includes(dq)) return false;
      return true;
    }).map(s => {
      const eff = getEffective(s);
      const calc = calcEcon(eff.econ, eff.feeItems);
      const hid = isHidden(s.id);
      const openC = getOpenUserCommentCount(s.id);
      return `
        <div class="drawer-item ${s.id === store.activeSchemeId ? 'active' : ''}" data-pick="${s.id}" style="${hid ? 'opacity:0.65; border-style:dashed;' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <strong style="font-size:13px; color:var(--heading);">${esc(s.code)} · ${esc(s.shortTitle)}</strong>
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
    document.getElementById('commentsDrawerSub').textContent = `${scheme.code} · ${scheme.shortTitle}`;

    const targetSel = document.getElementById('cTargetNode');
    const opts = ['Вся схема', nodes.client_rf.meta.title, nodes.platform.meta.title, nodes.partner.meta.title, nodes.target_bank.meta.title, nodes.dest_account.meta.title, 'Стрелка: Ввод RUB', 'Стрелка: Трансгран'];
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
    document.getElementById('hideModalSub').textContent = `Схема «${s.code} · ${s.title}» исчезнет из основного списка, но сохранит все комментарии, комиссии, сроки и статусы в разделе «Скрытые».`;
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
      clone.querySelectorAll('.node-group').forEach(g => g.classList.remove('selected', 'sim-active', 'sim-error'));
      svgOut = clone.outerHTML;
    }

    return `
      <div class="onepage-sheet">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; border-bottom:2px solid #0f172a; padding-bottom:10px; margin-bottom:12px;">
          <div>
            <div style="font-size:10px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:#2c4a61;">Executive One-Pager · Стратегическая архитектура 2027 · ${esc(scheme.code)}</div>
            <div style="font-size:18px; font-weight:700; margin-top:2px;">${esc(scheme.title)} — ${esc(cleanText(variant.label))}</div>
            <div style="font-size:11.5px; color:#475569; margin-top:3px;">${esc(scheme.summary)}</div>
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
          <div style="font-size:10.5px; font-weight:700; margin-bottom:4px;">Архитектура маршрута (${esc(cleanText(variant.label))} · ${ui.mostMode === 'with' ? 'С МОСТОМ' : 'Без МОСТА'})</div>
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
    ui.simStep = 0; ui.simScenario = 'ok'; ui.selectedNode = 'partner';
    saveStore(); renderAll();
  }
  function stepScheme(delta) {
    const visible = getVisibleSchemes();
    if (!visible.length) return;
    const idx = visible.findIndex(s => s.id === store.activeSchemeId);
    const nextIdx = idx < 0 ? 0 : (idx + delta + visible.length) % visible.length;
    selectScheme(visible[nextIdx].id, true);
  }

  function closeDrawers() {
    document.getElementById('drawerBackdrop').classList.remove('open');
    document.getElementById('listDrawer').classList.remove('open');
    document.getElementById('settingsDrawer').classList.remove('open');
    document.getElementById('nodeDrawer').classList.remove('open');
    document.getElementById('commentsDrawer').classList.remove('open');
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
    const nextNum = getAllSchemes().length + 1;
    const nextCode = 'S' + String(nextNum).padStart(2, '0');

    // Temporary preview scheme object for our exact SVG renderer
    const previewScheme = STAGE2.buildCustomSchemeObject(nextNum, b.title || autoTitle, sel, customNames, feeItems, tlWeeks, econ.dailyVolMln, evalRes);
    const prevMost = ui.mostMode;
    const prevDir = ui.direction;
    ui.mostMode = sel.most.id === 'none' ? 'without' : 'with';
    ui.direction = 'in';
    const previewNodes = buildNodes(previewScheme, previewScheme.variants[0], { econ, feeItems }, calc);
    const previewSvg = renderSvgHtml(previewScheme, previewScheme.variants[0], previewNodes, calc, 'builder');
    ui.mostMode = prevMost;
    ui.direction = prevDir;

    const el = document.getElementById('viewBuilder');
    el.innerHTML = `
      <!-- Header -->
      <div class="scheme-hero">
        <div class="hero-left">
          <div class="hero-kicker">Конструктор маршрутов · Песочница архитектора</div>
          <h1>Соберите новую финансовую схему из 5 блоков</h1>
          <p class="scheme-summary">Кликайте участников в 5 колонках ниже — схема, экономика, срок запуска и проверка рисков пересчитываются мгновенно. Готовый маршрут сохраняется в реестр как ${esc(nextCode)}.</p>
        </div>
        <div class="summary-strip">
          <span class="stat-pill ${evalRes.ratingTone === 'good' ? 'accent-green' : 'accent-amber'}">
            ${ico('sparkle', 13)}
            <span>ИИ-оценка:</span>
            <span class="sp-val mono">${evalRes.score}/100 · ${esc(evalRes.rating)}</span>
          </span>
          <span class="stat-pill accent-blue">
            ${ico('clock', 13)}
            <span>Срок:</span>
            <span class="sp-val mono">~${tlWeeks} нед.</span>
          </span>
          <span class="stat-pill ${calc.effectiveCostPct <= 0.32 ? 'accent-green' : 'accent-amber'}">
            <span>Ставка:</span>
            <span class="sp-val mono">${fmt(calc.effectiveCostPct, 2)}% · ${fmtRub(calc.totalCostDay)}/д</span>
          </span>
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
      : `${targetScheme.code} · ${targetScheme.title}`;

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
          <button class="btn primary sm" id="btnExportAgenda">${ico('copy', 13)} Повестка партнёру</button>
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
              ${allSchemes.map(s => `<option value="${s.id}" ${ctx === s.id ? 'selected' : ''}>${esc(s.code)} · ${esc(s.shortTitle)} (портированный лист)</option>`).join('')}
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

    document.getElementById('btnExportAgenda').addEventListener('click', () => {
      const text = STAGE2B.buildPartnerAgendaText(ctxTitle, allQ, answers);
      openTextExportModal(`Повестка к переговорам · ${ctxTitle}`, text, `agenda-${ctx}.txt`);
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
      (store.comments[s.id] || []).forEach(c => {
        if (c.hidden) return;
        flat.push(Object.assign({}, c, { schemeId: s.id, schemeCode: s.code, schemeShort: s.shortTitle, schemeTitle: s.title }));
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
            return `<button class="chip ${on ? 'active' : ''}" data-cmptog="${esc(s.id)}">${esc(s.code)} · ${esc(s.shortTitle)}</button>`;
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
                ${rows.map(r => `<th><button class="btn sm ghost" style="padding:0; font-weight:700; color:var(--heading);" data-cmpopen="${esc(r.scheme.id)}">${esc(r.code)} · ${esc(r.scheme.shortTitle)} →</button></th>`).join('')}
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
  document.getElementById('btnDemoMode').addEventListener('click', () => { store.demoMode = !store.demoMode; saveStore(); renderAll(); });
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
