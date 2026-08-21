/* Словник вітрини портфоліо. Читається assets/js/i18n.js */
window.I18N = {

ua: {
  a11y: { skip: "Перейти до вмісту" },
  brand: { sub: "веброзробка" },
  nav: { works: "Роботи", how: "Як працюю", contact: "Контакти", cta: "Написати" },

  hero: {
    eyebrow: "Фріланс · розробка сайтів",
    title: "Сайти, які<br><em>приводять клієнтів</em>",
    lead: "Роблю лендінги та корпоративні сайти на чистому HTML, CSS і JavaScript. Без конструкторів і важких движків: сторінки вантажаться за частку секунди, коректно працюють на телефоні й далі легко редагуються.",
    cta1: "Подивитися роботи", cta2: "Обговорити проєкт",
    f1: "робочі демо-проєкти", f1n: "3",
    f2: "мови на кожному сайті", f2n: "2",
    f3: "днів до першого макета", f3n: "3–5"
  },

  works: {
    eyebrow: "Роботи",
    title: "Три проєкти, які можна потрогати",
    lead: "Це не картинки, а працюючі сайти: калькулятори рахують, фільтри фільтрують, кабінет памʼятає замовлення. Відкрийте будь-який і спробуйте самі.",
    kTask: "Завдання", kSolution: "Що зробив", kTech: "Що це демонструє",
    open: "Відкрити сайт",

    w1: {
      n: "01 — Послуги",
      t: "Osnova — ремонт квартир під ключ",
      task: "У ремонтних компаній головне заперечення клієнта — «скільки це коштує?» і «чи не виросте ціна в процесі?». Сайт має відповісти на це ще до дзвінка.",
      solution: "Калькулятор кошторису з розбивкою «роботи / матеріали» і строком у тижнях. Інтерактивне порівняння «до і після» на чотири обʼєкти. Шкала етапів, де ширина сегмента дорівнює тривалості робіт.",
      tech: "Розрахунок оновлюється миттєво й узгоджений зі строками в інших блоках. Повзунок порівняння працює мишею, пальцем і клавіатурою. Дві мови з окремими цінами в гривні й доларі, а не механічною конвертацією."
    },
    w2: {
      n: "02 — Доставка",
      t: "RATION — доставка готового харчування",
      task: "Людина не купує їжу наосліп: їй треба побачити меню, врахувати смаки й алергії. І пройти шлях від «хочу схуднути» до оплаченого замовлення, не загубившись.",
      solution: "Один маршрут із шести кроків: мета → конструктор раціону → каталог страв → календар доставки → підписка → оплата. Оформлене замовлення потрапляє в особистий кабінет і нараховує бонуси.",
      tech: "Каталог із 19 страв, фільтри за смаком і алергенами. Виключення в конструкторі автоматично ховають страви й замінюють їх у раціоні — замовити те, на що алергія, фізично неможливо. Кабінет живе в localStorage і переживає перезавантаження."
    },
    w3: {
      n: "03 — Логістика",
      t: "VEZI — служба переїзду",
      task: "Вартість переїзду залежить від обʼєму речей, поверхів, наявності ліфта й відстані. Клієнт хоче побачити цифру, а не читати «зателефонуйте для розрахунку».",
      solution: "Калькулятор за кубатурою, який окремо враховує поверх «звідки» й «куди», ліфт у кожній точці та кілометраж. На виході не лише ціна, а й машина, склад бригади та години роботи.",
      tech: "Три тарифи рахуються з тих самих параметрів, тому ніколи не розходяться з підсумком. Надбавка за поверхи має стелю, інакше висотка ламала б розрахунок. Форма заявки з перевіркою полів."
    }
  },

  how: {
    eyebrow: "Як я працюю",
    title: "Що ви отримуєте, крім самого сайту",
    h1: { t: "Ціна відома до старту", d: "Обговорюємо обсяг, називаю суму й строк. Далі вони не змінюються — доплат «раптом виявилось» не буває." },
    h2: { t: "Перший макет за 3–5 днів", d: "Ви швидко бачите напрямок і кажете, що змінити, поки правки ще дешеві." },
    h3: { t: "Код віддаю вам", d: "Сайт лишається у вашому репозиторії. Показую, як самому міняти тексти, ціни й фотографії." },
    h4: { t: "Телефон — не за доплату", d: "Адаптив під мобільний входить у базову ціну. Більшість ваших клієнтів прийде саме з телефона." }
  },

  contact: {
    eyebrow: "Контакти",
    title: "Розкажіть, що потрібно",
    lead: "Опишіть задачу в кількох реченнях — відповім, скільки це коштує й скільки займе. Якщо задача мені не підходить, скажу одразу й порекомендую, до кого звернутись.",
    mail: "Пошта", mailSub: "відповідаю протягом дня",
    tg: "Telegram", tgSub: "найшвидший спосіб",
    phone: "Телефон", phoneSub: "дзвінок або повідомлення"
  },

  ft: {
    demo: "Усі три проєкти — демонстраційні. Компанії «Osnova», «RATION» і «VEZI», їхні ціни, відгуки, статистика й контакти вигадані; це концепт-роботи, зроблені щоб показати рівень, а не замовлення реальних клієнтів. Фотографії — Unsplash (вільна ліцензія).",
    rights: "© 2026 · Портфоліо веброзробника",
    stack: "HTML · CSS · JavaScript, без фреймворків"
  }
},

en: {
  a11y: { skip: "Skip to content" },
  brand: { sub: "web development" },
  nav: { works: "Work", how: "How I work", contact: "Contact", cta: "Get in touch" },

  hero: {
    eyebrow: "Freelance · web development",
    title: "Websites that<br><em>bring clients in</em>",
    lead: "I build landing pages and company websites in plain HTML, CSS and JavaScript. No page builders, no heavy engines: pages load in a fraction of a second, work properly on phones, and stay easy to edit afterwards.",
    cta1: "See the work", cta2: "Discuss a project",
    f1: "working demo projects", f1n: "3",
    f2: "languages on every site", f2n: "2",
    f3: "days to the first draft", f3n: "3–5"
  },

  works: {
    eyebrow: "Work",
    title: "Three projects you can actually use",
    lead: "These are not mockups but working sites: the calculators calculate, the filters filter, the account remembers your order. Open any of them and try it yourself.",
    kTask: "The problem", kSolution: "What I built", kTech: "What it demonstrates",
    open: "Open the site",

    w1: {
      n: "01 — Services",
      t: "Osnova — turnkey home renovation",
      task: "For a renovation company the client objection is always the same: what will it cost, and will the price grow halfway through? The site has to answer that before the phone call.",
      solution: "A cost calculator that breaks the figure into labour and materials and gives a duration in weeks. An interactive before-and-after comparison across four projects. A timeline where each segment is as wide as the stage is long.",
      tech: "The estimate updates instantly and agrees with the durations quoted elsewhere on the page. The comparison slider works with a mouse, a finger and the keyboard. Two languages with separate price tables in hryvnia and dollars, rather than a mechanical conversion."
    },
    w2: {
      n: "02 — Delivery",
      t: "RATION — prepared meal delivery",
      task: "Nobody buys food blind: people need to see the menu, and to have their tastes and allergies respected. And they need to get from “I want to lose weight” to a paid order without getting lost.",
      solution: "A single six-step route: goal → meal-plan builder → dish catalogue → delivery calendar → subscription → payment. A confirmed order lands in the personal account and earns loyalty points.",
      tech: "A catalogue of 19 dishes with filters by taste and allergen. Exclusions set in the builder hide dishes and swap them out of the plan automatically, so ordering something you are allergic to is impossible. The account lives in localStorage and survives a reload."
    },
    w3: {
      n: "03 — Logistics",
      t: "VEZI — a moving company",
      task: "The cost of a move depends on volume, floors, whether there is a lift, and distance. The customer wants to see a number, not the words “call us for a quote”.",
      solution: "A calculator priced by cubic metres that treats the pickup and delivery floors separately, along with the lift at each end and the mileage. The output is not just a price but the van, the crew and the hours.",
      tech: "All three packages are priced from the same inputs, so they never disagree with the total. The floor surcharge is capped — without it a tower block would break the maths. The booking form validates its fields."
    }
  },

  how: {
    eyebrow: "How I work",
    title: "What you get besides the website itself",
    h1: { t: "The price is known upfront", d: "We agree the scope, I name a figure and a deadline. Neither changes afterwards — there are no “it turned out to need” surcharges." },
    h2: { t: "First draft in 3–5 days", d: "You see the direction early and say what to change while changes are still cheap." },
    h3: { t: "The code is yours", d: "The site stays in your repository. I show you how to change the text, prices and photos yourself." },
    h4: { t: "Mobile is not an extra", d: "A proper mobile layout is part of the base price. Most of your customers will arrive on a phone." }
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell me what you need",
    lead: "Describe the task in a few sentences and I will tell you what it costs and how long it takes. If it is not a good fit for me, I will say so straight away and point you to someone better suited.",
    mail: "Email", mailSub: "I reply within the day",
    tg: "Telegram", tgSub: "the fastest route",
    phone: "Phone", phoneSub: "call or message"
  },

  ft: {
    demo: "All three projects are demonstrations. The companies Osnova, RATION and VEZI, along with their prices, reviews, statistics and contact details, are fictional; these are concept pieces built to show the standard of the work, not commissions from real clients. Photography: Unsplash (free licence).",
    rights: "© 2026 · Web developer portfolio",
    stack: "HTML · CSS · JavaScript, no frameworks"
  }
}

};
