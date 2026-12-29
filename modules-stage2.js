/* =====================================================================
   STAGE 2 MODULES:
   1. Interactive AI Consultant (4 expert lenses + live Q&A + optimization)
   2. Interactive Route Constructor (5-slot Lego builder + live AI validator
      + live SVG + save directly into registry as S16, S17...)
   ===================================================================== */

window.STAGE2_MODULES = (function () {
  // ---------- 1. ROUTE CONSTRUCTOR 5-SLOT CATALOG ----------
  const BUILDER_SLOTS = {
    railIn: [
      { id: 'sbp', name: 'СБП (перевод по номеру / QR)', sub: 'НСПК · 24/7', pct: 0.05, weeks: 1, tag: 'sbp', risk: 'low', note: 'Быстрый и дешёвый приём RUB от физлиц РФ.' },
      { id: 'interbank', name: 'Межбанк по реквизитам', sub: 'Банк РФ · B2C/C2C', pct: 0.05, weeks: 1, tag: 'bank', risk: 'low', note: 'Чистое назначение платежа, но не мгновенно (T+0/T+1).' },
      { id: 'aft', name: 'Карточное списание (AFT)', sub: 'МИР / НСПК · MCC', pct: 0.45, weeks: 3, tag: 'aft', risk: 'med', note: 'Жёсткие правила MCC в НСПК; высокая стоимость эквайринга/AFT.' },
      { id: 'qr_dyn', name: 'Динамический QR / ссылка', sub: 'СБП C2B / API', pct: 0.15, weeks: 2, tag: 'sbp', risk: 'low', note: 'Удобно в мобильном UI, требуется согласование категории мерчанта.' }
    ],
    rfPartner: [
      { id: 'mp', name: 'Банк «Мир Привилегий»', legal: 'ООО «Банк «Мир Привилегий» (ЦБ РФ)', sub: 'Прямые корсчета КР · тех. подтверждено', pct: 0.25, weeks: 4, status: 'Устное подтверждение', confirmed: true, tag: 'bank_kr', note: 'Подтверждена тех. возможность реализации, обсуждается 0,30%.' },
      { id: 'tkb', name: 'ТКБ Банк', legal: 'ПАО «ТКБ Банк» (ЦБ РФ)', sub: 'СБП → счёт клиента в ESB · в договоре', pct: 0.22, weeks: 2, status: 'Согласование договора', confirmed: true, tag: 'bank_kr', note: 'Самый быстрый трек: уже в договоре в связке с ESB.' },
      { id: 'tbank', name: 'Т-Банк', legal: 'АО «ТБанк» (ЦБ РФ)', sub: 'Массовый розничный охват РФ', pct: 0.35, weeks: 6, status: 'Переговоры', confirmed: false, tag: 'tbank', note: 'Ожидание первичных переговоров; строгий комплаенс.' },
      { id: 'sendy', name: 'ПС Sendy', legal: 'Платёжная система Sendy', sub: 'Платёжный шлюз и витрина СБП/QR', pct: 0.28, weeks: 5, status: 'Переговоры', confirmed: false, tag: 'ps', note: 'Хорош в связке с расчётным банком для клиентского UX.' },
      { id: 'paygine', name: 'Paygine (Банк «Пэйджин»)', legal: 'ООО Банк «Пэйджин» (ЦБ РФ №3543, базовая лиц.)', sub: 'BaaS / API / White Label / Кубышка', pct: 0.40, weeks: 8, status: 'Изучаем', confirmed: false, tag: 'paygine', note: 'Сильный технологический API, но трансгран в КР/Абх/ЮО не подтверждён.' },
      { id: 'rnko', name: 'Российская РНКО', legal: 'Расчётная НКО (ЦБ РФ)', sub: 'Расчёты без кредитной нагрузки', pct: 0.32, weeks: 10, status: 'Изучаем', confirmed: false, tag: 'rnko', note: 'Удобна для специализированного процессинга и агентских схем.' },
      { id: 'corresp', name: 'Банк РФ 2-го эшелона (корсчёт)', legal: 'Региональный банк РФ с ЛОРО/НОСТРО', sub: 'Прямой рублёвый корсчёт', pct: 0.25, weeks: 6, status: 'Ищем партнёра', confirmed: false, tag: 'bank_kr', note: 'Резервный канал для диверсификации объёма 200 млн ₽/д.' },
      { id: 'custom_rf', name: 'Свой РФ-партнёр', legal: 'Указывается вручную', sub: 'Пользовательский участник', pct: 0.30, weeks: 6, status: 'Идея', confirmed: false, tag: 'custom', isCustom: true, note: 'Задайте своё название, ставку и срок.' }
    ],
    most: [
      { id: 'none', name: 'Без МОСТА (прямая схема)', jur: '—', sub: 'Минимальная цепочка, 0 лишних звеньев', pct: 0, weeks: 0, tag: 'none', note: 'Максимальный шанс удержать 0,30% и ускорить запуск.' },
      { id: 'rf_it', name: 'МОСТ — ООО РФ (IT / UI-партнёр)', jur: 'РФ', sub: 'Только интерфейс и API, деньги не принимает', pct: 0.03, weeks: 3, tag: 'most_rf_it', note: 'Упрощает тех. договор с РФ-банками без лицензии и риска 115-ФЗ на счёте.' },
      { id: 'rf_bpa', name: 'МОСТ — ООО РФ (БПА / Агент банка)', jur: 'РФ', sub: '161-ФЗ · агентский статус при банке', pct: 0.08, weeks: 6, tag: 'most_rf_bpa', note: 'Даёт легальный приём/идентификацию по поручению банка, но добавляет комплаенс.' },
      { id: 'kr_ooo', name: 'МОСТ — ОсОО Кыргызстан', jur: 'Кыргызстан', sub: 'Фиатный оператор / ПО в КР (без крипты)', pct: 0.05, weeks: 4, tag: 'most_kr', note: 'Отделяет фиатный UI-бизнес от лицензии брокера КР.' },
      { id: 'abh_ooo', name: 'МОСТ — ООО Абхазия', jur: 'Абхазия', sub: 'Изолированный фиатный контур (без КР)', pct: 0.08, weeks: 7, tag: 'most_abh', note: 'Обязательная юр. изоляция, если работаете с Абхазией.' },
      { id: 'so_ooo', name: 'МОСТ — ООО Южная Осетия', jur: 'Южная Осетия', sub: 'Изолированный фиатный контур (без КР)', pct: 0.08, weeks: 8, tag: 'most_so', note: 'Высокий санкционный риск; строго изолированно от КР.' }
    ],
    targetBank: [
      { id: 'esb', name: 'ESB Банк (Кыргызстан)', jur: 'Кыргызстан', sub: 'Счёт открыт · идёт тех. интеграция', pct: 0.05, weeks: 2, confirmed: true, tag: 'kr', note: 'Самый готовый принимающий банк КР.' },
      { id: 'aiyl', name: 'Айыл Банк (Кыргызстан)', jur: 'Кыргызстан', sub: 'Счёт открыт · устный интерес', pct: 0.08, weeks: 3, confirmed: true, tag: 'kr', note: 'Крупнейший госбанк КР — сильная ёмкость для резервирования.' },
      { id: 'eldik', name: 'Элдик Банк / экс-РСК (КР)', jur: 'Кыргызстан', sub: 'Счёт открыт · устный интерес', pct: 0.08, weeks: 3, confirmed: true, tag: 'kr', note: 'Широкая филиальная сеть и высокая узнаваемость.' },
      { id: 'fkb', name: 'ФинансКредитБанк (КР)', jur: 'Кыргызстан', sub: 'Счёт открыт · устный интерес', pct: 0.08, weeks: 3, confirmed: true, tag: 'kr', note: 'Гибкий коммерческий банк КР для пилотных маршрутов.' },
      { id: 'abh_bank', name: 'Банк / РНКО Абхазии (модель «Алтын»)', jur: 'Абхазия', sub: 'Корсчета ЦБ РФ · рублёвая зона', pct: 0.15, weeks: 8, confirmed: false, tag: 'abh', note: 'Рубль официальная валюта, но критический риск для кыргызского брокера.' },
      { id: 'so_bank', name: 'Банк Южной Осетии (НБ РЮО)', jur: 'Южная Осетия', sub: 'Корсчета ЦБ РФ · огранич. инфраструктура', pct: 0.18, weeks: 10, confirmed: false, tag: 'so', note: 'Сложнейший комплаенс и низкая тех. готовность.' },
      { id: 'custom_fg', name: 'Свой зарубежный банк', jur: 'Кыргызстан', sub: 'Пользовательский банк', pct: 0.10, weeks: 4, confirmed: false, tag: 'custom', isCustom: true, note: 'Задайте название и ставку вручную.' }
    ],
    destAccount: [
      { id: 'self_rub', name: 'Личный рублёвый счёт клиента (Transfer to Self)', sub: 'Владелец = отправитель РФ · Этап 2 → АльфаБрокер отдельно', pct: 0, weeks: 0, tag: 'self', note: 'Юридически самый чистый и устойчивый к 115-ФЗ сценарий.' },
      { id: 'alfa_rs', name: 'Прямой р/с ОсОО «АльфаБрокер»', sub: 'Прямое пополнение брокерского счёта', pct: 0, weeks: 2, tag: 'broker_direct', note: 'Повышенное внимание комплаенса РФ-банков к иностранному брокеру.' },
      { id: 'wallet', name: 'Электронный кошелёк / White Label счёт', sub: '161-ФЗ ЭСП · лимиты по уровню KYC', pct: 0.05, weeks: 4, tag: 'wallet', note: 'Ограничения по остаткам/обороту ЭСП (60–600 тыс. ₽ без полной идентификации).' },
      { id: 'most_fiat', name: 'Изолированный фиатный счёт МОСТА', sub: 'Самостоятельный фиатный продукт без брокера', pct: 0, weeks: 3, tag: 'most_only', note: 'Полная изоляция от лицензированного брокера КР.' }
    ]
  };

  // ---------- 2. LIVE ROUTE COMPATIBILITY & AI VALIDATOR ----------
  function evaluateBuiltRoute(sel, customNames, totalPct, totalWeeks, dailyVolMln) {
    const flags = [];
    let score = 88;
    const isAbhOrSo = sel.targetBank.tag === 'abh' || sel.targetBank.tag === 'so' || sel.most.tag === 'most_abh' || sel.most.tag === 'most_so';
    const touchesAlfa = sel.destAccount.tag === 'broker_direct' || sel.destAccount.tag === 'self';

    // Critical sanctions/NBKR rule
    if (isAbhOrSo && sel.destAccount.tag !== 'most_only') {
      score -= 45;
      flags.push({
        level: 'danger',
        title: 'Критический риск: смешивание Абхазии/ЮО с контуром АльфаБрокера (КР)',
        text: 'Прямая привязка Абхазии или Южной Осетии к лицензированному кыргызскому брокеру несёт риск вторичных санкций и претензий НБКР. Переключите получателя на «Изолированный фиатный счёт МОСТА».'
      });
    }

    // Paygine cross-border warning
    if (sel.rfPartner.tag === 'paygine' && (sel.targetBank.tag === 'kr' || sel.targetBank.tag === 'abh' || sel.targetBank.tag === 'so')) {
      score -= 18;
      flags.push({
        level: 'warn',
        title: 'Гипотеза: трансграничный рельс Paygine требует проверки',
        text: 'ООО Банк «Пэйджин» (базовая лицензия №3543) юридически вправе открывать корсчета по 566-ФЗ, но фактическое наличие работающих коридоров в КР/Абхазию/ЮО нужно подтвердить на переговорах.'
      });
    }

    // AFT MCC warning
    if (sel.railIn.tag === 'aft') {
      score -= 16;
      flags.push({
        level: 'warn',
        title: 'Ограничения AFT и высокая себестоимость',
        text: 'Операции AFT строго регулируются правилами НСПК по MCC-кодам и редко укладываются в целевую ставку 0,30%.'
      });
    }

    // Direct to foreign broker warning
    if (sel.destAccount.tag === 'broker_direct') {
      score -= 14;
      flags.push({
        level: 'warn',
        title: 'Повышенный комплаенс-фильтр РФ-банков',
        text: 'Прямой перевод от физлица РФ на счёт иностранного брокера чаще попадает на 115-ФЗ Hold, чем «Transfer to Self» на личный рублёвый счёт клиента.'
      });
    }

    // Wallet limits warning
    if (sel.destAccount.tag === 'wallet') {
      score -= 10;
      flags.push({
        level: 'warn',
        title: 'Лимиты 161-ФЗ на электронные кошельки',
        text: 'Для среднего чека 250 тыс. ₽ и оборота 200 млн ₽/д потребуется полная идентификация клиентов и снятие лимитов ЭСП.'
      });
    }

    // Unnecessary MOST warning on fast KR rails
    if (sel.most.tag !== 'none' && (sel.rfPartner.id === 'tkb' || sel.rfPartner.id === 'mp') && sel.targetBank.tag === 'kr') {
      score -= 6;
      flags.push({
        level: 'warn',
        title: 'Проверьте окупаемость слоя МОСТ',
        text: `Связка ${customNames.rf || sel.rfPartner.name} → ${customNames.fg || sel.targetBank.name} может работать напрямую. Участие МОСТА оправдано только как лёгкого IT/UI-партнёра без движения денег через его счёт.`
      });
    }

    // Fast-track confirmed combo praise!
    if (sel.rfPartner.confirmed && sel.targetBank.confirmed && sel.destAccount.tag === 'self') {
      score = Math.min(96, score + 8);
      flags.unshift({
        level: 'good',
        title: 'Сильная рабочая связка: подтверждённые участники + Transfer to Self',
        text: `${customNames.rf || sel.rfPartner.name} и ${customNames.fg || sel.targetBank.name} уже в высокой стадии проработки, а зачисление на личный RUB-счёт клиента минимизирует трение по 115-ФЗ.`
      });
    }

    // Economics check vs 0.30%
    if (totalPct <= 0.32) {
      flags.push({
        level: 'good',
        title: `Экономика в целевом коридоре (${totalPct.toFixed(2)}% ≤ 0,30%)`,
        text: `При обороте ${dailyVolMln} млн ₽/день себестоимость составит ~${Math.round(dailyVolMln * 10 * totalPct).toLocaleString('ru-RU')} тыс. ₽/день.`
      });
    } else {
      const overPct = totalPct - 0.30;
      const overMonMln = (dailyVolMln * 22 * (overPct / 100)).toFixed(2);
      score -= Math.min(20, Math.round(overPct * 40));
      flags.push({
        level: 'warn',
        title: `Ставка ${totalPct.toFixed(2)}% выше цели 0,30% (+${overPct.toFixed(2)} п.п.)`,
        text: `Переплата относительно целевой модели составляет ~${overMonMln} млн ₽/мес (при 22 раб. днях). Попробуйте переключить ввод на СБП или убрать промежуточное звено.`
      });
    }

    // Timeline check
    if (totalWeeks <= 8) {
      flags.push({ level: 'good', title: `Быстрый горизонт запуска (~${totalWeeks} нед.)`, text: 'Подходит в качестве приоритетного маршрута для быстрого запуска оборота в Q1–Q2.' });
    } else if (totalWeeks >= 14) {
      flags.push({ level: 'warn', title: `Длинный цикл запуска (~${totalWeeks} нед.)`, text: 'Вести как стратегический резерв параллельно с быстрыми маршрутами S01 / S02.' });
    }

    score = Math.max(15, Math.min(98, score));
    const rating = score >= 78 ? 'Перспективно' : (score >= 55 ? 'Требует проверки' : 'Высокий риск');
    const ratingTone = score >= 78 ? 'good' : (score >= 55 ? 'warn' : 'danger');
    return { score, rating, ratingTone, flags };
  }

  // Build a complete Scheme object compatible with all 15 schemes so user can save it as S16, S17...
  function buildCustomSchemeObject(nextNum, title, sel, customNames, feeItems, tlWeeks, dailyVolMln, evalRes) {
    const code = 'S' + String(nextNum).padStart(2, '0');
    const id = 's' + String(nextNum).padStart(2, '0') + '_' + Date.now().toString(36);
    const rfName = (sel.rfPartner.isCustom && customNames.rf) ? customNames.rf : sel.rfPartner.name;
    const fgName = (sel.targetBank.isCustom && customNames.fg) ? customNames.fg : sel.targetBank.name;
    const jurs = ['РФ'];
    if (sel.most.jur && sel.most.jur !== '—' && !jurs.includes(sel.most.jur)) jurs.push(sel.most.jur);
    if (sel.targetBank.jur && !jurs.includes(sel.targetBank.jur)) jurs.push(sel.targetBank.jur);
    const hasRisk = evalRes.flags.some(f => f.level === 'danger' || f.level === 'warn');

    return {
      id,
      code,
      isCustom: true,
      group: 'custom',
      shortTitle: title.length > 34 ? title.slice(0, 33) + '…' : title,
      title,
      summary: `Собранный в конструкторе маршрут: ${sel.railIn.name} → ${rfName}${sel.most.id !== 'none' ? ' + ' + sel.most.name : ''} → ${fgName} → ${sel.destAccount.name}.`,
      goal: `Проверить и запустить пользовательскую связку ${rfName} → ${fgName} при обороте ${dailyVolMln} млн ₽/день.`,
      jurisdictions: jurs,
      readiness: 'Схема подготовлена',
      actualStatus: (sel.rfPartner.confirmed && sel.targetBank.confirmed) ? 'Переговоры' : 'Изучаем',
      decision: evalRes.score >= 78 ? 'Взять в работу' : (evalRes.score >= 55 ? 'Обсудить' : 'Резерв'),
      statusNote: `Собрано в Конструкторе маршрутов (${new Date().toLocaleDateString('ru-RU')}). Рейтинг ИИ-валидатора: ${evalRes.score}/100.`,
      unconfirmedLinks: !(sel.rfPartner.confirmed && sel.targetBank.confirmed),
      leftZone: 'ЮРИСДИКЦИЯ РФ · ПРИЁМ И ШЛЮЗ (ЦБ РФ / 115-ФЗ)',
      rightZone: `ПРИНИМАЮЩИЙ КОНТУР (${sel.targetBank.jur.toUpperCase()}) · ЗАЧИСЛЕНИЕ RUB`,
      crossLabel: `РФ → ${sel.targetBank.jur} (RUB)`,
      crossLabelOut: `${sel.targetBank.jur} → РФ (RUB)`,
      roleAlfa: sel.destAccount.tag === 'most_only' ? 'Изолирован от контура (не участвует напрямую).' : 'Онбординг, сверка KYC и 2-й этап зачисления на брокерский счёт по отдельному поручению.',
      roleMostWithout: 'Прямая работа без создания дополнительного юрлица МОСТ — меньше издержек и быстрее запуск.',
      roleMostWith: sel.most.id !== 'none' ? `${sel.most.name}: ${sel.most.note}` : 'Опциональный технологический / UI-слой для унификации интерфейса и KYC.',
      targetBank: {
        name: fgName,
        bullets: [sel.targetBank.sub, '• Приём RUB без принудительной конвертации', '• Сверка реквизитов и зачисление'],
        meta: {
          jurisdiction: sel.targetBank.jur,
          role: 'Принимающий банк-корреспондент и обслуживание счёта',
          legalStatus: `Кредитная организация (${sel.targetBank.jur})`,
          moneyIn: `RUB от ${rfName}`,
          moneyOut: `Зачисление на ${sel.destAccount.name}`,
          legalBasis: 'Корреспондентский договор / договор банковского счёта',
          fee: `Ориентир: ${sel.targetBank.pct}% (редактируется)`,
          openQuestions: 'Подтвердить лимиты на физлицо, формат реестров и SLA зачисления',
          agreements: sel.targetBank.sub
        }
      },
      destAccount: {
        name: sel.destAccount.name,
        bullets: [sel.destAccount.sub, '• Контроль совпадения ФИО и основания платежа', '• Режим: собрано в Конструкторе'],
        meta: {
          jurisdiction: sel.targetBank.jur,
          role: 'Конечная точка зачисления средств',
          legalStatus: sel.destAccount.name,
          moneyIn: `Чистая сумма RUB из ${fgName}`,
          moneyOut: 'Использование клиентом / 2-й этап',
          legalBasis: sel.destAccount.note,
          fee: '0%',
          openQuestions: 'Порядок возврата и документального подтверждения при обратном выводе',
          agreements: 'Клиентский договор'
        }
      },
      variants: [
        {
          label: `${rfName} (${sel.railIn.name.split(' ')[0]})`,
          partnerBadge: 'РФ-ПАРТНЁР / ШЛЮЗ',
          partnerName: rfName,
          partnerLegal: sel.rfPartner.legal,
          partnerBullets: [
            `• Ввод: ${sel.railIn.name}`,
            `• ${sel.rfPartner.sub}`,
            `• Слой МОСТ: ${sel.most.name}`,
            `• Ориентир срока: ~${tlWeeks} нед.`
          ],
          railInTitle: sel.railIn.name.split(' (')[0],
          railInSub: sel.railIn.sub,
          railCrossTitle: `Перевод → ${sel.targetBank.jur}`,
          railCrossSub: `RUB → ${fgName}`,
          partnerMeta: {
            jurisdiction: 'Российская Федерация',
            role: `Приём RUB (${sel.railIn.name}) и отправка в ${fgName}`,
            legalStatus: sel.rfPartner.legal,
            moneyIn: `RUB от физлица РФ (${sel.railIn.sub})`,
            moneyOut: `RUB в ${fgName}`,
            legalBasis: 'Договор расчётного / технологического партнёрства',
            fee: `Ориентир: ${sel.rfPartner.pct}%`,
            openQuestions: sel.rfPartner.note,
            agreements: sel.rfPartner.status
          }
        }
      ],
      econ: {
        dailyVolMln,
        avgTicketK: 250,
        workDays: 22,
        rfBankFeePct: sel.rfPartner.pct,
        partnerFeePct: sel.railIn.pct + sel.most.pct,
        foreignBankFeePct: sel.targetBank.pct,
        liquidityPct: 0,
        kycCostRub: 100,
        infraKMonth: 250,
        ourClientFeePct: Number((sel.rfPartner.pct + sel.railIn.pct + sel.most.pct + sel.targetBank.pct + 0.20).toFixed(2))
      },
      customFeeItems: feeItems,
      customTimeline: {
        summary: tlWeeks >= 16 ? `${Math.round(tlWeeks / 4)} мес.` : `${Math.max(2, tlWeeks - 1)}–${tlWeeks + 2} нед.`,
        contractW: Math.max(1, Math.round(tlWeeks * 0.45)),
        techW: Math.max(1, Math.round(tlWeeks * 0.35)),
        pilotW: Math.max(1, Math.round(tlWeeks * 0.20)),
        targetDate: '',
        blocker: evalRes.flags[0] ? evalRes.flags[0].title : 'Согласование тарифов и тех. регламента'
      },
      legal: [
        sel.destAccount.note,
        sel.rfPartner.note,
        sel.targetBank.note,
        hasRisk ? 'Внимание: ИИ-валидатор отметил комплаенс/тарифные вопросы — проверьте вкладку «ИИ-консультант».' : 'Связка прошла базовую проверку совместимости конструктора.'
      ],
      tech: [
        `Способ приёма в РФ: ${sel.railIn.name} (${sel.railIn.sub}).`,
        `Интеграция API / Webhook со стороной ${rfName} и сверка реестров с ${fgName}.`,
        'Идемпотентность платежей, проверка ФИО до списания и автоматическая обработка возвратов.'
      ],
      pros: [
        `Гибкая авторская конфигурация под конкретные переговоры (${rfName} → ${fgName}).`,
        `Оценочный срок запуска: ~${tlWeeks} нед.`,
        sel.most.id === 'none' ? 'Нет лишнего юридического посредника.' : `Слой ${sel.most.name} закрывает клиентский интерфейс / изоляцию.`
      ],
      cons: evalRes.flags.filter(f => f.level !== 'good').map(f => `${f.title}: ${f.text}`),
      questions: [
        `Подтверждает ли ${rfName} работу со способом ввода «${sel.railIn.name}» на объёме ${dailyVolMln} млн ₽/день?`,
        `Готов ли ${fgName} принимать прямой поток RUB от ${rfName} без скрытой конвертации?`,
        'Какие лимиты на 1 клиента (день/месяц) и порядок возврата комиссии при отказе?'
      ],
      unresolved: ['Получить письменное подтверждение тарифа', 'Согласовать API-спецификацию и формат реестра'],
      owner: 'Руководитель проекта',
      deadline: '',
      nextStep: `Провести первичный созвон с ${rfName} и проверить стыковку с ${fgName}`,
      sources: ['Сформировано в Конструкторе маршрутов (Стратегия 2027)'],
      ai: {
        verdict: `Оценка Конструктора: ${evalRes.score}/100 (${evalRes.rating}). ${evalRes.flags[0] ? evalRes.flags[0].title + '.' : ''}`,
        prospect: evalRes.score >= 78 ? 'Высокая — связка сбалансирована по риску и скорости.' : 'Средняя/условная — сначала закройте отмеченные ограничения.',
        advantage: `Прямая стыковка ${sel.railIn.name} → ${rfName} → ${fgName}.`,
        weakness: (evalRes.flags.find(f => f.level === 'danger' || f.level === 'warn') || { text: 'Неподтверждённые коммерческие условия.' }).text,
        checkFirst: `Письменно подтвердить у ${rfName} тариф и допустимость направления ${sel.targetBank.jur}.`,
        removeMiddlemen: sel.most.id === 'none' ? 'Цепочка уже минимальна.' : 'Проверьте экономику при отключении слоя МОСТ.',
        needMost: sel.most.id === 'none' ? 'Не используется (прямая модель).' : sel.most.note,
        mostJurisdiction: sel.most.jur || 'Не требуется',
        mainPartner: `${rfName} + ${fgName}`,
        blockers: (evalRes.flags.find(f => f.level === 'danger') || evalRes.flags[0] || { title: 'Согласование тарифа' }).title,
        alternatives: 'Сравните с эталонными маршрутами S01 (Мир Привилегий) и S02 (ТКБ × ESB).'
      }
    };
  }

  // ---------- 3. INTERACTIVE AI CONSULTANT (4 LENSES + Q&A ENGINE) ----------
  const AI_LENSES = [
    { id: 'arch', name: 'Архитектор (Общий)', sub: 'Перспектива, баланс риска и скорости' },
    { id: 'cbr', name: 'Комплаенс ЦБ РФ', sub: '115-ФЗ, НСПК, лимиты, транзит' },
    { id: 'nbkr', name: 'НБКР и санкции', sub: 'Вторичные санкции и лицензия КР' },
    { id: 'econ', name: 'Оптимизатор 0,30%', sub: 'Разбор статей комиссий и маржи' }
  ];

  const AI_QUICK_QS = [
    'Как снизить ставку до 0,30%?',
    'Нужен ли здесь МОСТ и где его открыть?',
    'Какие 3 главных вопроса задать партнёру завтра?',
    'Что может сорвать запуск этой схемы?',
    'Как безопасно организовать обратный вывод?',
    'Сравни с S01 (МП Банк) и S02 (ТКБ × ESB)'
  ];

  function getLensReport(lensId, scheme, eff, calc, ui) {
    const isAbhSo = scheme.id === 's11' || scheme.id === 's12' || (scheme.jurisdictions || []).some(j => j.includes('Абхаз') || j.includes('Осет'));
    const isPaygine = scheme.id.startsWith('s06') || scheme.id.startsWith('s07') || scheme.id.startsWith('s08') || scheme.id.startsWith('s09') || scheme.id.startsWith('s10');
    const enabledCosts = (eff.feeItems || []).filter(f => f.enabled && f.role !== 'margin');
    const volDay = calc.volDay;
    const workDays = eff.econ.workDays || 22;

    if (lensId === 'cbr') {
      return {
        headline: 'Проверка глазами комплаенс-офицера российского банка (115-ФЗ / ФЗ-173)',
        cards: [
          { title: 'Главный триггер 115-ФЗ', body: ui.direction === 'out'
            ? 'Обратный вывод из-за рубежа в РФ проверяется в 3 раза жёстче ввода: клиенту понадобятся подтверждение первичного вывода, брокерский отчёт и справка об источнике дохода.'
            : 'Совпадение ФИО отправителя в РФ и владельца счёта за рубежом (Transfer to Self) — ключевой щит. Без 100% совпадения ФИО банк квалифицирует поток как транзит в пользу третьих лиц.' },
          { title: 'Поведенческие лимиты на 1 клиента', body: `При среднем чеке ${eff.econ.avgTicketK} тыс. ₽ и ~${calc.txDay} оп./день критично настроить автоматический контроль: не более 1–2 переводов в сутки на одно физлицо и предпроверку KYC до списания денег.` },
          { title: 'Риск роли МОСТА в РФ', body: ui.mostMode === 'with'
            ? 'Если российское ООО «МОСТ» пропустит чужие деньги через свой расчётный счёт без статуса БПА (161-ФЗ), счёт заблокируют по 115-ФЗ в течение 2–4 недель. Безопасный вариант — только IT-интерфейс и передача API-ордеров.'
            : 'Работа без российского юрлица-посредника снимает риск транзитного счёта, но РФ-банку может понадобиться резидент РФ для подписания технологического договора.' },
          { title: 'Что зафиксировать в договоре с РФ-партнёром', body: '1) Чёткий SLA на разбор HOLD (до 24 ч); 2) Автовозврат без удержания штрафов при отказе зачисления; 3) Закрытый перечень запрашиваемых KYC-документов.' }
        ]
      };
    }

    if (lensId === 'nbkr') {
      return {
        headline: 'Проверка глазами регулятора КР (НБКР) и комплаенса банков-корреспондентов',
        cards: [
          { title: 'Санкционный контур и лицензия АльфаБрокера', body: isAbhSo
            ? 'КРИТИЧЕСКИЙ ФЛАГ: любая прямая связь ОсОО «АльфаБрокер» (КР) с банками Абхазии или Южной Осетии создаёт риск потери корсчетов банков КР и вопросов со стороны НБКР. Только 100% изолированный фиатный МОСТ без упоминания брокера.'
            : 'Маршрут РФ → Кыргызстан на личный рублёвый счёт клиента (Transfer to Self) соответствует практике банков КР (ESB, Айыл, Элдик, ФКБ) при условии, что российский банк-отправитель не находится под блокирующими ограничениями корреспондентов банка КР.' },
          { title: 'Разделение этапов (Банк КР vs Брокер)', body: 'Сохраняйте строгое 2-этапное разделение: Этап 1 — перевод собственных рублей на личный счёт клиента в банке КР; Этап 2 — самостоятельное распоряжение клиента на пополнение брокерского счёта.' },
          { title: 'Диверсификация банков КР', body: `На объёме ${eff.econ.dailyVolMln} млн ₽/день нельзя зависеть от одного банка КР: целевая структура — основной поток в ESB (где уже идёт интеграция) + резерв в Айыл / Элдик / ФКБ.` },
          { title: 'Валютный контроль и отсутствие FX-риска', body: 'Расчёты RUB → RUB без принудительной конвертации в KGS исключают курсовые споры с клиентами и упрощают сверку реестров.' }
        ]
      };
    }

    if (lensId === 'econ') {
      const ranked = enabledCosts.map(f => {
        const val = Number(f.value) || 0;
        let rubDay = 0;
        if (f.type === 'pct') rubDay = volDay * (val / 100);
        else if (f.type === 'fix_op') rubDay = calc.txDay * val;
        else if (f.type === 'fix_mo') rubDay = val / workDays;
        const effPct = volDay > 0 ? (rubDay / volDay) * 100 : 0;
        return { name: f.name, status: f.status, effPct, rubMon: rubDay * workDays };
      }).sort((a, b) => b.rubMon - a.rubMon);

      const top = ranked[0];
      const gap = calc.effectiveCostPct - 0.30;
      return {
        headline: `Аудит экономики: текущая себестоимость ${calc.effectiveCostPct.toFixed(2)}% (цель 0,30%)`,
        isEconLens: true,
        gap,
        ranked,
        cards: [
          { title: 'Главный драйвер себестоимости', body: top
            ? `Статья «${top.name}» съедает ${top.effPct.toFixed(2)}% оборота (${Math.round(top.rubMon / 1e4) / 100} млн ₽/мес) — это главный рычаг торга на переговорах.`
            : 'Все статьи себестоимости отключены.' },
          { title: 'Отклонение от цели 0,30%', body: gap <= 0.01
            ? `Отлично: маршрут укладывается в целевую ставку 0,30%. При обороте ${eff.econ.dailyVolMln} млн ₽/д и вашей марже ${calc.marginPct.toFixed(2)}% операционная прибыль составляет ${(calc.opProfitMon / 1e6).toFixed(2)} млн ₽/мес.`
            : `Превышение цели на +${gap.toFixed(2)} п.п. стоит ${(volDay * (gap / 100) * workDays / 1e6).toFixed(2)} млн ₽/мес. Чтобы выйти на 0,30%, нужно либо добиться объёмной скидки за 4+ млрд ₽/мес, либо выключить промежуточного посредника.` },
          { title: 'Аргумент для торга с банком', body: `Гарантированный поток ${eff.econ.dailyVolMln} млн ₽/день (${(calc.volMon / 1e9).toFixed(2)} млрд ₽/мес) приносит партнёру даже при ставке 0,25–0,30% чистый комиссионный доход ${(calc.volMon * 0.003 / 1e6).toFixed(1)} млн ₽/мес без кредитного риска.` },
          { title: 'Проверка неподтверждённых статей', body: isPaygine
            ? 'По Paygine пока нет подтверждённых тарифов под объём 200 млн ₽/д — используйте 62-вопросный лист и требуйте шкалу скидок от 1 млрд ₽/мес.'
            : 'Все статьи со статусом «Гипотеза» или «Предложение» необходимо закрыть письменным тарифным приложением до начала API-интеграции.' }
        ]
      };
    }

    // Default: 'arch'
    return {
      headline: scheme.ai.verdict,
      cards: [
        { title: 'Перспектива и преимущество', body: `${scheme.ai.prospect} Главное преимущество: ${scheme.ai.advantage}` },
        { title: 'Самое слабое место и первый шаг', body: `${scheme.ai.weakness} Проверить первым: ${scheme.ai.checkFirst}` },
        { title: 'Нужен ли МОСТ и посредники?', body: `${scheme.ai.needMost} (Юрисдикция: ${scheme.ai.mostJurisdiction}). По посредникам: ${scheme.ai.removeMiddlemen}` },
        { title: 'Основной партнёр, блокеры и альтернативы', body: `Партнёр: ${scheme.ai.mainPartner}. Блокеры: ${scheme.ai.blockers}. Альтернативы: ${scheme.ai.alternatives}` }
      ]
    };
  }

  function answerConsultantQuestion(qRaw, scheme, eff, calc, ui) {
    const q = (qRaw || '').toLowerCase();
    const volDay = calc.volDay;
    const workDays = eff.econ.workDays || 22;

    if (q.includes('0,3') || q.includes('0.3') || q.includes('ставк') || q.includes('удешев') || q.includes('комис') || q.includes('эконом')) {
      const gap = calc.effectiveCostPct - 0.30;
      if (gap <= 0.01) {
        return `По текущим настройкам схема «${scheme.shortTitle}» уже в целевом коридоре (${calc.effectiveCostPct.toFixed(2)}% ≤ 0,30%). На объёме ${eff.econ.dailyVolMln} млн ₽/д себестоимость составляет ${(calc.totalCostMon / 1e6).toFixed(2)} млн ₽/мес. Дальнейшая оптимизация возможна через фиксированную абонентскую плату за KYC/IT при росте чека выше ${eff.econ.avgTicketK} тыс. ₽.`;
      }
      return `Сейчас себестоимость ${calc.effectiveCostPct.toFixed(2)}% — на +${gap.toFixed(2)} п.п. выше цели (переплата ~${(volDay * (gap / 100) * workDays / 1e6).toFixed(2)} млн ₽/мес). Три шага к 0,30%: 1) Убрать или перевести на фикс самую дорогую процентную статью; 2) Зафиксировать в договоре объёмную шкалу скидок при выходе на 100–200 млн ₽/д; 3) Использовать СБП/межбанк вместо карточного AFT.`;
    }
    if (q.includes('мост') || q.includes('юрисдик') || q.includes('открыть') || q.includes('ооо')) {
      return `Рекомендация по МОСТУ для ${scheme.code}: ${scheme.ai.needMost} Оптимальная юрисдикция: ${scheme.ai.mostJurisdiction}. Если цель — быстрый запуск с минимальной ставкой, начинайте «Без МОСТА» (${scheme.roleMostWithout}), а МОСТ подключайте только как лёгкий IT/UI-слой или для комплаенс-изоляции нестандартных юрисдикций.`;
    }
    if (q.includes('вопрос') || q.includes('завтра') || q.includes('переговор') || q.includes('спросит')) {
      const top3 = (scheme.questions || []).slice(0, 3).map((x, i) => `${i + 1}) ${x}`).join(' ');
      return `Топ-3 вопроса партнёру по ${scheme.code} на ближайший созвон: ${top3} Обязательно зафиксируйте ответы письменно с указанием лимитов на 1 клиента и порядка возврата комиссии при отказе.`;
    }
    if (q.includes('сорв') || q.includes('риск') || q.includes('слаб') || q.includes('блокер')) {
      return `Главные риски запуска ${scheme.code}: Слабое место — ${scheme.ai.weakness} Главный блокер срока (${eff.timeline.summary}) — ${eff.timeline.blocker || scheme.ai.blockers}. Первым действием проверьте: ${scheme.ai.checkFirst}`;
    }
    if (q.includes('вывод') || q.includes('обратн')) {
      return `Обратный вывод (КР → РФ) в ${scheme.code} технически возможен по тому же корсчёту, но комплаенс РФ-банка на входящий трансгран жёстче: заранее согласуйте с банком-партнёром перечень документов, подтверждающих «возврат собственных средств» (платёжка первичного ввода + выписка счёта), иначе возможны задержки HOLD до 3–5 дней.`;
    }
    if (q.includes('сравн') || q.includes('s01') || q.includes('s02') || q.includes('лучше')) {
      return `Сравнение ${scheme.code} с приоритетными маршрутами: S02 (ТКБ × ESB, 3–5 нед., уже в договоре) — самый быстрый к запуску; S01 (Мир Привилегий × Sendy, 4–8 нед., тех. подтверждено) — главный масштабируемый канал под 200 млн ₽/д. Текущая схема ${scheme.code} (${eff.timeline.summary}, ${calc.effectiveCostPct.toFixed(2)}%, решение: ${eff.decision}) — ${scheme.ai.prospect}`;
    }
    return `Анализ ${scheme.code} («${scheme.shortTitle}»): ${scheme.ai.verdict} Текущая себестоимость ${calc.effectiveCostPct.toFixed(2)}%, ориентир запуска ${eff.timeline.summary}. Первое действие: ${scheme.ai.checkFirst}`;
  }

  return {
    BUILDER_SLOTS,
    AI_LENSES,
    AI_QUICK_QS,
    evaluateBuiltRoute,
    buildCustomSchemeObject,
    getLensReport,
    answerConsultantQuestion
  };
})();
