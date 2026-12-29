/* =====================================================================
   STAGE 2B MODULES:
   1. Universal Partner Questionnaire Engine:
      - Full 62-question Paygine checklist (verbatim from spec)
      - Auto-ported questionnaire for ANY scheme (S01..S15, S16+) combining
        scheme-specific questions + smart-adapted universal bank/infra questions
        + optional 1-click full 62-question expansion + custom questions
   2. Revisions & Tasks Center + Structured TZ / Protocol Generator
   3. Side-by-Side Scheme Comparison + Speed-vs-Cost SVG Matrix
   ===================================================================== */

window.STAGE2B_MODULES = (function () {
  const Q_STATUSES = [
    'Не задан',
    'Отправлен партнёру',
    'В работе',
    'Получен ответ',
    'Подтверждён',
    'Повторно обсудить'
  ];

  // Exact 62 Paygine questions across 6 categories
  const PAYGINE_62 = [
    // Организационные (1-9)
    { n: 1, cat: 'Организационные', text: 'Какую роль Paygine может выполнять в нашем проекте?', core: true, tpl: 'Какую роль {partner} может выполнять в нашем проекте?' },
    { n: 2, cat: 'Организационные', text: 'С какими банками и РНКО работает компания?', core: true, tpl: 'С какими банками-корреспондентами и РНКО работает {partner}?' },
    { n: 3, cat: 'Организационные', text: 'Возможна ли работа с иностранным юридическим лицом?', core: true, tpl: 'Возможна ли прямая работа {partner} с иностранным юридическим лицом?' },
    { n: 4, cat: 'Организационные', text: 'Возможна ли работа с кыргызским брокером?', core: true, tpl: 'Возможна ли работа {partner} с лицензированным кыргызским брокером (ОсОО «АльфаБрокер»)?' },
    { n: 5, cat: 'Организационные', text: 'Необходимо ли нам российское ООО?', core: true, tpl: 'Необходимо ли нам российское ООО (проект МОСТ) для заключения договора с {partner}?' },
    { n: 6, cat: 'Организационные', text: 'Можно ли работать в качестве IT-компании?', core: false, tpl: 'Можно ли подключиться к {partner} в качестве технологической IT-компании?' },
    { n: 7, cat: 'Организационные', text: 'Какие агентские статусы доступны?', core: false, tpl: 'Какие агентские статусы (БПА / агент / технологический партнёр) доступны в {partner}?' },
    { n: 8, cat: 'Организационные', text: 'Какие договоры необходимо заключить?', core: true, tpl: 'Какой точный пакет договоров необходимо заключить для запуска маршрута через {partner}?' },
    { n: 9, cat: 'Организационные', text: 'Возможна ли работа под собственным брендом?', core: false, tpl: 'Возможна ли работа с {partner} под собственным брендом (White Label)?' },

    // Банковская инфраструктура (10-22)
    { n: 10, cat: 'Банковская инфраструктура', text: 'Возможно ли открытие персональных счетов физическим лицам?', core: true, tpl: 'Возможно ли дистанционное открытие персональных счетов физлицам-резидентам РФ в {partner}?' },
    { n: 11, cat: 'Банковская инфраструктура', text: 'Возможно ли создание электронных кошельков?', core: false, tpl: 'Поддерживается ли создание электронных кошельков (ЭСП) в рамках {partner}?' },
    { n: 12, cat: 'Банковская инфраструктура', text: 'Кто является юридическим владельцем счёта?', core: true, tpl: 'Кто является юридическим владельцем счёта и средств на каждом этапе в {partner}?' },
    { n: 13, cat: 'Банковская инфраструктура', text: 'Как осуществляется дистанционная идентификация?', core: true, tpl: 'Как осуществляется дистанционная идентификация (KYC / СМЭВ / биометрия) в {partner}?' },
    { n: 14, cat: 'Банковская инфраструктура', text: 'Поддерживаются ли переводы между собственными счетами клиента?', core: true, tpl: 'Поддерживаются ли переводы собственных средств (Transfer to Self) на личный счёт клиента в {partner}?' },
    { n: 15, cat: 'Банковская инфраструктура', text: 'Поддерживаются ли трансграничные переводы?', core: true, tpl: 'Поддерживаются ли прямые трансграничные переводы RUB в {jurisdictions} через {partner}?' },
    { n: 16, cat: 'Банковская инфраструктура', text: 'С какими странами имеются действующие интеграции?', core: false, tpl: 'С какими юрисдикциями у {partner} имеются действующие расчётные интеграции?' },
    { n: 17, cat: 'Банковская инфраструктура', text: 'Есть ли прямые интеграции с банками Кыргызстана?', core: false, tpl: 'Есть ли у {partner} прямые рублёвые корсчета с банками Кыргызстана (ESB, Айыл, Элдик, ФКБ)?' },
    { n: 18, cat: 'Банковская инфраструктура', text: 'Есть ли интеграции с Абхазией?', core: false, tpl: 'Поддерживает ли {partner} расчёты с банками Абхазии?' },
    { n: 19, cat: 'Банковская инфраструктура', text: 'Есть ли интеграции с Южной Осетией?', core: false, tpl: 'Поддерживает ли {partner} расчёты с Южной Осетией?' },
    { n: 20, cat: 'Банковская инфраструктура', text: 'Возможна ли интеграция с Миром Привилегий?', core: false, tpl: 'Возможна ли технологическая стыковка {partner} с Банком «Мир Привилегий»?' },
    { n: 21, cat: 'Банковская инфраструктура', text: 'Возможна ли интеграция с Sendy?', core: false, tpl: 'Возможна ли интеграция {partner} с платёжной системой Sendy?' },
    { n: 22, cat: 'Банковская инфраструктура', text: 'Можно ли подключить предложенный нами банк-партнёр?', core: false, tpl: 'Можно ли подключить предложенный нами банк-получатель в контур {partner}?' },

    // Ввод и вывод денег (23-32)
    { n: 23, cat: 'Ввод и вывод денег', text: 'Какие способы пополнения доступны?', core: true, tpl: 'Какие способы приёма RUB доступны в {partner} (СБП, межбанк, QR, карта)?' },
    { n: 24, cat: 'Ввод и вывод денег', text: 'Возможно ли пополнение через AFT?', core: false, tpl: 'Возможно ли пополнение через AFT и какие MCC-коды допускаются?' },
    { n: 25, cat: 'Ввод и вывод денег', text: 'Возможен ли перевод через СБП?', core: true, tpl: 'Возможен ли приём и перевод собственных средств через СБП в {partner}?' },
    { n: 26, cat: 'Ввод и вывод денег', text: 'Возможна ли генерация динамического QR?', core: false, tpl: 'Возможна ли генерация динамического QR-кода для пополнения?' },
    { n: 27, cat: 'Ввод и вывод денег', text: 'Возможна ли генерация платёжной ссылки?', core: false, tpl: 'Возможна ли генерация платёжной ссылки с привязкой к ID заявки?' },
    { n: 28, cat: 'Ввод и вывод денег', text: 'Поддерживается ли обратный вывод на собственный счёт клиента?', core: true, tpl: 'Поддерживается ли обратный вывод RUB на собственный счёт клиента в РФ через {partner}?' },
    { n: 29, cat: 'Ввод и вывод денег', text: 'Поддерживаются ли переводы по реквизитам?', core: false, tpl: 'Поддерживаются ли межбанковские переводы по реквизитам счёта?' },
    { n: 30, cat: 'Ввод и вывод денег', text: 'Возможны ли операции по заранее данному акцепту?', core: false, tpl: 'Поддерживаются ли списания по заранее данному акцепту (ЗДА)?' },
    { n: 31, cat: 'Ввод и вывод денег', text: 'Какие ограничения действуют для финансовых организаций и брокеров?', core: true, tpl: 'Какие регуляторные или внутренние ограничения действуют в {partner} для брокеров и финорганизаций?' },
    { n: 32, cat: 'Ввод и вывод денег', text: 'Какие лимиты установлены на операцию, сутки и месяц?', core: true, tpl: 'Какие лимиты установлены в {partner} на 1 операцию, сутки и месяц для физлица?' },

    // Комплаенс (33-40)
    { n: 33, cat: 'Комплаенс', text: 'Кто проводит KYC?', core: true, tpl: 'Какая сторона проводит KYC и сверку совпадения ФИО в связке с {partner}?' },
    { n: 34, cat: 'Комплаенс', text: 'Какая сторона выполняет финансовый мониторинг?', core: true, tpl: 'Какая сторона выполняет финмониторинг по 115-ФЗ и санкционный скрининг?' },
    { n: 35, cat: 'Комплаенс', text: 'Возможно ли использование ранее проведённой идентификации?', core: false, tpl: 'Возможно ли переиспользование ранее проведённой идентификации (передача KYC-пакета по API)?' },
    { n: 36, cat: 'Комплаенс', text: 'Какие документы требуются от клиента?', core: true, tpl: 'Какой точный перечень документов требуется от клиента при вводе и при обратном выводе?' },
    { n: 37, cat: 'Комплаенс', text: 'Как обрабатываются приостановленные платежи?', core: true, tpl: 'Как обрабатываются приостановленные платежи (HOLD по 115-ФЗ) и какой SLA разбора?' },
    { n: 38, cat: 'Комплаенс', text: 'Как осуществляется возврат средств?', core: true, tpl: 'Каков регламент и срок автоматического возврата средств при ошибке/отказе (и возвращается ли комиссия)?' },
    { n: 39, cat: 'Комплаенс', text: 'Какие категории финансовых продуктов исключены из обслуживания?', core: false, tpl: 'Какие категории операций и финансовых продуктов жёстко исключены комплаенсом {partner}?' },
    { n: 40, cat: 'Комплаенс', text: 'Какие требования предъявляются к раскрытию конечного назначения перевода?', core: false, tpl: 'Какие требования предъявляются к формулировке назначения платежа и раскрытию 2-го этапа?' },

    // Технические вопросы (41-50)
    { n: 41, cat: 'Технические', text: 'Возможен ли доступ к Sandbox?', core: false, tpl: 'Возможен ли доступ к тестовому контуру (Sandbox) {partner} до запуска пилота?' },
    { n: 42, cat: 'Технические', text: 'Можно ли получить документацию API до заключения договора?', core: true, tpl: 'Можно ли получить спецификацию API и форматов реестров {partner} до подписания договора?' },
    { n: 43, cat: 'Технические', text: 'Поддерживаются ли Webhook?', core: true, tpl: 'Поддерживаются ли Webhook-уведомления о смене статусов транзакций в реальном времени?' },
    { n: 44, cat: 'Технические', text: 'Какие статусы транзакций доступны?', core: false, tpl: 'Какая полная матрица статусов транзакций (включая HOLD и RETURNED) доступна по API?' },
    { n: 45, cat: 'Технические', text: 'Можно ли получать электронные реестры?', core: true, tpl: 'В каком формате и с какой периодичностью передаются электронные реестры для сверки?' },
    { n: 46, cat: 'Технические', text: 'Поддерживается ли автоматическая сверка?', core: false, tpl: 'Поддерживается ли автоматическая ежедневная сверка по API / SFTP?' },
    { n: 47, cat: 'Технические', text: 'Как обеспечивается защита от повторного платежа?', core: false, tpl: 'Как реализована идемпотентность и защита от двойного списания?' },
    { n: 48, cat: 'Технические', text: 'Есть ли готовые SDK?', core: false, tpl: 'Есть ли готовые SDK или типовые примеры интеграции?' },
    { n: 49, cat: 'Технические', text: 'Каковы сроки интеграции?', core: true, tpl: 'Каковы реальные сроки технической интеграции и выхода на пилот с {partner}?' },
    { n: 50, cat: 'Технические', text: 'Какой SLA предоставляется?', core: false, tpl: 'Какой SLA по доступности шлюза, времени зачисления и техподдержке закрепляется в договоре?' },

    // Экономика (51-62)
    { n: 51, cat: 'Экономика', text: 'Стоимость подключения.', core: false, tpl: 'Есть ли разовый платёж за подключение / интеграцию с {partner}?' },
    { n: 52, cat: 'Экономика', text: 'Ежемесячная абонентская плата.', core: false, tpl: 'Предусмотрена ли ежемесячная абонентская плата или минимальный оборот?' },
    { n: 53, cat: 'Экономика', text: 'Комиссия за входящий платёж.', core: true, tpl: 'Точная комиссия {partner} за входящий рублёвый платёж (в % и/или фикс ₽)?' },
    { n: 54, cat: 'Экономика', text: 'Комиссия за исходящий платёж.', core: true, tpl: 'Точная комиссия за исходящий перевод / обратный вывод RUB?' },
    { n: 55, cat: 'Экономика', text: 'Стоимость трансграничного перевода.', core: true, tpl: 'Стоимость трансграничного перевода RUB → {jurisdictions} по корсчёту?' },
    { n: 56, cat: 'Экономика', text: 'Стоимость идентификации клиента.', core: false, tpl: 'Стоимость проверки/идентификации одного нового клиента (KYC)?' },
    { n: 57, cat: 'Экономика', text: 'Стоимость обслуживания счёта или кошелька.', core: false, tpl: 'Стоимость открытия и обслуживания счетов (для клиента и компании)?' },
    { n: 58, cat: 'Экономика', text: 'Требуется ли обеспечительный депозит?', core: true, tpl: 'Требуется ли обеспечительный депозит или страховое покрытие на корсчёте?' },
    { n: 59, cat: 'Экономика', text: 'Требуется ли предварительное фондирование?', core: true, tpl: 'Требуется ли предварительное фондирование (prefunding) для расчётов T+0?' },
    { n: 60, cat: 'Экономика', text: 'Возможна ли совокупная ставка 0,3% при обороте 200 млн рублей в день?', core: true, tpl: 'Подтверждает ли {partner} целевую совокупную ставку 0,30% при обороте 200 млн ₽/день?' },
    { n: 61, cat: 'Экономика', text: 'Какие тарифы доступны при запуске пилота?', core: true, tpl: 'Какие тарифы действуют на этапе пилота (10–50 млн ₽/день)?' },
    { n: 62, cat: 'Экономика', text: 'Как изменяются тарифы при увеличении оборота?', core: false, tpl: 'Какая ступенчатая шкала скидок предусмотрена при росте оборота до 350–500 млн ₽/день?' }
  ];

  // Build universal question list for ANY context ('paygine' or any scheme object)
  function getQuestionsForContext(contextId, scheme, useFull62, customQuestions) {
    const extra = (customQuestions || []).map((q, i) => Object.assign({ isCustom: true, numLabel: '+' + (i + 1) }, q));

    if (contextId === 'paygine') {
      const base = PAYGINE_62.map(q => ({
        qid: 'pg_' + q.n,
        numLabel: String(q.n).padStart(2, '0'),
        cat: q.cat,
        text: q.text,
        isSpec: false
      }));
      return base.concat(extra);
    }

    if (!scheme) return extra;
    const partner = (scheme.variants && scheme.variants[0] && scheme.variants[0].partnerName)
      ? scheme.variants[0].partnerName.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').trim()
      : scheme.shortTitle;
    const jurs = (scheme.jurisdictions || ['Кыргызстан']).join(' / ');

    // 1. Scheme-specific high-priority questions first
    const spec = (scheme.questions || []).map((txt, idx) => ({
      qid: `${scheme.id}_sp_${idx + 1}`,
      numLabel: 'С' + (idx + 1),
      cat: 'Спецвопросы схемы',
      text: txt,
      isSpec: true
    }));

    // 2. Ported universal banking/infra questions (28 core by default, or all 62 if expanded)
    const pool = useFull62 ? PAYGINE_62 : PAYGINE_62.filter(q => q.core);
    const ported = pool.map(q => ({
      qid: `${scheme.id}_u_${q.n}`,
      numLabel: String(q.n).padStart(2, '0'),
      cat: q.cat,
      text: (q.tpl || q.text).replace(/\{partner\}/g, partner).replace(/\{jurisdictions\}/g, jurs),
      isSpec: false
    }));

    return spec.concat(ported, extra);
  }

  // Export clean partner agenda (only visible unanswered questions)
  function buildPartnerAgendaText(contextTitle, questions, answersMap) {
    const open = questions.filter(q => {
      const a = answersMap[q.qid] || {};
      return !a.hidden && a.status !== 'Подтверждён' && a.status !== 'Получен ответ';
    });
    const byCat = {};
    open.forEach(q => {
      if (!byCat[q.cat]) byCat[q.cat] = [];
      byCat[q.cat].push(q);
    });
    const lines = [
      `ПОВЕСТКА ВОПРОСОВ К ПЕРЕГОВОРАМ — ${contextTitle}`,
      `Дата: ${new Date().toLocaleDateString('ru-RU')} · Открытых вопросов: ${open.length}`,
      ''
    ];
    Object.keys(byCat).forEach(cat => {
      lines.push(`=== ${cat.toUpperCase()} ===`);
      byCat[cat].forEach((q, idx) => {
        const a = answersMap[q.qid] || {};
        lines.push(`${idx + 1}. [${q.numLabel}] ${q.text}${a.revisit ? ' (требует повторного обсуждения)' : ''}`);
      });
      lines.push('');
    });
    return lines.join('\n');
  }

  // Build Structured TZ or Team Protocol from selected comments across all schemes
  function buildRevisionsExport(mode, selectedItems) {
    const today = new Date().toLocaleDateString('ru-RU');
    if (mode === 'protocol') {
      const lines = [
        `ПРОТОКОЛ ПОРУЧЕНИЙ СТРАТЕГИЧЕСКОЙ СЕССИИ 2027`,
        `Дата: ${today} · Пунктов: ${selectedItems.length}`,
        ''
      ];
      selectedItems.forEach((it, idx) => {
        lines.push(`${idx + 1}. [${it.schemeCode} · ${it.schemeShort}] (${it.type} · Приоритет: ${it.priority})`);
        lines.push(`   Задача: ${it.text}`);
        lines.push(`   Узел: ${it.target} | Ответственный: ${it.owner || 'Не назначен'} | Срок: ${it.due || 'Не задан'} | Статус: ${it.status}`);
        lines.push('');
      });
      return lines.join('\n');
    }

    // Structured TZ for developer / AI assistant
    const byScheme = {};
    selectedItems.forEach(it => {
      const k = `${it.schemeCode} · ${it.schemeTitle}`;
      if (!byScheme[k]) byScheme[k] = [];
      byScheme[k].push(it);
    });
    const lines = [
      `ТЕХНИЧЕСКОЕ ЗАДАНИЕ НА ДОРАБОТКУ ФИНАНСОВЫХ СХЕМ (СТРАТЕГИЯ 2027)`,
      `Сформировано: ${today} · Выбрано замечаний: ${selectedItems.length}`,
      `Контекст: ОсОО «АльфаБрокер» (КР) × МОСТ (фиат без крипты)`,
      ''
    ];
    Object.keys(byScheme).forEach(k => {
      lines.push(`## ${k}`);
      byScheme[k].forEach((it, idx) => {
        lines.push(`${idx + 1}. [${it.priority} · ${it.type}] Привязка: ${it.target}`);
        lines.push(`   Требование: ${it.text}`);
        if (it.owner || it.due) lines.push(`   Контроль: ${it.owner || '—'} / срок ${it.due || '—'}`);
      });
      lines.push('');
    });
    lines.push('Инструкция исполнителю: внесите указанные изменения в соответствующие схемы, пересчитайте экономику в RUB и обновите печатный One-Page без изменения невыбранных схем.');
    return lines.join('\n');
  }

  // Parse approximate weeks from timeline object for Speed-vs-Cost SVG matrix
  function estimateWeeks(tl) {
    if (!tl) return 8;
    const sum = (Number(tl.contractW) || 0) + (Number(tl.techW) || 0) + (Number(tl.pilotW) || 0);
    if (sum > 0) return sum;
    const m = String(tl.summary || '').match(/(\d+)/);
    if (!m) return 8;
    const n = Number(m[1]);
    return String(tl.summary || '').includes('мес') ? n * 4 : n;
  }

  // Render SVG Positioning Matrix: Speed (weeks) vs Effective Cost (%)
  function renderCompareMatrixSvg(rows) {
    const W = 720, H = 260, pL = 56, pR = 26, pT = 24, pB = 38;
    const cW = W - pL - pR, cH = H - pT - pB;
    const maxW = Math.max(16, ...rows.map(r => r.weeks + 2));
    const maxPct = Math.max(0.75, ...rows.map(r => r.costPct + 0.12));

    const xOf = w => pL + (Math.min(w, maxW) / maxW) * cW;
    const yOf = pct => pT + cH - (Math.min(pct, maxPct) / maxPct) * cH;
    const yTarget = yOf(0.30);

    let out = `<svg viewBox="0 0 ${W} ${H}" style="width:100%; min-width:460px; height:auto; display:block;">`;
    // Target sweet-spot zone (<= 8 weeks & <= 0.32%)
    const swW = xOf(Math.min(8, maxW)) - pL;
    const swY = yOf(0.32);
    out += `<rect x="${pL}" y="${swY}" width="${Math.max(40, swW)}" height="${pT + cH - swY}" rx="8" fill="var(--primary-soft)" />`;
    out += `<text x="${pL + 8}" y="${pT + cH - 8}" fill="var(--primary)" font-size="10.5" font-weight="700">Оптимальная зона: быстро и ≤ 0,30%</text>`;

    // Axes
    out += `<line x1="${pL}" y1="${pT}" x2="${pL}" y2="${pT + cH}" stroke="var(--border-strong)" />`;
    out += `<line x1="${pL}" y1="${pT + cH}" x2="${W - pR}" y2="${pT + cH}" stroke="var(--border-strong)" />`;
    // Target 0.30% line
    out += `<line x1="${pL}" y1="${yTarget}" x2="${W - pR}" y2="${yTarget}" stroke="var(--amber)" stroke-dasharray="4 4" />`;
    out += `<text x="${W - pR - 2}" y="${yTarget - 5}" text-anchor="end" fill="var(--amber)" font-size="10.5" font-weight="700">Цель 0,30%</text>`;

    // Axis captions
    out += `<text x="${pL + cW / 2}" y="${H - 8}" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="600">Срок запуска (недели) →</text>`;
    out += `<text x="14" y="${pT + cH / 2}" transform="rotate(-90 14 ${pT + cH / 2})" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="600">Ставка (%)</text>`;

    // Points
    rows.forEach((r, idx) => {
      const cx = xOf(r.weeks);
      const cy = yOf(r.costPct);
      const col = r.costPct <= 0.32 && r.weeks <= 8 ? 'var(--primary)' : (r.costPct > 0.55 ? 'var(--rose)' : 'var(--amber)');
      out += `<circle cx="${cx}" cy="${cy}" r="8" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="2" />`;
      out += `<text x="${cx}" y="${cy - 12}" text-anchor="middle" fill="var(--heading)" font-size="11" font-weight="700">${r.code}</text>`;
    });
    out += `</svg>`;
    return out;
  }

  return {
    Q_STATUSES,
    PAYGINE_62,
    getQuestionsForContext,
    buildPartnerAgendaText,
    buildRevisionsExport,
    estimateWeeks,
    renderCompareMatrixSvg
  };
})();
