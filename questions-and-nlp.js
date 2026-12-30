/* =====================================================================
   ALFABROKER x MOST — INDIVIDUAL SCHEME QUESTIONS (S01..S17)
   & TEXT-TO-SCHEME WIZARD WITH CLARIFYING QUESTIONS
   ===================================================================== */
(function () {
  // ---------- 1. Individual Tailored Questions for Each Scheme (S01..S17) ----------
  const SCHEME_INDIVIDUAL_QUESTIONS = {
    s01: [
      { id: 's01_q1', q: 'Подтверждает ли Банк «Мир Привилегий» целевую совокупную ставку 0,30% при обороте 200 млн ₽/день и какая ставка действует на пилоте (10–30 млн ₽/д)?' },
      { id: 's01_q2', q: 'Как распределяется комиссия и ответственность при связке МП Банк × ПС Sendy — нужна ли прослойка Sendy или прямой канал МП дешевле?' },
      { id: 's01_q3', q: 'С какими именно банками КР (ESB, Айыл, Элдик, ФКБ) у МП Банка уже открыты прямые рублёвые корсчета ЛОРО/НОСТРО без конвертации?' },
      { id: 's01_q4', q: 'Принимает ли комплаенс МП Банка верифицированный KYC-пакет от ОсОО «АльфаБрокер» и какие лимиты по 115-ФЗ установлены на 1 физлицо в сутки/месяц?' },
      { id: 's01_q5', q: 'Каков регламент и SLA разбора приостановленных операций (HOLD 115-ФЗ) и автоматического возврата при несовпадении ФИО?' },
      { id: 's01_q6', q: 'Поддерживается ли обратный вывод RUB (КР → МП Банк → счёт физлица в РФ) и по какой ставке?' },
      { id: 's01_q7', q: 'Есть ли у МП Банка / Sendy готовый API, Webhook-уведомления и Sandbox для тестовой транзакции на 1 млн ₽?' }
    ],
    s02: [
      { id: 's02_q1', q: 'Какие дневные и месячные лимиты СБП на 1 физлицо и на весь канал фиксируются в текущем договоре с ТКБ?' },
      { id: 's02_q2', q: 'Какова финальная суммарная ставка по договору ТКБ × ESB (включая тариф НСПК/СБП) и предусмотрена ли ступенчатая скидка от объёма?' },
      { id: 's02_q3', q: 'Какое время (SLA) занимает цепочка «СБП в ТКБ → личный счёт клиента в ESB → согласованный транзит в ОсОО «АльфаБрокер»»?' },
      { id: 's02_q4', q: 'Поддерживает ли договор ТКБ генерацию динамического QR и платёжных ссылок в нашем интерфейсе для пополнения собственного счёта в ESB?' },
      { id: 's02_q5', q: 'Как организована автоматическая сверка реестров между ТКБ, ESB и ОсОО «АльфаБрокер» (API / выгрузки / idempotency)?' },
      { id: 's02_q6', q: 'Возможен ли обратный вывод RUB из ESB через ТКБ обратно клиенту в РФ и какие документы требует 115-ФЗ на входящий возврат?' }
    ],
    s03: [
      { id: 's03_q1', q: 'Готовы ли Айыл Банк, Элдик Банк и ФКБ подтвердить такую же транзитную модель (личный счёт клиента → ОсОО «АльфаБрокер»), как уже согласовано с ESB?' },
      { id: 's03_q2', q: 'Какие из 4 банков КР предоставляют полноценный API / вебхуки для автоматического получения выписок и статусов зачисления (для Панели казначея)?' },
      { id: 's03_q3', q: 'Какие прямые рублёвые корсчета с несанкционными банками РФ действуют в каждом из 4 банков КР и нет ли скрытого FX-спреда?' },
      { id: 's03_q4', q: 'Какие месячные лимиты входящего рублёвого потока комфортно выдерживает каждый из 4 банков без запросов со стороны НБКР?' },
      { id: 's03_q5', q: 'В каком из 4 банков КР быстрее всего настроить дистанционное открытие рублёвых счетов гражданам РФ по KYC Брокера?' },
      { id: 's03_q6', q: 'Какую комиссию зачисляющий банк КР берёт за входящий RUB и за внутренний транзит на брокерский счёт ОсОО «АльфаБрокер»?' }
    ],
    s04: [
      { id: 's04_q1', q: 'Готов ли Т-Банк на первичных переговорах рассмотреть партнёрский поток 100–200 млн ₽/день на личные счета клиентов в банках КР?' },
      { id: 's04_q2', q: 'Какая реальная комиссия и лимит на физлицо действуют у Т-Банка при прямых переводах в КР (ESB / Айыл / Элдик) и возможен ли спецтариф?' },
      { id: 's04_q3', q: 'Как антифрод и комплаенс Т-Банка (115-ФЗ) реагируют на регулярные переводы физлиц в КР и примет ли банк KYC-досье от Брокера?' },
      { id: 's04_q4', q: 'Есть ли у Т-Банка партнёрский API / платёжный виджет для бесшовного инициирования перевода из кабинета клиента?' },
      { id: 's04_q5', q: 'Через какие банки КР переводы от Т-Банка идут напрямую в RUB без промежуточной конвертации в сомы (KGS)?' },
      { id: 's04_q6', q: 'Поддерживается ли обратный перевод RUB из КР на счета клиентов в Т-Банке без блокировок по 115-ФЗ?' }
    ],
    s05: [
      { id: 's05_q1', q: 'Какие системы денежных переводов (СДП) сейчас зачисляют RUB → RUB на счета в КР без скрытой конвертации и курсового спреда?' },
      { id: 's05_q2', q: 'Каковы жёсткие лимиты СДП на 1 операцию, сутки и месяц на одного отправителя — укладывается ли средний чек 250 тыс. ₽?' },
      { id: 's05_q3', q: 'Есть ли у выбранных СДП и банков 2-го эшелона полноценный API для автоматизации или требуется ручная обработка?' },
      { id: 's05_q4', q: 'Какова реальная итоговая ставка (комиссия СДП + банк-эмитент + банк КР) — реально ли приблизиться к 0,30–0,50%?' },
      { id: 's05_q5', q: 'Какой риск внезапного отключения киргизских банков от конкретной СДП под давлением вторичных санкций?' },
      { id: 's05_q6', q: 'Доступен ли обратный вывод через ту же СДП на карту/счёт клиента в РФ?' }
    ],
    s06: [
      { id: 's06_q1', q: 'Через какие конкретные российские банки и РНКО Paygine предоставляет BaaS, White Label и выпуск электронных кошельков?' },
      { id: 's06_q2', q: 'Обязательна ли регистрация российского ООО «Мост» для подключения BaaS / White Label или возможен прямой договор с иностранной компанией?' },
      { id: 's06_q3', q: 'Кто юридически является владельцем счёта/кошелька и какие лимиты по 161-ФЗ действуют после дистанционной идентификации?' },
      { id: 's06_q4', q: 'Какова полная экономика Paygine: стоимость подключения, ежемесячная абонентка, стоимость KYC и % за ввод/вывод?' },
      { id: 's06_q5', q: 'Можно ли получить документацию API и доступ к Sandbox до подписания договора, и каков реальный срок запуска White Label?' },
      { id: 's06_q6', q: 'Поддерживается ли дальнейший вывод средств с кошелька Paygine на личный рублёвый счёт клиента в Кыргызстане?' }
    ],
    s07: [
      { id: 's07_q1', q: 'Какие категории получателей и MCC-коды разрешены Paygine для операций пополнения счетов через AFT?' },
      { id: 's07_q2', q: 'Соответствует ли номинальный счёт «Кубышка» правовому содержанию перевода собственных средств клиента в зарубежный банк (нет ли переквалификации по 115-ФЗ)?' },
      { id: 's07_q3', q: 'Какие лимиты НСПК/Мир и банков-эмитентов действуют на AFT-списания и как распределяется риск чарджбэков?' },
      { id: 's07_q4', q: 'Какова суммарная себестоимость цепочки «AFT-пополнение + распределение через Кубышку + вывод в КР» (укладывается ли в 0,30–0,50%)?' },
      { id: 's07_q5', q: 'Требуется ли обеспечительный депозит или предварительное фондирование (rolling reserve) при обороте 200 млн ₽/день?' },
      { id: 's07_q6', q: 'Поддерживает ли «Кубышка» автоматические возвраты и расщепление комиссий (split payments) по API?' }
    ],
    s08: [
      { id: 's08_q1', q: 'Есть ли у Paygine готовая техническая и договорная интеграция с Банком «Мир Привилегий» и/или ПС Sendy?' },
      { id: 's08_q2', q: 'На сколько базисных пунктов участие Paygine удорожает ставку по сравнению с прямой интеграцией S01 (МП × Sendy) и оправдана ли эта прослойка?' },
      { id: 's08_q3', q: 'Как распределяются роли и ответственность за 115-ФЗ, KYC и возвраты между ООО «Мост», Paygine, МП Банком и Sendy?' },
      { id: 's08_q4', q: 'Готов ли Paygine подключить предложенный нами банк-партнёр (МП Банк / ТКБ) как расчётный банк под наш проект?' },
      { id: 's08_q5', q: 'Кто формирует единый реестр сверки и гарантирует SLA при сбоях на стыке трёх участников?' }
    ],
    s09: [
      { id: 's09_q1', q: 'Имеет ли Paygine действующие промышленные интеграции с банками Кыргызстана (ESB, Айыл, Элдик, ФКБ) для прямого перевода RUB?' },
      { id: 's09_q2', q: 'Готов ли Paygine заключить прямой договор с лицензированным кыргызским брокером ОсОО «АльфаБрокер» без российского ООО?' },
      { id: 's09_q3', q: 'Какие категории финансовых и брокерских продуктов исключены из обслуживания комплаенсом Paygine?' },
      { id: 's09_q4', q: 'Возможна ли через Paygine работа с Абхазией или Южной Осетией и какие банки там реально подключены?' },
      { id: 's09_q5', q: 'Какова итоговая стоимость трансграничного перевода через Paygine при объёме 200 млн ₽/день?' }
    ],
    s10: [
      { id: 's10_q1', q: 'Какие отдельные IT-модули (KYC/распознавание документов, антифрод, API-шлюз, реестры сверок) Paygine готов поставлять без участия в движении денег?' },
      { id: 's10_q2', q: 'Доступна ли фиксированная SaaS-оплата (без % от оборота 200 млн ₽/д) за технологические сервисы Paygine?' },
      { id: 's10_q3', q: 'Как обеспечивается соблюдение 152-ФЗ (хранение ПДн граждан РФ) при передаче KYC-данных от Paygine в ОсОО «АльфаБрокер»?' },
      { id: 's10_q4', q: 'Насколько быстрее и дешевле интеграция модулей Paygine по сравнению с доработкой собственной панели (WEBFACT)?' },
      { id: 's10_q5', q: 'Какой SLA (аптайм, время реакции поддержки) фиксируется в договоре технологического подряда?' }
    ],
    s11: [
      { id: 's11_q1', q: 'Как обеспечить 100% юридическую и комплаенс-изоляцию абхазского контура от ОсОО «АльфаБрокер», чтобы не создать рисков для лицензии НБКР и счетов в КР?' },
      { id: 's11_q2', q: 'Какие банки Абхазии реально открывают рублёвые счета физлицам РФ и иностранным юрлицам, и возможна ли дистанционная идентификация?' },
      { id: 's11_q3', q: 'Какими каналами и по какой ставке средства с абхазских счетов могут далее попадать в контур КР или возвращаться в РФ?' },
      { id: 's11_q4', q: 'Какие дневные объёмы (10 / 50 / 200 млн ₽) технически способна переварить банковская инфраструктура Абхазии?' },
      { id: 's11_q5', q: 'Нужна ли регистрация локального ООО «Мост» в Абхазии и каковы налоговые/валютные последствия?' }
    ],
    s12: [
      { id: 's12_q1', q: 'Как полностью изолировать контур Южной Осетии от ОсОО «АльфаБрокер», чтобы исключить вторичные санкционные риски в Кыргызстане?' },
      { id: 's12_q2', q: 'Какие банки РЮО имеют действующие прямые рублёвые корсчета в РФ и поддерживают дистанционный банкинг / API?' },
      { id: 's12_q3', q: 'Возможно ли открытие личных счетов гражданам РФ и счёта ООО «Мост» в РЮО без личного визита?' },
      { id: 's12_q4', q: 'Какова реальная пропускная способность банков РЮО и какая итоговая себестоимость прогона 100 млн ₽?' },
      { id: 's12_q5', q: 'Как решается «последняя миля» — перевод ликвидности из РЮО в целевую юрисдикцию без потери комплаенс-чистоты?' }
    ],
    s13: [
      { id: 's13_q1', q: 'В какой юрисдикции (РФ, КР или связка) и с каким статусом (IT-оператор, White Label, ПО) целесообразно запускать фиатный сервис «Мост»?' },
      { id: 's13_q2', q: 'Какой якорный банк готов предоставить расчётную инфраструктуру и выпуск виртуальных карт/кошельков под брендом «Мост»?' },
      { id: 's13_q3', q: 'Как развести фиатный бренд «Мост» и брокерские операции ОсОО «АльфаБрокер», чтобы у сервиса была самостоятельная фиатная бизнес-модель?' },
      { id: 's13_q4', q: 'Какой бюджет (разработка + комплаенс + привлечение) и срок требуются для запуска MVP сервиса «Мост»?' },
      { id: 's13_q5', q: 'Чем экономически «Мост» превзойдёт прямые банковские интеграции S01/S02 на горизонте 12 месяцев?' }
    ],
    s14: [
      { id: 's14_q1', q: 'Какой статус для ООО «Мост» в РФ оптимален по сроку и рискам — БПА (161-ФЗ), агент банка или партнёрство с готовой РНКО?' },
      { id: 's14_q2', q: 'Применим ли механизм заранее данного акцепта (ЗДА) к регулярным пополнениям клиентов и какие банки РФ поддерживают его по API?' },
      { id: 's14_q3', q: 'Какие требования к спецсчёту 40821, отчётности и финмониторингу 115-ФЗ возникают у ООО «Мост» в статусе БПА?' },
      { id: 's14_q4', q: 'Какая налоговая нагрузка (УСН/ОСНО, НДС) возникает у российского ООО «Мост» при агентской комиссии 0,05–0,20%?' },
      { id: 's14_q5', q: 'Есть ли готовая РНКО-партнёр, согласная подключить ООО «Мост» с приёмом RUB и выводом по корсчетам в КР?' }
    ],
    s15: [
      { id: 's15_q1', q: 'При каком подтверждённом дневном обороте (300 или 500 млн ₽/д) инвестиции в собственную лицензию ПО (НБКР) или РНКО (ЦБ РФ) окупаются за 6–9 месяцев?' },
      { id: 's15_q2', q: 'Можно ли запустить 1-й этап («Единое приложение нескольких банков» без касания денег) уже в H1 2027 поверх S01 + S02 + S03?' },
      { id: 's15_q3', q: 'Какие требования к уставному капиталу, локальному директору и деловой репутации бенефициаров предъявляет НБКР для лицензии ПО?' },
      { id: 's15_q4', q: 'Что быстрее и безопаснее: покупка готовой РНКО в РФ или получение лицензии Платёжной организации в Кыргызстане?' },
      { id: 's15_q5', q: 'Какой ежемесячный OPEX (комплаенс, риск-офицер, аудит, инфраструктура) потребует содержание собственной лицензируемой компании?' }
    ],
    s16: [
      { id: 's16_q1', q: 'Какие комфортные дневные лимиты (в млн ₽ и кол-ве операций) выдерживают ТКБ, МП Банк и Т-Банк без срабатывания триггеров 115-ФЗ?' },
      { id: 's16_q2', q: 'Какой минимальный месячный оборот нужно гарантировать каждому банку РФ, чтобы сохранить льготную ставку 0,25–0,30%?' },
      { id: 's16_q3', q: 'По каким метрикам роутер должен автоматически переключать трафик на резервный банк (время зачисления > 15 мин, % холдов > 2%, исчерпание квоты)?' },
      { id: 's16_q4', q: 'Достаточно ли для ООО «Мост» статуса IT-оператора (0 ₽ на счетах), чтобы юридически чисто маршрутизировать заявки между банками?' },
      { id: 's16_q5', q: 'Как связать квоты роутера с Панелью казначея (WEBFACT), чтобы автоматически балансировать остатки по 4 банкам КР?' },
      { id: 's16_q6', q: 'Как обеспечить бесшовный клиентский опыт, если сегодня заявка пошла через ТКБ→ESB, а завтра через МП→Айыл?' }
    ],
    s17: [
      { id: 's17_q1', q: 'Готов ли комплаенс ESB (и Айыл Банка) к процедуре Pre-Compliance — предварительной проверке досье VIP-клиента за 2–4 часа ДО отправки 5–50 млн ₽?' },
      { id: 's17_q2', q: 'Какой минимальный стандартный пакет документов (2-НДФЛ, дивиденды, продажа активов + уведомление ФНС по 173-ФЗ) закрывает вопросы обоих банков без дозапросов?' },
      { id: 's17_q3', q: 'Какие несанкционные банки РФ стабильно пропускают крупные рублёвые переводы по реквизитам (СПФС) на личные счета в КР без блокировки?' },
      { id: 's17_q4', q: 'Каков фактический тариф (фикс + корсчётный %) на чеке 10–50 млн ₽ — реально ли удержать себестоимость в диапазоне 0,08–0,15%?' },
      { id: 's17_q5', q: 'Готовы ли VIP-клиенты подавать уведомление об открытии зарубежного счёта в ФНС РФ и отчёт о движении средств?' },
      { id: 's17_q6', q: 'Как организовать обратный VIP-вывод крупных сумм (КР → РФ) с предварительным согласованием входящего контроля 115-ФЗ в банке РФ?' }
    ]
  };

  function getIndividualQuestionsForScheme(scheme) {
    if (!scheme) return [];
    if (SCHEME_INDIVIDUAL_QUESTIONS[scheme.id]) {
      return SCHEME_INDIVIDUAL_QUESTIONS[scheme.id].map(x => ({ id: x.id, q: x.q }));
    }
    if (Array.isArray(scheme.individualQuestions) && scheme.individualQuestions.length) {
      return scheme.individualQuestions.map((x, i) => typeof x === 'string' ? { id: `${scheme.id}_iq_${i + 1}`, q: x } : { id: x.id || `${scheme.id}_iq_${i + 1}`, q: x.q });
    }
    // Fallback for custom schemes created earlier in Builder
    const base = (scheme.questions || []).map((q, i) => ({ id: `${scheme.id}_q_${i + 1}`, q }));
    const extra = [
      { id: `${scheme.id}_q_fee`, q: `Подтверждена ли расчётная ставка и лимиты по партнёру «${(scheme.variants && scheme.variants[0] && scheme.variants[0].partnerName) || scheme.shortTitle}»?` },
      { id: `${scheme.id}_q_kyc`, q: 'Принимают ли банки-участники KYC-пакет от ОсОО «АльфаБрокер» и согласован ли транзит со счёта клиента?' },
      { id: `${scheme.id}_q_rev`, q: 'Каков порядок и стоимость обратного вывода RUB в РФ и разбора возвратов по 115-ФЗ?' }
    ];
    return base.concat(extra).slice(0, 7);
  }

  // ---------- 2. Smart Text-to-Scheme Parser (Russian NLP) ----------
  const KNOWN_RF_PARTNERS = [
    { re: /мир\s*привилег|мп\s*банк|мп\b/i, name: 'Банк «Мир Привилегий»', type: 'Банк-партнёр', fee: 0.30, legal: 'ООО «Банк «Мир Привилегий»» (ЦБ РФ)' },
    { re: /ткб|транскапитал/i, name: 'ТКБ (Транскапиталбанк)', type: 'Банк-партнёр', fee: 0.35, legal: 'ПАО «ТКБ БАНК» (ЦБ РФ)' },
    { re: /т-?банк|тинькоф/i, name: 'Т-Банк', type: 'Банк-партнёр', fee: 0.45, legal: 'АО «ТБанк» (ЦБ РФ)' },
    { re: /sendy|сенди|сэнди/i, name: 'ПС Sendy', type: 'Платёжная система', fee: 0.30, legal: 'Платёжная система Sendy (ЦБ РФ)' },
    { re: /paygine|пейджин|пэйджин/i, name: 'Paygine (BaaS / API)', type: 'Техпартнёр', fee: 0.55, legal: 'Paygine · технологический партнёр РФ' },
    { re: /мтс/i, name: 'МТС Банк', type: 'Банк-партнёр', fee: 0.40, legal: 'ПАО «МТС-Банк» (ЦБ РФ)' },
    { re: /озон|ozon/i, name: 'Озон Банк', type: 'Банк-партнёр', fee: 0.35, legal: 'ООО «Озон Банк» (ЦБ РФ)' },
    { re: /райффайзен|raiff/i, name: 'Райффайзенбанк', type: 'Банк-партнёр', fee: 0.25, legal: 'АО «Райффайзенбанк» (ЦБ РФ)' },
    { re: /бкс/i, name: 'БКС Банк', type: 'Банк-партнёр', fee: 0.30, legal: 'АО «БКС Банк» (ЦБ РФ)' },
    { re: /рнко|нко/i, name: 'Партнёрская РНКО (РФ)', type: 'РНКО', fee: 0.25, legal: 'Расчётная НКО (ЦБ РФ)' },
    { re: /золотая\s*корона|корона|юнистрим|сдп/i, name: 'Система денежных переводов (СДП)', type: 'Платёжная система', fee: 0.65, legal: 'Платёжная система СДП (ЦБ РФ)' }
  ];

  const KNOWN_TARGET_BANKS = [
    { re: /esb|есб|евразийск/i, name: 'ESB Кыргызстан', jur: 'Кыргызстан' },
    { re: /айыл|ayil/i, name: 'Айыл Банк (КР)', jur: 'Кыргызстан' },
    { re: /элдик|eldik|рск/i, name: 'Элдик Банк (КР)', jur: 'Кыргызстан' },
    { re: /фкб|финанскредит/i, name: 'ФинансКредитБанк (КР)', jur: 'Кыргызстан' },
    { re: /бакай|bakai/i, name: 'Бакай Банк (КР)', jur: 'Кыргызстан' },
    { re: /мбанк|mbank/i, name: 'MBANK (КР)', jur: 'Кыргызстан' },
    { re: /оптима|optima/i, name: 'Оптима Банк (КР)', jur: 'Кыргызстан' },
    { re: /деми[рл]|demir/i, name: 'DemirBank (КР)', jur: 'Кыргызстан' },
    { re: /абхаз|сухум|сбербанк\s*абх|амра|гагра/i, name: 'Банк-партнёр Абхазии (НБРА)', jur: 'Абхазия' },
    { re: /осети|цхинвал/i, name: 'Банк-партнёр Южной Осетии', jur: 'Южная Осетия' },
    { re: /армени|ереван|америа|ардшин|инеко|idbank/i, name: 'Банк-корреспондент Армении', jur: 'Армения' },
    { re: /беларус|минск|альфа.*бел|бнб|мтбанк/i, name: 'Банк-корреспондент Беларуси', jur: 'Беларусь' },
    { re: /казахстан|фридом|каспи|халык|береке/i, name: 'Банк-корреспондент Казахстана', jur: 'Казахстан' }
  ];

  function parseRouteDescription(rawText) {
    const t = String(rawText || '').trim();
    const low = t.toLowerCase();

    // 1. Detect RF partner
    let rfPartner = null;
    for (const p of KNOWN_RF_PARTNERS) {
      if (p.re.test(t)) { rfPartner = Object.assign({}, p); break; }
    }
    if (!rfPartner) {
      const mBank = t.match(/через\s+(?:банк\s+)?([«"]?[А-ЯЁA-Z][а-яёa-zA-Z0-9\- ]{2,26}[»"]?)/i);
      if (mBank && !/мост|альфаброкер|сбп|карт|межбанк/i.test(mBank[1])) {
        const cleanName = mBank[1].replace(/[«»"]/g, '').trim();
        rfPartner = { name: cleanName, type: 'Банк-партнёр', fee: 0.35, legal: `${cleanName} (ЦБ РФ)` };
      }
    }

    // 2. Detect Target Bank & Jurisdiction
    let targetBank = null;
    for (const b of KNOWN_TARGET_BANKS) {
      if (b.re.test(t)) { targetBank = Object.assign({}, b); break; }
    }
    let targetJur = targetBank ? targetBank.jur : 'Кыргызстан';
    if (!targetBank) {
      if (/абхаз/i.test(low)) targetJur = 'Абхазия';
      else if (/осети/i.test(low)) targetJur = 'Южная Осетия';
      else if (/армени/i.test(low)) targetJur = 'Армения';
      else if (/беларус/i.test(low)) targetJur = 'Беларусь';
      else if (/казахстан/i.test(low)) targetJur = 'Казахстан';
    }

    // 3. Detect Input Rail
    let railIn = 'СБП / Межбанк';
    if (/сбп/i.test(low) && /qr|кьюар/i.test(low)) railIn = 'СБП (динамический QR)';
    else if (/сбп/i.test(low)) railIn = 'СБП (перевод по СБП)';
    else if (/aft|афт/i.test(low)) railIn = 'Карточный AFT';
    else if (/межбанк|спфс|реквизит|vip|крупн/i.test(low)) railIn = 'Межбанк / СПФС по реквизитам';
    else if (/карт|мир|эквайр/i.test(low)) railIn = 'Карты РФ (Мир) / СБП';
    else if (/кошел|эсп/i.test(low)) railIn = 'Электронный кошелёк (ЭСП)';

    // 4. Detect Most Mode & Type
    const mentionsMost = /мост|ооо\s*«?мост|бпа|white\s*label|вайт\s*лейбл|it-?оператор|техпартн[её]р|агент/i.test(low);
    const explicitNoMost = /без\s+мост|только\s+брокер|напрямую\s+без/i.test(low);
    const mostMode = (mentionsMost && !explicitNoMost) ? 'with' : 'without';
    let mostPreset = 'rf_tech';
    if (/it-?оператор/i.test(low)) mostPreset = 'rf_itop';
    else if (/бпа|плат[её]жн\w*\s+агент/i.test(low)) mostPreset = 'rf_bpa';
    else if (/white\s*label|вайт/i.test(low)) mostPreset = 'rf_wl';
    else if (/агрегатор/i.test(low)) mostPreset = 'rf_agg';
    else if (/рнко|нко/i.test(low)) mostPreset = 'rf_rnko';
    else if (/плат[её]жн\w*\s+орг/i.test(low)) mostPreset = 'kg_po';
    else if (/абхаз/i.test(low) && mentionsMost) mostPreset = 'ab_llc';
    else if (/осети/i.test(low) && mentionsMost) mostPreset = 'so_llc';

    // 5. Detect Volume (mln RUB/day), Avg Ticket (k RUB), Target Rate (%)
    let dailyVolMln = 200;
    const mVol = t.match(/(\d+(?:[.,]\d+)?)\s*(?:млн|миллион)/i);
    if (mVol) dailyVolMln = Math.max(5, Math.round(parseFloat(mVol[1].replace(',', '.'))));
    const mBln = t.match(/(\d+(?:[.,]\d+)?)\s*(?:млрд|миллиард)/i);
    if (mBln) dailyVolMln = Math.round(parseFloat(mBln[1].replace(',', '.')) * 1000);

    let avgTicketK = /vip|крупн|5-50|10\s*млн/i.test(low) ? 5000 : 250;
    const mChk = t.match(/чек[а-я]*\s*(?:от\s*)?(\d+(?:[.,]\d+)?)\s*(тыс|к|млн)/i);
    if (mChk) {
      const v = parseFloat(mChk[1].replace(',', '.'));
      avgTicketK = /млн/i.test(mChk[2]) ? Math.round(v * 1000) : Math.round(v);
    }

    let targetFeePct = rfPartner ? rfPartner.fee : 0.30;
    const mFee = t.match(/(\d+[.,]\d+|\d+)\s*(?:%|проц)/i);
    if (mFee) {
      const parsedPct = parseFloat(mFee[1].replace(',', '.'));
      if (parsedPct > 0 && parsedPct <= 10) targetFeePct = parsedPct;
    }

    // 6. Detect Direction & Legal Basis
    const isReverse = /обратн\w*\s+вывод|из\s+кр\s+в\s+рф|возврат\s+в\s+рф/i.test(low);
    const hasTransit = /транзит|есб|esb|собственн\w*\s+сч[её]т|transfer\s*to\s*self/i.test(low) || targetJur === 'Кыргызстан';
    const legalBasis = hasTransit
      ? 'Transfer to Self (личный счёт физлица в банке КР) + транзит в ОсОО «АльфаБрокер»'
      : 'Договор расчётного партнёрства и клиентское поручение (115-ФЗ / 173-ФЗ)';

    const partnerLabel = rfPartner ? rfPartner.name : '';
    const targetLabel = targetBank ? targetBank.name : `Банк-партнёр (${targetJur})`;
    const suggestedTitle = partnerLabel
      ? `${partnerLabel} → ${targetLabel} (${railIn.split(' (')[0]})`
      : `Новый маршрут РФ → ${targetJur} (${railIn.split(' (')[0]})`;

    return {
      rawText: t,
      rfPartnerName: partnerLabel,
      rfPartnerType: rfPartner ? rfPartner.type : 'Банк-партнёр',
      targetBankName: targetBank ? targetBank.name : '',
      targetJur,
      railIn,
      mostMode,
      mostPreset,
      dailyVolMln,
      avgTicketK,
      targetFeePct,
      direction: isReverse ? 'out' : 'in',
      legalBasis,
      suggestedTitle
    };
  }

  // ---------- 3. Build Clarifying Questions based on Parsed Text ----------
  function buildClarifyingQuestions(parsed) {
    return [
      {
        id: 'cq_partner',
        label: '1. Кто ключевой партнёр / банк на стороне РФ?',
        hint: parsed.rfPartnerName ? `Распознано из текста: ${parsed.rfPartnerName}` : 'В описании банк РФ не указан — уточните, через кого принимаем RUB',
        type: 'text_chips',
        value: parsed.rfPartnerName || 'Банк «Мир Привилегий»',
        chips: ['Банк «Мир Привилегий»', 'ТКБ (СБП)', 'Т-Банк', 'ПС Sendy', 'Paygine', 'МТС Банк', 'Партнёрская РНКО']
      },
      {
        id: 'cq_target',
        label: '2. Куда зачисляются деньги (принимающий банк и страна)?',
        hint: parsed.targetBankName ? `Распознано: ${parsed.targetBankName} (${parsed.targetJur})` : `Страна: ${parsed.targetJur} — уточните принимающий банк`,
        type: 'text_chips',
        value: parsed.targetBankName || (parsed.targetJur === 'Кыргызстан' ? 'ESB Кыргызстан' : `Банк-партнёр (${parsed.targetJur})`),
        chips: ['ESB Кыргызстан', 'Айыл Банк (КР)', 'Элдик Банк (КР)', 'Бакай Банк (КР)', '4 банка КР (роутер)', 'Банк Абхазии', 'Банк Армении']
      },
      {
        id: 'cq_rail',
        label: '3. Каким способом клиент отправляет деньги в РФ?',
        hint: `Предварительно: ${parsed.railIn}`,
        type: 'text_chips',
        value: parsed.railIn,
        chips: ['СБП (перевод по СБП)', 'СБП (динамический QR)', 'Межбанк / СПФС по реквизитам', 'Карточный AFT', 'Карты РФ (Мир) / СБП', 'Электронный кошелёк (ЭСП)']
      },
      {
        id: 'cq_most',
        label: '4. Работаем напрямую (Брокер) или с участием ООО «Мост»?',
        hint: parsed.mostMode === 'with' ? 'В описании упомянут слой Мост — выберите точный тип' : 'По умолчанию прямой режим «Брокер» (без Моста)',
        type: 'most_select',
        mostMode: parsed.mostMode,
        mostPreset: parsed.mostPreset
      },
      {
        id: 'cq_legal',
        label: '5. Правовое основание и механика зачисления в Брокер?',
        hint: 'Как деньги доходят до ОсОО «АльфаБрокер» и кто проходит KYC',
        type: 'text_chips',
        value: parsed.legalBasis,
        chips: [
          'Transfer to Self (счёт клиента в КР) + транзит в ОсОО «АльфаБрокер»',
          'Прямое пополнение по договору с банком-партнёром (115-ФЗ)',
          'VIP межбанк по 173-ФЗ (уведомление ФНС + Pre-Compliance)',
          'Агентская схема через ООО «Мост» (161-ФЗ)'
        ]
      },
      {
        id: 'cq_econ',
        label: '6. Целевые параметры: ставка (%), оборот (млн ₽/д), ср. чек (тыс. ₽) и статус',
        hint: 'Уточните ориентиры для калькулятора и статуса схемы',
        type: 'econ_row',
        targetFeePct: parsed.targetFeePct,
        dailyVolMln: parsed.dailyVolMln,
        avgTicketK: parsed.avgTicketK,
        isHypothesis: true
      },
      {
        id: 'cq_extra',
        label: '7. Есть ли особые ограничения, блокеры или вопросы к переговорам?',
        hint: 'Необязательно — они сразу попадут в список индивидуальных вопросов новой схемы',
        type: 'textarea',
        value: ''
      }
    ];
  }

  // ---------- 4. Compile Full Interactive Scheme from Description + Clarifying Answers ----------
  function generateSchemeFromDescription(nextNum, rawText, parsed, ans, mostPresetsList) {
    const code = 'S' + String(nextNum).padStart(2, '0');
    const id = 'custom_' + Date.now();
    const rfName = (ans.partner || parsed.rfPartnerName || 'Банк-партнёр РФ').trim();
    const targetName = (ans.target || parsed.targetBankName || 'ESB Кыргызстан').trim();
    const railIn = (ans.rail || parsed.railIn || 'СБП / Межбанк').trim();
    const legalBasis = (ans.legal || parsed.legalBasis).trim();
    const targetFeePct = Math.max(0.01, parseFloat(ans.feePct) || parsed.targetFeePct || 0.30);
    const dailyVolMln = Math.max(1, parseInt(ans.volMln, 10) || parsed.dailyVolMln || 200);
    const avgTicketK = Math.max(10, parseInt(ans.ticketK, 10) || parsed.avgTicketK || 250);
    const isHypothesis = ans.isHypothesis !== false;
    const mostMode = ans.mostMode || parsed.mostMode || 'without';
    const mostPresetId = ans.mostPreset || parsed.mostPreset || 'rf_tech';
    const mp = (mostPresetsList || []).find(x => x.id === mostPresetId) || { label: 'ООО «Мост» · РФ · Техпартнёр', title: 'ООО «Мост»', type: 'Техпартнёр', jurisdiction: 'РФ' };
    const extraNotes = (ans.extra || '').trim();

    // Infer target jurisdiction from final target bank name
    let targetJur = parsed.targetJur || 'Кыргызстан';
    if (/абхаз/i.test(targetName)) targetJur = 'Абхазия';
    else if (/осети/i.test(targetName)) targetJur = 'Южная Осетия';
    else if (/армени/i.test(targetName)) targetJur = 'Армения';
    else if (/беларус/i.test(targetName)) targetJur = 'Беларусь';
    else if (/казахстан/i.test(targetName)) targetJur = 'Казахстан';
    else if (/esb|есб|айыл|элдик|фкб|бакай|мбанк|оптима|кыргыз|кр\b/i.test(targetName)) targetJur = 'Кыргызстан';

    const title = (ans.title || '').trim() || `${rfName} → ${targetName} (${railIn.split(' (')[0]})`;
    const shortTitle = title.length > 34 ? title.slice(0, 32) + '…' : title;
    const summary = rawText.length > 210 ? rawText.slice(0, 207) + '…' : rawText;

    // Build tailored individual questions specifically for THIS newly described scheme!
    const individualQuestions = [
      { id: `${id}_iq1`, q: `Подтверждает ли «${rfName}» работу по каналу «${railIn}» на объёме ${dailyVolMln} млн ₽/день при целевой ставке ${targetFeePct.toFixed(2).replace('.', ',')}%?` },
      { id: `${id}_iq2`, q: `Имеет ли «${rfName}» прямой рублёвый корсчёт с «${targetName}» (${targetJur}) без промежуточной конвертации (RUB → RUB)?` },
      { id: `${id}_iq3`, q: `Согласован ли с «${targetName}» транзит средств со счёта клиента в ОсОО «АльфаБрокер» и приём KYC-пакета от Брокера?` },
      { id: `${id}_iq4`, q: `Какие лимиты по 115-ФЗ на 1 клиента (при среднем чеке ${avgTicketK} тыс. ₽) и какой SLA разбора холдов/возвратов устанавливает «${rfName}»?` },
      { id: `${id}_iq5`, q: mostMode === 'with'
        ? `Одобряет ли «${rfName}» участие «${mp.label}» в данном маршруте и какие договоры (IT / агентский / White Label) требуются?`
        : `Достаточно ли прямого контура «Брокер» (без ООО «Мост») для юридического и технического подключения к «${rfName}»?` },
      { id: `${id}_iq6`, q: `Поддерживается ли обратный вывод RUB из «${targetName}» через «${rfName}» на счёт клиента в РФ и по какому тарифу?` }
    ];
    if (extraNotes) {
      individualQuestions.unshift({ id: `${id}_iq0`, q: `Уточнение по исходному запросу: ${extraNotes}` });
    }

    const customFeeItems = [
      { id: 'cf_rf', name: `${rfName} (${railIn.split(' (')[0]})`, role: 'cost', type: 'pct', value: targetFeePct, status: isHypothesis ? 'Гипотеза' : 'Предложение', enabled: true },
      { id: 'cf_kyc', name: 'KYC и сверка документов', role: 'cost', type: 'fix_op', value: avgTicketK >= 3000 ? 300 : 50, status: 'Внутр.', enabled: true },
      { id: 'cf_our', name: 'Наша маржа (сверх себестоимости)', role: 'margin', type: 'pct', value: 0.20, status: 'Внутр.', enabled: true }
    ];

    const schemeObj = {
      id,
      code,
      group: 'custom',
      isCustom: true,
      title,
      shortTitle,
      summary,
      goal: `Проработка и запуск маршрута «${title}» с расчётной ставкой ${targetFeePct.toFixed(2).replace('.', ',')}% на объёме ${dailyVolMln} млн ₽/день.`,
      readiness: 'Черновик',
      actualStatus: isHypothesis ? 'Гипотеза' : 'Изучаем',
      statusNote: `Создано из текстового описания с уточняющими вопросами (${new Date().toLocaleDateString('ru-RU')}).${extraNotes ? ' Заметка: ' + extraNotes : ''}`,
      decision: 'Обсудить',
      jurisdictions: ['РФ', targetJur],
      roleMostWithout: 'Прямой режим «Брокер»: клиент проходит KYC у ОсОО «АльфаБрокер», Брокер передаёт данные банкам, деньги идут через личный счёт клиента транзитом в Брокер.',
      roleMostWith: `${mp.label} обеспечивает технологический/клиентский интерфейс и маршрутизацию ордеров без лишней нагрузки на Брокера.`,
      leftZone: `ЮРИСДИКЦИЯ РФ · ПРИЁМ RUB (${railIn.toUpperCase()})`,
      rightZone: `ЮРИСДИКЦИЯ: ${targetJur.toUpperCase()} · СЧЁТ КЛИЕНТА И БРОКЕР`,
      crossLabel: `РФ → ${targetJur === 'Кыргызстан' ? 'КР' : targetJur}`,
      crossLabelOut: `${targetJur === 'Кыргызстан' ? 'КР' : targetJur} → РФ`,
      unconfirmedLinks: isHypothesis,
      variants: [
        {
          id: 'main_var',
          label: `${rfName} · ${railIn.split(' (')[0]}`,
          partnerBadge: `ПАРТНЁР РФ · ${rfName.toUpperCase()}`,
          partnerName: rfName,
          partnerLegal: `${rfName} (РФ)`,
          partnerBullets: [
            `• Канал ввода: ${railIn}`,
            `• Перевод RUB → ${targetName} (${targetJur})`,
            `• Цель по ставке: ${targetFeePct.toFixed(2).replace('.', ',')}% при ${dailyVolMln} млн ₽/д`,
            extraNotes ? `• Нюанс: ${extraNotes}` : '• KYC-пакет от ОсОО «АльфаБрокер»'
          ],
          railInTitle: `Приём RUB (${railIn.split(' (')[0]})`,
          railInSub: railIn,
          railCrossTitle: `Перевод RUB → ${targetJur === 'Кыргызстан' ? 'КР' : targetJur}`,
          railCrossSub: `Корсчёт / расчётный канал с ${targetName}`,
          targetBankLine: `• Прямое зачисление на счёт клиента в ${targetName}`,
          partnerMeta: {
            jurisdiction: 'РФ (ЦБ РФ)',
            role: `Приём RUB по каналу «${railIn}» и перевод на личный счёт клиента в «${targetName}»`,
            legalStatus: parsed.rfPartnerType || 'Банк-партнёр / ПС (РФ)',
            moneyIn: `RUB от физлиц РФ (${railIn})`,
            moneyOut: `Прямой RUB в «${targetName}»`,
            legalBasis,
            fee: `${targetFeePct.toFixed(2).replace('.', ',')}% (параметр из описания)`,
            openQuestions: extraNotes || 'Подтверждение тарифа, лимитов 115-ФЗ и прямого корсчёта',
            agreements: isHypothesis ? 'Гипотеза (требует подтверждения партнёра)' : 'В проработке'
          }
        }
      ],
      targetBank: {
        name: targetName,
        legal: `Принимающий банк (${targetJur})`,
        bullets: [
          `• Приём RUB от «${rfName}» напрямую на счёт клиента`,
          '• Транзит RUB в ОсОО «АльфаБрокер» без конвертации'
        ],
        meta: {
          jurisdiction: targetJur,
          role: `Зачисление RUB на личный счёт клиента и транзит в ОсОО «АльфаБрокер»`,
          legalStatus: `Коммерческий банк (${targetJur})`,
          moneyIn: `RUB от «${rfName}»`,
          moneyOut: 'Транзит в ОсОО «АльфаБрокер»',
          legalBasis,
          fee: 'В рамках банковского тарифа',
          openQuestions: 'Подтверждение транзитной модели и приёма KYC от Брокера',
          agreements: 'Требует фиксации'
        }
      },
      destAccount: {
        name: `Личный рублёвый счёт клиента (${targetJur})`,
        sub: 'Transfer to Self',
        bullets: ['• Владелец счёта = отправитель РФ', '• Транзит в ОсОО «АльфаБрокер»'],
        meta: { jurisdiction: targetJur, role: 'Личный счёт клиента', legalStatus: 'Счёт физлица', moneyIn: 'RUB', moneyOut: 'ОсОО «АльфаБрокер»', legalBasis, fee: '0%', openQuestions: 'Нет', agreements: 'По договору счёта' }
      },
      econ: { dailyVolMln, avgTicketK, workDays: 22, rfBankFeePct: targetFeePct, partnerFeePct: 0, foreignBankFeePct: 0, kycCostRub: 50, infraKMonth: 150, liquidityPct: 0, ourClientFeePct: Number((targetFeePct + 0.20).toFixed(2)) },
      customFeeItems,
      customTimeline: { summary: '4–8 нед.', contractW: 2, techW: 3, pilotW: 2, targetDate: '', blocker: `Подтверждение тарифа ${targetFeePct.toFixed(2).replace('.', ',')}% и регламента с «${rfName}»` },
      legal: [
        legalBasis,
        'Клиент проходит KYC у ОсОО «АльфаБрокер», после чего Брокер передаёт верифицированный пакет банкам РФ и КР.',
        mostMode === 'with' ? `Участие Моста: ${mp.label}.` : 'Прямой режим «Брокер» без лишнего юридического посредника.'
      ],
      tech: [
        `Канал ввода: ${railIn}. Передача ордеров и статусов по API/Webhook.`,
        `Сверка реестров между «${rfName}», «${targetName}» и ОсОО «АльфаБрокер».`
      ],
      pros: [
        `Собрано точно под задачу: ${rfName} → ${targetName} (${railIn}).`,
        targetFeePct <= 0.35 ? `Укладывается в целевую экономику (${targetFeePct.toFixed(2).replace('.', ',')}%).` : 'Позволяет диверсифицировать расчётные каналы.'
      ],
      cons: [
        isHypothesis ? 'Схема в статусе гипотезы — условия и лимиты требуют подтверждения партнёрами.' : 'Требует технической и договорной проработки.',
        extraNotes ? `Учтённый риск: ${extraNotes}` : 'Необходимо проверить лимиты 115-ФЗ на стороне РФ.'
      ],
      questions: individualQuestions.map(x => x.q),
      individualQuestions,
      unresolved: [`Провести первичную сверку по ${individualQuestions.length} индивидуальным вопросам с «${rfName}» и «${targetName}».`],
      owner: 'Руководитель платежей',
      deadline: '2027-03-31',
      nextStep: `Отправить вопросы из вкладки «Вопросы» в «${rfName}» и проверить корсчёт с «${targetName}».`,
      sources: ['Текстовое описание маршрута (мастер создания)'],
      ai: {
        prospect: targetFeePct <= 0.35 ? 'Высокая при подтверждении прямого корсчёта и ставки.' : 'Средняя — имеет смысл как резервный или нишевый канал.',
        advantage: `Прямая связка «${rfName} → ${targetName}» через «${railIn}» без лишних звеньев.`,
        weakness: 'Неподтверждённые лимиты 115-ФЗ и фактический тариф на объёме.',
        checkFirst: `Запросить подтверждение прямого RUB-корсчёта между «${rfName}» и «${targetName}» и ставку на ${dailyVolMln} млн ₽/д.`,
        removeMiddlemen: mostMode === 'without' ? 'Да — схема работает в прямом режиме «Брокер».' : `Проверьте, даёт ли «${mp.label}» реальную ценность сверх прямой схемы.`,
        needMost: mostMode === 'with' ? `Выбрано: ${mp.label}.` : 'На старте не требуется (режим «Брокер»).',
        mostJurisdiction: mp.jurisdiction || 'РФ',
        mainPartner: `${rfName} + ${targetName}`,
        blockers: extraNotes || 'Комплаенс 115-ФЗ, лимиты СБП/межбанка, корсчётные ограничения.',
        alternatives: 'Эталонные каналы S01 (МП × Sendy) и S02 (ТКБ × ESB).',
        verdict: `Рабочая гипотеза ${code}: проверить по ${individualQuestions.length} индивидуальным вопросам, после чего переводить в пилот.`
      },
      _initPref: { mostMode, mostPreset: mostPresetId, direction: parsed.direction || 'in' }
    };

    return schemeObj;
  }

  window.QUESTIONS_AND_NLP = {
    SCHEME_INDIVIDUAL_QUESTIONS,
    getIndividualQuestionsForScheme,
    parseRouteDescription,
    buildClarifyingQuestions,
    generateSchemeFromDescription
  };
})();
