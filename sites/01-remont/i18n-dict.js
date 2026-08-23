/* Словник перекладів. Читається ../../assets/js/i18n.js */
window.I18N = {

/* ============================ УКРАЇНСЬКА ============================ */
ua: {
  a11y: { skip: "Перейти до вмісту" },
  brand: { sub: "ремонт під ключ" },

  nav: {
    works: "Роботи", packages: "Пакети", calc: "Калькулятор",
    stages: "Етапи", warranty: "Гарантія", reviews: "Відгуки",
    cta: "Залишити заявку"
  },

  hero: {
    eyebrow: "Київ та область · з 2013 року",
    title: "Ремонт, який<br>не соромно<br><em class=\"accent\">показати</em>",
    lead: "Робимо ремонт квартир і будинків під ключ. Фіксований кошторис у договорі, щотижневі фотозвіти та 5 років гарантії на всі роботи.",
    cta1: "Розрахувати кошторис",
    cta2: "Дивитися роботи",
    capArea: "Двокімнатна, 58 м²", capPkg: "пакет «Комфорт»", capTerm: "здано за 11 тижнів"
  },

  stats: {
    objects: "завершених обʼєктів",
    years: "років на ринку",
    warranty: "років гарантії за договором",
    overrun: "перевищень кошторису"
  },

  works: {
    eyebrow: "Портфоліо",
    title: "До і після",
    lead: "Потягніть повзунок, щоб побачити, з чого ми починали. Усі обʼєкти здані в строк, зазначений у договорі.",
    tab1: "Двокімнатна, 58 м²", tab2: "Студія, 42 м²",
    tab3: "Спальня, 24 м²",     tab4: "Санвузол, 9 м²",
    before: "До", after: "Після",
    m1: "Площа", m2: "Пакет", m3: "Строк", m4: "Рік"
  },

  pkg: {
    eyebrow: "Пакети",
    title: "Три рівні ремонту",
    lead: "Кожен пакет — це закритий перелік робіт і матеріалів. Що входить, зафіксовано в договорі; ціна не змінюється в процесі.",
    perm: "₴ / м²",
    choose: "Розрахувати",
    b: {
      badge: "Базовий",
      desc: "Чистове оздоблення під здачу або оренду. Рівні стіни, надійні комунікації, без надмірностей.",
      l1: "Демонтаж і вивіз сміття",
      l2: "Штукатурка, стяжка, шпаклівка",
      l3: "Електрика та сантехніка — заміна",
      l4: "Фарбування, шпалери, ламінат",
      l5: "Прибирання після ремонту"
    },
    c: {
      badge: "Комфорт · популярний",
      desc: "Оптимальний баланс ціни та якості. Те, що замовляють у 6 випадках із 10.",
      l1: "Усе з базового пакета",
      l2: "Дизайн-проєкт із 3D-візуалізацією",
      l3: "Приховані двері, ніші, підсвітка",
      l4: "Тепла підлога в санвузлах і кухні",
      l5: "Персональний менеджер обʼєкта"
    },
    p: {
      badge: "Преміум",
      desc: "Авторський нагляд, складні рішення, матеріали європейських фабрик.",
      l1: "Усе з пакета «Комфорт»",
      l2: "Авторський нагляд дизайнера",
      l3: "Меблі та світло під замовлення",
      l4: "Розумний дім, клімат, вентиляція",
      l5: "Повна комплектація під ключ"
    }
  },

  calc: {
    eyebrow: "Калькулятор",
    title: "Кошторис за хвилину",
    lead: "Попередній розрахунок за нашими діючими розцінками. Після заміру ціна фіксується в договорі й далі не змінюється.",
    area: "Площа приміщення",
    type: "Тип обʼєкта",
    t1: "Квартира", t2: "Новобудова", t3: "Приватний будинок",
    pkg: "Пакет",
    p1: "Базовий", p2: "Комфорт", p3: "Преміум",
    opts: "Додаткові роботи",
    o1: "Повний демонтаж старого ремонту",
    o2: "Заміна всіх інженерних мереж",
    o3: "Дизайн-проєкт із 3D",
    o4: "Меблювання та комплектація",
    r: {
      title: "Орієнтовна вартість",
      perm: "Ціна за м²",
      work: "Роботи",
      mat: "Матеріали",
      term: "Строк виконання",
      send: "Надіслати розрахунок у месенджер",
      note: "Розрахунок попередній і не є публічною офертою. Точна сума визначається після безкоштовного заміру."
    }
  },

  stg: {
    eyebrow: "Процес",
    title: "Чотири етапи, жодних сюрпризів",
    lead: "Ви бачите фотозвіт щоп’ятниці та знаєте, на якому етапі обʼєкт. Строки нижче — для квартири 60 м² у пакеті «Комфорт».",
    total: "11 тижнів від договору до ключів",
    s1: { t: "Замір і демонтаж", d: "Безкоштовний виїзд, обмір, кошторис і договір. Далі — демонтаж і вивіз сміття.", w: "2 тижні",   range: "Тижні 1–2" },
    s2: { t: "Чорнові роботи",  d: "Перегородки, електрика, сантехніка, стяжка та штукатурка. Найдовший, але й найважливіший етап.", w: "4 тижні", range: "Тижні 3–6" },
    s3: { t: "Оздоблення",      d: "Плитка, фарбування, підлога, двері, світло. Тут обʼєкт уперше стає схожим на візуалізацію.", w: "4 тижні",     range: "Тижні 7–10" },
    s4: { t: "Здача обʼєкта",   d: "Прибирання, спільна перевірка за чек-листом, акт і гарантійний талон на 5 років.", w: "1 тиждень",           range: "Тиждень 11" }
  },

  wr: {
    eyebrow: "Гарантія",
    title: "Відповідаємо за результат",
    lead: "Гарантія — не слово менеджера, а пункт договору. Якщо щось піде не так, ми повертаємось і виправляємо коштом компанії.",
    g1: { t: "років на всі роботи", d: "Гарантійний талон видаємо разом з актом здачі. Виїзд майстра — протягом 48 годин." },
    g2: { t: "доплат понад кошторис", d: "Сума в договорі фіксована. Зміни можливі лише за вашою письмовою заявою." },
    g3: { t: "за кожен день прострочення", d: "Порушили строк — зменшуємо вашу підсумкову суму. Це прописано в договорі." }
  },

  rv: {
    eyebrow: "Відгуки",
    title: "Що кажуть власники",
    r1: { t: "«Найбільше здивувало, що кошторис не виріс. Сума, яку назвали на замірі, така й залишилась у кінці.»", n: "Ірина К.", m: "Двокімнатна, 58 м² · пакет «Комфорт»" },
    r2: { t: "«Я живу в іншій країні, весь ремонт бачила лише на фото. Щоп’ятниці — звіт, жодного разу не довелося нагадувати.»", n: "Олена М.", m: "Студія, 42 м² · пакет «Базовий»" },
    r3: { t: "«Здали на тиждень пізніше — і самі, без нагадувань, зняли за це суму з рахунку. Таке бачу вперше.»", n: "Дмитро С.", m: "Будинок, 140 м² · пакет «Преміум»" }
  },

  ct: {
    eyebrow: "Заявка",
    title: "Напишіть у зручний месенджер",
    lead: "Відповідаємо протягом 15 хвилин у робочий час. Якщо ви вже зробили розрахунок, він додасться до повідомлення автоматично.",
    hours: "Пн–Сб, 9:00–19:00 · Київ та область",
    fastest: "найшвидша відповідь",
    viber: "зручно для дзвінка",
    wa: "для закордонних клієнтів",
    fb: "Facebook",
    preview: "До повідомлення буде додано ваш розрахунок із калькулятора."
  },

  ft: {
    about: "Ремонт квартир, будинків і комерційних приміщень у Києві та області з 2013 року.",
    h1: "Розділи", h2: "Контакти",
    addr: "Київ, вул. Прикладна, 1",
    demo: "Демонстраційний проєкт для портфоліо. Компанія «Osnova», ціни, відгуки та контакти вигадані. Фотографії — Unsplash (вільна ліцензія).",
    rights: "© 2026 Osnova. Демо-проєкт.",
    by: "Дизайн і розробка — фріланс-портфоліо"
  },

  /* службові рядки для app.js */
  u: {
    m2: "м²",
    week1: "тиждень", week2: "тижні", week5: "тижнів",
    from: "від", to: "до",
    designUnit: "₴/м²",
    caseArea: ["58 м²", "42 м²", "24 м²", "9 м²"],
    casePkg:  ["Комфорт", "Базовий", "Комфорт", "Преміум"],
    caseTerm: ["11 тижнів", "7 тижнів", "5 тижнів", "6 тижнів"],
    caseYear: ["2025", "2024", "2025", "2026"],
    msgHead: "Доброго дня! Хочу замовити ремонт.",
    msgArea: "Площа", msgType: "Тип обʼєкта", msgPkg: "Пакет",
    msgOpts: "Додатково", msgTotal: "Орієнтовна вартість", msgTerm: "Строк",
    typeFlat: "Квартира", typeNew: "Новобудова", typeHouse: "Приватний будинок",
    optDemolition: "демонтаж", optEngineering: "інженерні мережі",
    optDesign: "дизайн-проєкт", optFurnishing: "меблювання",
    previewOn: "У повідомлення підставиться ваш розрахунок:"
  }
},

/* ============================== ENGLISH ============================== */
en: {
  a11y: { skip: "Skip to content" },
  brand: { sub: "turnkey renovation" },

  nav: {
    works: "Work", packages: "Packages", calc: "Calculator",
    stages: "Process", warranty: "Warranty", reviews: "Reviews",
    cta: "Request a quote"
  },

  hero: {
    eyebrow: "Kyiv & region · since 2013",
    title: "Renovation<br>worth<br><em class=\"accent\">showing off</em>",
    lead: "Turnkey renovation of apartments and houses. A fixed price written into the contract, weekly photo reports, and a 5-year warranty on all work.",
    cta1: "Calculate the cost",
    cta2: "See our work",
    capArea: "2-room flat, 58 m²", capPkg: "Comfort package", capTerm: "handed over in 11 weeks"
  },

  stats: {
    objects: "projects completed",
    years: "years in business",
    warranty: "years of contractual warranty",
    overrun: "budget overruns"
  },

  works: {
    eyebrow: "Portfolio",
    title: "Before and after",
    lead: "Drag the handle to see where we started. Every project was handed over on the date set in the contract.",
    tab1: "2-room flat, 58 m²", tab2: "Studio, 42 m²",
    tab3: "Bedroom, 24 m²",     tab4: "Bathroom, 9 m²",
    before: "Before", after: "After",
    m1: "Area", m2: "Package", m3: "Duration", m4: "Year"
  },

  pkg: {
    eyebrow: "Packages",
    title: "Three levels of finish",
    lead: "Each package is a closed list of work and materials. What is included goes into the contract, and the price does not move afterwards.",
    perm: "$ / m²",
    choose: "Calculate",
    b: {
      badge: "Essential",
      desc: "A clean, solid finish for moving in or renting out. Straight walls, reliable services, nothing excessive.",
      l1: "Strip-out and waste removal",
      l2: "Plaster, screed and filling",
      l3: "New wiring and plumbing",
      l4: "Paint, wallpaper, laminate flooring",
      l5: "Post-renovation cleaning"
    },
    c: {
      badge: "Comfort · most chosen",
      desc: "The best balance of cost and quality — chosen by 6 clients out of 10.",
      l1: "Everything in Essential",
      l2: "Interior design with 3D visuals",
      l3: "Hidden doors, niches, cove lighting",
      l4: "Underfloor heating in bathrooms and kitchen",
      l5: "A dedicated project manager"
    },
    p: {
      badge: "Premium",
      desc: "Designer supervision, complex detailing, materials from European manufacturers.",
      l1: "Everything in Comfort",
      l2: "On-site designer supervision",
      l3: "Bespoke furniture and lighting",
      l4: "Smart home, climate and ventilation",
      l5: "Fully furnished handover"
    }
  },

  calc: {
    eyebrow: "Calculator",
    title: "Your estimate in a minute",
    lead: "A preliminary figure based on our current rates. After a free site visit the price is fixed in the contract and does not change.",
    area: "Floor area",
    type: "Property type",
    t1: "Apartment", t2: "New build", t3: "Private house",
    pkg: "Package",
    p1: "Essential", p2: "Comfort", p3: "Premium",
    opts: "Additional work",
    o1: "Full strip-out of the old interior",
    o2: "Replacement of all building services",
    o3: "Interior design with 3D visuals",
    o4: "Furnishing and fit-out",
    r: {
      title: "Estimated cost",
      perm: "Price per m²",
      work: "Labour",
      mat: "Materials",
      term: "Duration",
      send: "Send this estimate by messenger",
      note: "This estimate is preliminary and is not a binding offer. The exact figure is set after a free site visit."
    }
  },

  stg: {
    eyebrow: "Process",
    title: "Four stages, no surprises",
    lead: "You get a photo report every Friday and always know which stage your project is at. The durations below are for a 60 m² apartment on the Comfort package.",
    total: "11 weeks from contract to keys",
    s1: { t: "Survey and strip-out", d: "A free visit, measurements, estimate and contract. Then demolition and waste removal.", w: "2 weeks", range: "Weeks 1–2" },
    s2: { t: "First fix",           d: "Partitions, wiring, plumbing, screed and plaster. The longest stage, and the one that matters most.", w: "4 weeks", range: "Weeks 3–6" },
    s3: { t: "Finishes",            d: "Tiling, painting, flooring, doors and lighting. This is where the project starts to look like the render.", w: "4 weeks", range: "Weeks 7–10" },
    s4: { t: "Handover",            d: "Cleaning, a joint checklist inspection, sign-off and a 5-year warranty certificate.", w: "1 week", range: "Week 11" }
  },

  wr: {
    eyebrow: "Warranty",
    title: "We stand behind the result",
    lead: "The warranty is a clause in the contract, not a sales promise. If something goes wrong, we come back and fix it at our own cost.",
    g1: { t: "years on all work", d: "The warranty certificate is issued with the handover documents. A specialist attends within 48 hours." },
    g2: { t: "extra charges above the estimate", d: "The contract figure is fixed. It changes only on your written instruction." },
    g3: { t: "per day of delay", d: "If we miss the deadline, we reduce your final invoice. It is written into the contract." }
  },

  rv: {
    eyebrow: "Reviews",
    title: "What owners say",
    r1: { t: "“What surprised me most is that the estimate never grew. The figure quoted at the survey is the figure I paid.”", n: "Iryna K.", m: "2-room flat, 58 m² · Comfort" },
    r2: { t: "“I live abroad and saw the whole renovation through photos. A report every Friday — I never once had to chase them.”", n: "Olena M.", m: "Studio, 42 m² · Essential" },
    r3: { t: "“They handed over a week late and deducted the penalty themselves, without being asked. First time I have seen that.”", n: "Dmytro S.", m: "House, 140 m² · Premium" }
  },

  ct: {
    eyebrow: "Get in touch",
    title: "Message us where it suits you",
    lead: "We reply within 15 minutes during working hours. If you have used the calculator, your estimate is attached to the message automatically.",
    hours: "Mon–Sat, 9:00–19:00 · Kyiv and region",
    fastest: "fastest reply",
    viber: "handy for a call",
    wa: "for clients abroad",
    fb: "Facebook",
    preview: "Your calculator estimate will be added to the message."
  },

  ft: {
    about: "Renovating apartments, houses and commercial spaces in Kyiv and the region since 2013.",
    h1: "Sections", h2: "Contact",
    addr: "1 Prykladna St, Kyiv",
    demo: "Demo project for a freelance portfolio. The company Osnova, its prices, reviews and contact details are fictional. Photography: Unsplash (free licence).",
    rights: "© 2026 Osnova. Demo project.",
    by: "Design and development — freelance portfolio"
  },

  u: {
    m2: "m²",
    week1: "week", week2: "weeks", week5: "weeks",
    from: "from", to: "to",
    designUnit: "$/m²",
    caseArea: ["58 m²", "42 m²", "24 m²", "9 m²"],
    casePkg:  ["Comfort", "Essential", "Comfort", "Premium"],
    caseTerm: ["11 weeks", "7 weeks", "5 weeks", "6 weeks"],
    caseYear: ["2025", "2024", "2025", "2026"],
    msgHead: "Hello! I would like to get a renovation quote.",
    msgArea: "Area", msgType: "Property", msgPkg: "Package",
    msgOpts: "Extras", msgTotal: "Estimated cost", msgTerm: "Duration",
    typeFlat: "Apartment", typeNew: "New build", typeHouse: "Private house",
    optDemolition: "strip-out", optEngineering: "building services",
    optDesign: "interior design", optFurnishing: "furnishing",
    previewOn: "This estimate will be added to your message:"
  }
}

};
