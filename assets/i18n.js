(() => {
  const translations = {
    "Экспертная организация": "Expert organization",
    "ЭКСПЕРТНАЯ ОРГАНИЗАЦИЯ": "EXPERT ORGANIZATION",
    "Услуги": "Services",
    "Подход": "Approach",
    "География": "Geography",
    "Компания": "Company",
    "Обсудить задачу": "Discuss your project",
    "Экспертный центр для атомной отрасли": "Expert center for the nuclear industry",
    "АТОМНАЯ": "NUCLEAR",
    "ЭКСПЕРТИЗА": "EXPERTISE",
    "От технического решения до комплекта, готового к лицензированию и профессиональной проверке.": "From technical solutions to documentation packages ready for licensing and professional review.",
    "Смотреть услуги": "Explore services",
    "Обсудить проект": "Discuss your project",
    "Экспертиза": "Expert review",
    "Лицензирование": "Licensing",
    "Безопасность": "Safety",
    "Качество": "Quality",
    "Сопровождение": "Support",
    "Пять компетенций. Один центр ответственности.": "Five competencies. One center of responsibility.",
    "Ключевые задачи": "Key challenges",
    "атомной отрасли": "of the nuclear industry",
    "ОИАЭ и обоснование безопасности": "Nuclear-use expertise and safety justification",
    "Получение, продление и изменение лицензий": "Obtaining, renewing and amending licenses",
    "Промбезопасность": "Industrial safety",
    "ОПО, аудит и экспертиза": "Hazardous facilities, audits and expert review",
    "Радиационные источники": "Radiation sources",
    "Эксплуатация и продление срока службы": "Operation and lifetime extension",
    "ПОК / СМК / ООБ": "QA / QMS / Safety reports",
    "Документы и системы качества": "Documentation and quality systems",
    "Открыть": "Explore",
    "Рабочая логика АЭКС": "The AEKS working model",
    "Решения должны": "Solutions must",
    "быть связаны": "work together",
    "Мы": "We",
    "превращаем": "turn",
    "сложные": "complex",
    "требования": "requirements",
    "атомной": "of the nuclear",
    "отрасли": "industry",
    "в": "into",
    "ясную": "a clear",
    "систему": "system of",
    "решений,": "solutions,",
    "документов": "documents",
    "и": "and",
    "доказательств": "evidence of",
    "безопасности.": "safety.",
    "Разобрать": "Assess",
    "Определяем объект, деятельность и реальное состояние исходных материалов.": "We define the facility, scope of activity and the actual condition of the source materials.",
    "Спроектировать": "Plan",
    "Собираем маршрут работ, контрольные точки и зоны ответственности.": "We build the work route, control points and areas of responsibility.",
    "Подготовить": "Prepare",
    "Проверяем взаимосвязи, устраняем разрывы и формируем комплект.": "We verify dependencies, close gaps and prepare the complete package.",
    "Сопроводить": "Support",
    "Отрабатываем замечания в пределах согласованного объёма работ.": "We address comments within the agreed scope of work.",
    "Экспертиза решений и обосновывающих документов": "Expert review of solutions and substantiating documents",
    "Сопоставляем проектные решения, требования безопасности и фактическую готовность организации.": "We align design solutions, safety requirements and the organization's actual readiness.",
    "Обсудить направление": "Discuss this service",
    "Проектные организации": "Design organizations",
    "Производители оборудования": "Equipment manufacturers",
    "Эксплуатирующие организации": "Operating organizations",
    "Строительные и сервисные компании": "Construction and service companies",
    "Документация как единая доказательная система": "Documentation as an integrated body of evidence",
    "Собираем комплект так, чтобы каждый документ подтверждал общую логику безопасности и лицензирования.": "We assemble the package so every document supports the overall safety and licensing rationale.",
    "Получение атомной лицензии": "Obtaining a nuclear license",
    "Продление и переоформление": "Renewal and reissuance",
    "Отчёты по обоснованию безопасности": "Safety analysis reports",
    "Программы обеспечения качества": "Quality assurance programs",
    "Системная работа с требованиями к опасным объектам": "Systematic work with hazardous-facility requirements",
    "Проводим объект от исходных данных и аудита до комплекта, готового к профессиональной проверке.": "We guide the facility from source data and audit to a package ready for professional review.",
    "Регистрация и перерегистрация ОПО": "Registration and re-registration of hazardous facilities",
    "Лицензия на эксплуатацию ОПО": "Hazardous-facility operating license",
    "Экспертиза и аудит": "Expert review and audit",
    "Планы локализации аварий": "Emergency localization plans",
    "Масштаб отрасли": "Industry scale",
    "сооружаемых АЭС": "nuclear power plant projects",
    "Избранные площадки строительства энергоблоков российского дизайна — от Европы до Центральной и Южной Азии.": "Selected sites for Russian-designed power-unit construction, from Europe to Central and South Asia.",
    "Курская АЭС-2": "Kursk NPP-2",
    "Пакш-2": "Paks II",
    "Турция": "Türkiye",
    "Эль-Дабаа": "El Dabaa",
    "Египет": "Egypt",
    "Куданкулам": "Kudankulam",
    "Индия": "India",
    "Руппур": "Rooppur",
    "Бангладеш": "Bangladesh",
    "Тяньвань": "Tianwan",
    "Сюйдапу": "Xudapu",
    "Китай": "China",
    "Первая АЭС": "First NPP",
    "Казахстан": "Kazakhstan",
    "АСММ · Джизак": "SMR · Jizzakh",
    "Узбекистан": "Uzbekistan",
    "выбранных площадок": "selected sites",
    "Карта показывает отраслевой контекст и не является перечнем проектов АЭКС.": "The map provides industry context and is not a list of AEKS projects.",
    "Филипп Сперанский · генеральный директор": "Filipp Speransky · General Director",
    "Личная ответственность": "Personal responsibility",
    "За заключением стоит": "Every conclusion has",
    "конкретный эксперт": "a named expert behind it",
    "Решение должно быть технически обоснованным, понятным заказчику и готовым к профессиональной проверке. Это принцип, на котором строится каждая работа АЭКС.": "Every solution must be technically justified, clear to the client and ready for professional review. This principle guides every AEKS engagement.",
    "Филипп Сперанский": "Filipp Speransky",
    "Генеральный директор ООО «Атомэкспертсервис»": "General Director, Atomexpertservice LLC",
    "С кем мы работаем": "Who we work with",
    "Поддержка на всём": "Support throughout the",
    "жизненном цикле": "entire lifecycle",
    "Обоснование безопасности и согласованность проектных решений.": "Safety justification and alignment of design solutions.",
    "Требования, качество и доказательная документация.": "Requirements, quality and supporting documentation.",
    "Лицензионная готовность и сопровождение изменений.": "Licensing readiness and change support.",
    "Промышленная безопасность и готовность к проверкам.": "Industrial safety and inspection readiness.",
    "Начнём с исходных данных": "Let's start with the source data",
    "Разберём задачу.": "We will assess the task.",
    "Соберём маршрут работ.": "We will build the work route.",
    "Экспертиза, которая связывает требования, решения и доказательства безопасности.": "Expertise that connects requirements, solutions and evidence of safety.",
    "ООО «Атомэкспертсервис»": "Atomexpertservice LLC",
    "Россия": "Russia",
    "Венгрия": "Hungary",
    "Аккую": "Akkuyu"
  };

  const attributeTranslations = {
    "Атомэкспертсервис, на главную": "Atomexpertservice, home",
    "Анимация мирного атома": "Peaceful nuclear energy animation",
    "Основная навигация": "Primary navigation",
    "Мобильная навигация": "Mobile navigation",
    "Направления работы": "Areas of work",
    "Основные направления услуг": "Main service areas",
    "Карта расположения избранных проектов сооружения АЭС": "Map of selected nuclear power plant construction projects",
    "Филипп Сперанский, генеральный директор": "Filipp Speransky, General Director",
    "Анимация инженерного маршрута": "Engineering route animation"
  };

  const preserveWhitespace = (value, replacement) => {
    const prefix = value.match(/^\s*/)?.[0] ?? "";
    const suffix = value.match(/\s*$/)?.[0] ?? "";
    return `${prefix}${replacement}${suffix}`;
  };

  const translate = (language) => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Atomexpertservice — Nuclear Industry Expertise" : "Атомэкспертсервис — атомная экспертиза";
    document.querySelectorAll("[data-i18n-text]").forEach((element) => {
      element.textContent = language === "en" ? element.dataset.i18nEnglish : element.dataset.i18nOriginal;
    });
    document.querySelectorAll("[data-i18n-attribute]").forEach((element) => {
      const attribute = element.dataset.i18nAttribute;
      element.setAttribute(attribute, language === "en" ? element.dataset.i18nEnglish : element.dataset.i18nOriginal);
    });
    document.querySelectorAll(".lang-switch__button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
      link.href = language === "en"
        ? "mailto:?subject=Inquiry%20to%20Atomexpertservice"
        : link.dataset.ruMailto;
    });
    localStorage.setItem("aeks-language", language);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    history.replaceState({}, "", url);
  };

  const prepareTranslationNodes = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const original = node.nodeValue.trim();
      const english = translations[original];
      if (!english) return;
      const wrapper = document.createElement("span");
      wrapper.dataset.i18nText = "true";
      wrapper.dataset.i18nOriginal = original;
      wrapper.dataset.i18nEnglish = english;
      wrapper.textContent = node.nodeValue;
      node.parentNode.replaceChild(wrapper, node);
    });
    document.querySelectorAll("[aria-label], [alt]").forEach((element) => {
      ["aria-label", "alt"].forEach((attribute) => {
        const original = element.getAttribute(attribute);
        const english = attributeTranslations[original];
        if (!english) return;
        element.dataset.i18nAttribute = attribute;
        element.dataset.i18nOriginal = original;
        element.dataset.i18nEnglish = english;
      });
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((link) => { link.dataset.ruMailto = link.getAttribute("href"); });
  };

  const addLanguageSwitch = () => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const control = document.createElement("div");
    control.className = "lang-switch";
    control.setAttribute("role", "group");
    control.setAttribute("aria-label", "Language selection");
    control.innerHTML = `
      <button class="lang-switch__button" type="button" data-language="ru" aria-label="Русская версия"><svg class="lang-switch__flag" viewBox="0 0 24 16" aria-hidden="true"><path fill="#fff" d="M0 0h24v5.34H0z"/><path fill="#0755a8" d="M0 5.33h24v5.34H0z"/><path fill="#e13939" d="M0 10.66h24V16H0z"/></svg><b>RU</b></button>
      <button class="lang-switch__button" type="button" data-language="en" aria-label="English version"><svg class="lang-switch__flag" viewBox="0 0 24 16" aria-hidden="true"><path fill="#123d78" d="M0 0h24v16H0z"/><path stroke="#fff" stroke-width="3" d="m0 0 24 16M24 0 0 16"/><path stroke="#d72235" stroke-width="1.4" d="m0 0 24 16M24 0 0 16"/><path stroke="#fff" stroke-width="5" d="M12 0v16M0 8h24"/><path stroke="#d72235" stroke-width="2.6" d="M12 0v16M0 8h24"/></svg><b>EN</b></button>`;
    control.addEventListener("click", (event) => {
      const button = event.target.closest("[data-language]");
      if (button) translate(button.dataset.language);
    });
    header.insertBefore(control, header.querySelector(".nav-action") ?? null);
  };

  const style = document.createElement("style");
  style.textContent = `.site-header{grid-template-columns:1fr auto auto auto}.lang-switch{border:1px solid var(--line-strong);background:#011015b8;border-radius:999px;align-items:center;gap:2px;padding:3px;display:flex}.lang-switch__button{color:#89a4a6;cursor:pointer;border:0;background:transparent;border-radius:999px;align-items:center;gap:5px;padding:7px 8px;font:700 9px/1 var(--font-mono),monospace;letter-spacing:.08em;transition:color .3s var(--ease),background .3s var(--ease),box-shadow .3s var(--ease);display:flex}.lang-switch__flag{filter:saturate(.85);border-radius:2px;width:15px;height:10px;box-shadow:0 0 0 1px #fff3}.lang-switch__button[aria-pressed=true]{color:#011318;background:var(--cyan-soft);box-shadow:0 0 16px #20c7c94d}.lang-switch__button:focus-visible{outline:2px solid #fff;outline-offset:2px}@media (width<=800px){.site-header{grid-template-columns:1fr auto auto}.lang-switch{order:2}.lang-switch__button{padding:7px}.lang-switch__button b{display:none}.mobile-menu{order:3}}`;
  document.head.append(style);

  prepareTranslationNodes();
  addLanguageSwitch();
  const requested = new URLSearchParams(window.location.search).get("lang");
  const language = requested === "en" || requested === "ru" ? requested : (localStorage.getItem("aeks-language") ?? "ru");
  translate(language);
})();
