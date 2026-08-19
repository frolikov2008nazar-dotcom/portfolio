/* Словник перекладів RATION. Читається ../../assets/js/i18n.js */
window.I18N = {

/* ============================ УКРАЇНСЬКА ============================ */
ua: {
  a11y: { skip: "Перейти до вмісту" },

  nav: {
    goals: "Мета", builder: "Конструктор", calendar: "Доставка",
    menu: "Меню", plans: "Підписка", bonus: "Бонуси", account: "Кабінет",
    cta: "Зібрати раціон"
  },

  hero: {
    pill: "Київ · доставка щодня, крім неділі",
    title: "Їжа, яка<br>працює на<br>вашу мету",
    lead: "Оберіть мету — ми зберемо раціон під неї, порахуємо калорії й привеземо готові страви на весь тиждень. Готувати й рахувати нічого не треба.",
    cta1: "Підібрати раціон", cta2: "Порахувати вартість",
    t1: "раціонів на місяць", t2: "середня оцінка", t3: "за доставку",
    chip1: "ккал на день", chip2: "вікно доставки", min: "хв"
  },

  goals: {
    eyebrow: "Крок 1", title: "Підбір за метою",
    lead: "Від мети залежить калорійність і співвідношення білків, жирів та вуглеводів. Оберіть — і конструктор нижче налаштується сам.",
    kcal: "ккал",
    g1: { tag: "Мінус вага", t: "Схуднення", d: "Помірний дефіцит калорій, багато клітковини й білка — щоб не було відчуття голоду." },
    g2: { tag: "Норма", t: "Підтримка форми", d: "Збалансований раціон для тих, кого влаштовує вага, але набридло щодня думати про їжу." },
    g3: { tag: "Плюс мʼязи", t: "Набір маси", d: "Профіцит калорій і подвійна норма білка. Для тих, хто тренується щонайменше тричі на тиждень." },
    g4: { tag: "Без тварин", t: "Рослинне", d: "Повністю рослинний раціон із бобовими, тофу й горіхами. Білок добираємо без компромісів." }
  },

  build: {
    eyebrow: "Крок 2", title: "Конструктор меню",
    lead: "Зберіть раціон під себе. Ціна й калорійність перераховуються миттєво, приклад дня оновлюється разом із ними.",
    s1: "Скільки прийомів їжі на день", s2: "Калорійність", s3: "На скільки днів",
    s4: "Що прибрати з меню", s5: "Приклад дня",
    m3: "3 прийоми", m4: "4 прийоми", m5: "5 прийомів",
    d5: "5 днів", d10: "10 днів<small>−5%</small>", d20: "20 днів<small>−10%</small>",
    e1: "Без риби", e2: "Без глютену", e3: "Без лактози", e4: "Без горіхів",
    sum: "Ваш раціон",
    kcal: "ккал", prot: "білки", fat: "жири", carb: "вугл.",
    r1: "Прийомів на день", r2: "Виключення", r3: "Знижка за строк",
    next: "Обрати страви",
    portion: "Порції підбираються під вашу норму: та сама страва, різна вага. Замінити будь-яку можна в меню нижче."
  },

  cal: {
    eyebrow: "Крок 4", title: "Календар доставки",
    lead: "Оберіть день, з якого почати. Ми підсвітимо всі дати доставки — привозимо щодня, крім неділі, у вибране вікно.",
    l1: "Старт", l2: "Доставка", l3: "Неділя — вихідний",
    slot: "Вікно доставки", sm: "зранку", se: "увечері",
    picked: "Обрано", none: "Оберіть дату старту в календарі"
  },

  plans: {
    eyebrow: "Крок 5", title: "Підписка",
    lead: "Підписка — це той самий раціон, але дешевший і без потреби оформлювати замовлення щоразу. Скасувати можна будь-коли, у кабінеті.",
    p1: { b: "Без зобовʼязань", t: "Разове замовлення", d: "Спробувати без підписки. Ціна без знижки, продовження — вручну.", n: "Бонус за замовлення: 5%" },
    p2: { b: "Обирають найчастіше", t: "Місячна підписка", d: "Автоматичне продовження щомісяця, меню можна змінювати щотижня.", n: "Знижка 8% · бонус 7%" },
    p3: { b: "Максимальна вигода", t: "Три місяці", d: "Найнижча ціна за день і персональний нутриціолог у чаті.", n: "Знижка 15% · бонус 10%" }
  },

  pay: {
    eyebrow: "Крок 6", title: "Оплата",
    lead: "Оберіть спосіб оплати й підтвердьте замовлення. Після цього раціон зʼявиться у вашому кабінеті нижче.",
    m1: "Карта онлайн", m1s: "Visa / Mastercard",
    m2: "Apple Pay / Google Pay", m2s: "в один дотик",
    m3: "Оплата частинами", m3s: "до 4 платежів",
    m4: "Готівкою курʼєру", m4s: "при першій доставці",
    note: "Це демонстраційний проєкт: справжня оплата не проводиться й дані картки ніде не запитуються. Кнопка лише зберігає замовлення у вашому браузері.",
    r1: "Раціон", r2: "Старт доставки", r3: "Вікно", r4: "Підписка", r5: "Бонусів нарахуємо",
    total: "До сплати", btn: "Підтвердити замовлення"
  },

  acc: {
    eyebrow: "Кабінет", title: "Особистий кабінет",
    lead: "Тут видно активний раціон, найближчу доставку, накопичені бонуси й історію замовлень. Дані зберігаються у вашому браузері — оформіть замовлення вище, щоб побачити.",
    empty: "Замовлень ще немає. Зберіть раціон і підтвердьте замовлення — кабінет заповниться.",
    emptyCta: "Почати з мети",
    c1: "Активний раціон", c2: "Найближча доставка",
    c3: "Бонусний рахунок", c3s: "1 бонус = 1 ₴ при наступному замовленні",
    c4: "Історія замовлень", reset: "Очистити демо-дані"
  },

  bon: {
    eyebrow: "Лояльність", title: "Бонуси за повтор",
    lead: "Що довше ви з нами, то більший відсоток повертається бонусами. Рівень зростає автоматично й ніколи не знижується.",
    t1: { t: "Перший рівень", d: "Діє одразу — з першого ж замовлення, без умов." },
    t2: { t: "Від 3 замовлень", d: "Плюс безкоштовна заміна двох страв у кожному раціоні." },
    t3: { t: "Від 6 замовлень", d: "Максимальний кешбек і пріоритетне вікно доставки." },
    prog: "Ваш прогрес",
    hint: "Оформіть перше замовлення, щоб відкрити рівень 5%."
  },

  str: {
    title: "Як це працює щодня",
    f1: { t: "Готуємо вночі", d: "Страви виїжджають з кухні через 4 години після приготування." },
    f2: { t: "Привозимо у вікно 25 хвилин", d: "За годину до доставки надходить смс із точним часом." },
    f3: { t: "Забираємо контейнери", d: "Наступного дня курʼєр забирає порожні — вони багаторазові." },
    f4: { t: "Змінюєте меню коли завгодно", d: "До 18:00 попереднього дня — заміна страв безкоштовна." }
  },

  ft: {
    about: "Готові раціони під вашу мету. Кухня повного циклу в Києві, доставка щодня, крім неділі.",
    h1: "Розділи", h2: "Контакти", addr: "Київ, вул. Прикладна, 1",
    demo: "Демонстраційний проєкт для портфоліо. Компанія «RATION», ціни, склад страв і контакти вигадані. Оплата не проводиться. Фотографії — Unsplash (вільна ліцензія).",
    rights: "© 2026 RATION. Демо-проєкт.",
    by: "Дизайн і розробка — фріланс-портфоліо"
  },


  menu: {
    eyebrow: "Крок 3", title: "Оберіть страви",
    lead: "Це повне меню тижня. Оберіть, що любите, — або натисніть «підібрати за мене», і ми складемо день під вашу мету. Страви з ваших обмежень приховані автоматично.",
    f1: "Прийом їжі", f2: "Що любите",
    all: "Усі", sBreakfast: "Сніданки", sLunch: "Обіди", sDinner: "Вечері", sSnack: "Перекуси",
    dMeat: "Мʼясо", dChicken: "Курка", dFish: "Риба", dPlant: "Без мʼяса",
    auto: "Підібрати за мене",
    empty: "За цими фільтрами страв немає. Спробуйте зняти обмеження в конструкторі вище."
  },

  cons: {
    eyebrow: "Не хочете обирати самі?",
    title: "Нутриціолог складе раціон за вас",
    lead: "Розкажіть про алергії, нелюбі продукти, режим дня й тренування — і ми зберемо меню під вас. Консультація безкоштовна й ні до чого не зобовʼязує.",
    l1: "Врахуємо алергії та непереносимість",
    l2: "Приберемо продукти, які ви не любите",
    l3: "Підженемо калорії під ваші тренування",
    l4: "Перезберемо меню будь-коли, безкоштовно",
    call: "Зателефонувати", write: "Написати в Telegram"
  },

  /* --- службові рядки для app.js --- */
  u: {
    slotNames: { breakfast: "Сніданок", snack: "Перекус", lunch: "Обід", afternoon: "Полуденок", dinner: "Вечеря" },
    dietNames: { meat: "мʼясо", chicken: "курка", fish: "риба", plant: "рослинне", veg: "вегетаріанське" },
    algNames:  { fish: "риба", gluten: "глютен", lactose: "лактоза", nuts: "горіхи" },
    menuShown: "Показано {n} із {t} страв",
    menuHidden: " · {n} приховано через ваші обмеження",
    basePortion: "базова порція",
    btnAdd: "Додати в раціон", btnPicked: "✓ У раціоні", swap: "замінити",
    toastAuto: "Раціон складено під вашу мету",
    toastAdded: "«{n}» — у раціоні",
    dishNames: {
      oats:        { n: "Ягідний боул з гранолою",           m: "гранола, чорниця, малина, мигдаль" },
      pancakes:    { n: "Панкейки з ягодами",                m: "панкейки, сезонні ягоди, йогурт" },
      omelette:    { n: "Омлет з томатами та зеленню",       m: "яйця, томати, петрушка, сир" },
      avotoast:    { n: "Тост з авокадо та ягодами",         m: "цільнозерновий хліб, авокадо, ягоди" },
      rainbow:     { n: "Веселковий салат зі свіжих овочів", m: "морква, капуста, перець, огірок" },
      quinoaBowl:  { n: "Кіноа-боул із зеленню й лимоном",   m: "кіноа, шпинат, лимон, оливкова олія" },
      salmonSteak: { n: "Стейк лосося з овочами",            m: "лосось, спаржева квасоля, картопля" },
      salmonSalad: { n: "Салат з лососем і томатами",        m: "лосось, черрі, мікс салату" },
      asianRice:   { n: "Рис з овочами по-азійськи",         m: "рис, броколі, морква, соєвий соус" },
      chickenRice: { n: "Курка з рисом та зеленню",          m: "куряче філе, рис, кінза" },
      beefRice:    { n: "Яловичина з рисом",                 m: "яловичина, рис, овочі гриль" },
      turkeyCous:  { n: "Кус-кус з індичкою та броколі",     m: "кус-кус, індичка, броколі" },
      turkeyCutlet:{ n: "Котлета з індички з салатом",       m: "індичка, панірування, свіжий салат" },
      risotto:     { n: "Різото з овочами",                  m: "рис арборіо, кабачок, пармезан" },
      chickpea:    { n: "Нут з томатами та зеленню",         m: "нут, томати, кінза, лимон" },
      salmonEgg:   { n: "Лосось з печеними баклажанами",     m: "лосось, баклажан, спеції" },
      mushroom:    { n: "Печериці з кіноа",                  m: "печериці, кіноа, зелень" },
      cousPom:     { n: "Кус-кус з гранатом",                m: "кус-кус, гранат, мʼята" },
      cornChick:   { n: "Салат з кукурудзою та нутом",       m: "кукурудза, нут, перець" }
    },

    months: ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"],
    monthsNom: ["Січень","Лютий","Березень","Квітень","Травень","Червень","Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"],
    dow: ["Пн","Вт","Ср","Чт","Пт","Сб","Нд"],
    kcal: "ккал", perDay: "на день",
    day1: "день", day2: "дні", day5: "днів",
    deliv1: "доставка", deliv2: "доставки", deliv5: "доставок",
    order1: "замовлення", order2: "замовлення", order5: "замовлень",
    meal1: "прийом", meal2: "прийоми", meal5: "прийомів",
    noneEx: "немає",
    exFish: "без риби", exGluten: "без глютену", exLactose: "без лактози", exNuts: "без горіхів",
    slotMorning: "07:00 – 10:00", slotEvening: "18:00 – 22:00",
    planOnce: "Разове замовлення", planMonth: "Місячна підписка", planQuarter: "Три місяці",
    goalSlim: "Схуднення", goalBalance: "Підтримка форми", goalMass: "Набір маси", goalVegan: "Рослинне",
    dishes: [
      { slot: "Сніданок",  n: "Вівсянка з ягодами та мигдалем", m: "вівсяні пластівці, чорниця, мигдаль" },
      { slot: "Перекус",   n: "Йогуртна миска з фруктами",      m: "грецький йогурт, банан, ожина" },
      { slot: "Обід",      n: "Салат із куркою та овочами гриль", m: "куряче філе, перець, руколa" },
      { slot: "Полуденок", n: "Кус-кус із печеними овочами",    m: "кус-кус, цукіні, томати" },
      { slot: "Вечеря",    n: "Нут із томатами та зеленню",     m: "нут, томати, кінза, лимон" }
    ],
    calStartWord: "старт",
    calInfo: "{n} · вікно {slot}",
    toastPaid: "Замовлення оформлено. Дивіться кабінет нижче ↓",
    toastReset: "Демо-дані очищено",
    toastNoDate: "Спершу оберіть дату старту в календарі",
    accPlanSub: "{meals} · {kcal} ккал · {days}",
    accNextSub: "вікно {slot}",
    bonusHint1: "Оформіть перше замовлення, щоб відкрити рівень 5%.",
    bonusHint2: "Ще {n} — і кешбек зросте до 7%.",
    bonusHint3: "Ще {n} — і кешбек зросте до 10%.",
    bonusHintMax: "Максимальний рівень відкрито: 10% бонусами з кожного замовлення.",
    orderTitle: "{days} · {meals}"
  }
},

/* ============================== ENGLISH ============================== */
en: {
  a11y: { skip: "Skip to content" },

  nav: {
    goals: "Goal", builder: "Builder", calendar: "Delivery",
    menu: "Menu", plans: "Plans", bonus: "Rewards", account: "Account",
    cta: "Build my plan"
  },

  hero: {
    pill: "Kyiv · delivered daily except Sunday",
    title: "Food that<br>works for<br>your goal",
    lead: "Pick a goal and we build the plan around it, count the calories and deliver ready meals for the whole week. No cooking, no tracking.",
    cta1: "Find my plan", cta2: "Calculate the price",
    t1: "meal plans a month", t2: "average rating", t3: "for delivery",
    chip1: "kcal per day", chip2: "delivery window", min: "min"
  },

  goals: {
    eyebrow: "Step 1", title: "Choose your goal",
    lead: "Your goal sets the calorie target and the balance of protein, fat and carbs. Pick one and the builder below configures itself.",
    kcal: "kcal",
    g1: { tag: "Lose weight", t: "Weight loss", d: "A moderate calorie deficit with plenty of fibre and protein, so you never feel hungry." },
    g2: { tag: "Maintain", t: "Stay in shape", d: "A balanced plan for people happy with their weight but tired of thinking about food every day." },
    g3: { tag: "Build muscle", t: "Muscle gain", d: "A calorie surplus and double the protein. For people training at least three times a week." },
    g4: { tag: "Plant-based", t: "Plant-based", d: "Fully plant-based, built on legumes, tofu and nuts. Protein targets met without compromise." }
  },

  build: {
    eyebrow: "Step 2", title: "Menu builder",
    lead: "Build the plan your way. Price and calories update instantly, and the sample day changes with them.",
    s1: "Meals per day", s2: "Daily calories", s3: "How many days",
    s4: "Leave out of the menu", s5: "A sample day",
    m3: "3 meals", m4: "4 meals", m5: "5 meals",
    d5: "5 days", d10: "10 days<small>−5%</small>", d20: "20 days<small>−10%</small>",
    e1: "No fish", e2: "Gluten-free", e3: "Lactose-free", e4: "No nuts",
    sum: "Your plan",
    kcal: "kcal", prot: "protein", fat: "fat", carb: "carbs",
    r1: "Meals per day", r2: "Exclusions", r3: "Length discount",
    next: "Choose your dishes",
    portion: "Portions are scaled to your target: the same dish, a different weight. You can swap any of them in the menu below."
  },

  cal: {
    eyebrow: "Step 4", title: "Delivery calendar",
    lead: "Pick the day you want to start. We will highlight every delivery date — we deliver daily except Sunday, in the window you choose.",
    l1: "Start", l2: "Delivery", l3: "Sunday — closed",
    slot: "Delivery window", sm: "morning", se: "evening",
    picked: "Selected", none: "Pick a start date in the calendar"
  },

  plans: {
    eyebrow: "Step 5", title: "Subscription",
    lead: "A subscription is the same plan, cheaper, without reordering every time. Cancel whenever you like, from your account.",
    p1: { b: "No commitment", t: "One-off order", d: "Try it without subscribing. Full price, renewed manually.", n: "Reward: 5% back" },
    p2: { b: "Most popular", t: "Monthly plan", d: "Renews automatically each month, and you can change the menu weekly.", n: "8% off · 7% back" },
    p3: { b: "Best value", t: "Three months", d: "The lowest price per day, plus a personal nutritionist in chat.", n: "15% off · 10% back" }
  },

  pay: {
    eyebrow: "Step 6", title: "Payment",
    lead: "Choose how you want to pay and confirm the order. Your plan then appears in the account section below.",
    m1: "Card online", m1s: "Visa / Mastercard",
    m2: "Apple Pay / Google Pay", m2s: "one tap",
    m3: "Pay in instalments", m3s: "up to 4 payments",
    m4: "Cash to the courier", m4s: "on first delivery",
    note: "This is a demo project: no real payment is taken and no card details are requested anywhere. The button only stores the order in your own browser.",
    r1: "Plan", r2: "Delivery starts", r3: "Window", r4: "Subscription", r5: "Rewards earned",
    total: "Total", btn: "Confirm order"
  },

  acc: {
    eyebrow: "Account", title: "Your account",
    lead: "Here you can see the active plan, the next delivery, the rewards you have collected and your order history. Data is stored in your own browser — place an order above to see it.",
    empty: "No orders yet. Build a plan and confirm the order — the account will fill up.",
    emptyCta: "Start with a goal",
    c1: "Active plan", c2: "Next delivery",
    c3: "Reward balance", c3s: "1 point = 1 ₴ off your next order",
    c4: "Order history", reset: "Clear demo data"
  },

  bon: {
    eyebrow: "Loyalty", title: "Rewards for coming back",
    lead: "The longer you stay, the bigger the share that comes back as rewards. Your tier rises automatically and never drops.",
    t1: { t: "First tier", d: "Active immediately, from your very first order, no conditions." },
    t2: { t: "From 3 orders", d: "Plus two free dish swaps in every plan." },
    t3: { t: "From 6 orders", d: "Maximum cashback and a priority delivery window." },
    prog: "Your progress",
    hint: "Place your first order to unlock the 5% tier."
  },

  str: {
    title: "How it works, day to day",
    f1: { t: "Cooked overnight", d: "Meals leave the kitchen within four hours of being cooked." },
    f2: { t: "A 25-minute delivery window", d: "You get a text with the exact time an hour before arrival." },
    f3: { t: "We collect the containers", d: "The courier picks up the empties next day — they are reusable." },
    f4: { t: "Change the menu any time", d: "Swap dishes free of charge until 18:00 the day before." }
  },

  ft: {
    about: "Ready-made meal plans built around your goal. Our own kitchen in Kyiv, delivered daily except Sunday.",
    h1: "Sections", h2: "Contact", addr: "1 Prykladna St, Kyiv",
    demo: "Demo project for a freelance portfolio. The company RATION, its prices, dishes and contact details are fictional. No payment is processed. Photography: Unsplash (free licence).",
    rights: "© 2026 RATION. Demo project.",
    by: "Design and development — freelance portfolio"
  },


  menu: {
    eyebrow: "Step 3", title: "Choose your dishes",
    lead: "This is the full weekly menu. Pick what you like, or press the “choose for me” button and we will build the day around your goal. Dishes matching your exclusions are hidden automatically.",
    f1: "Meal", f2: "What you like",
    all: "All", sBreakfast: "Breakfast", sLunch: "Lunch", sDinner: "Dinner", sSnack: "Snacks",
    dMeat: "Meat", dChicken: "Chicken", dFish: "Fish", dPlant: "Meat-free",
    auto: "Choose for me",
    empty: "No dishes match these filters. Try removing an exclusion in the builder above."
  },

  cons: {
    eyebrow: "Would rather not pick yourself?",
    title: "A nutritionist will build it for you",
    lead: "Tell us about allergies, foods you dislike, your daily routine and training — and we will put the menu together for you. The consultation is free and commits you to nothing.",
    l1: "We account for allergies and intolerances",
    l2: "We remove foods you do not like",
    l3: "We match the calories to your training",
    l4: "We rebuild the menu any time, free of charge",
    call: "Call us", write: "Message on Telegram"
  },

  u: {
    slotNames: { breakfast: "Breakfast", snack: "Snack", lunch: "Lunch", afternoon: "Afternoon", dinner: "Dinner" },
    dietNames: { meat: "meat", chicken: "chicken", fish: "fish", plant: "plant-based", veg: "vegetarian" },
    algNames:  { fish: "fish", gluten: "gluten", lactose: "lactose", nuts: "nuts" },
    menuShown: "Showing {n} of {t} dishes",
    menuHidden: " · {n} hidden by your exclusions",
    basePortion: "standard portion",
    btnAdd: "Add to plan", btnPicked: "✓ In your plan", swap: "swap",
    toastAuto: "Your day has been built around your goal",
    toastAdded: "“{n}” added to your plan",
    dishNames: {
      oats:        { n: "Berry bowl with granola",            m: "granola, blueberry, raspberry, almond" },
      pancakes:    { n: "Pancakes with berries",              m: "pancakes, seasonal berries, yoghurt" },
      omelette:    { n: "Omelette with tomato and herbs",     m: "eggs, tomato, parsley, cheese" },
      avotoast:    { n: "Avocado toast with berries",         m: "wholegrain bread, avocado, berries" },
      rainbow:     { n: "Rainbow salad of fresh vegetables",  m: "carrot, cabbage, pepper, cucumber" },
      quinoaBowl:  { n: "Quinoa bowl with greens and lemon",  m: "quinoa, spinach, lemon, olive oil" },
      salmonSteak: { n: "Salmon steak with vegetables",       m: "salmon, green beans, potato" },
      salmonSalad: { n: "Salmon and tomato salad",            m: "salmon, cherry tomato, salad mix" },
      asianRice:   { n: "Asian-style rice with vegetables",   m: "rice, broccoli, carrot, soy sauce" },
      chickenRice: { n: "Chicken with rice and herbs",        m: "chicken breast, rice, coriander" },
      beefRice:    { n: "Beef with rice",                     m: "beef, rice, grilled vegetables" },
      turkeyCous:  { n: "Couscous with turkey and broccoli",  m: "couscous, turkey, broccoli" },
      turkeyCutlet:{ n: "Turkey cutlet with salad",           m: "turkey, breadcrumb, fresh salad" },
      risotto:     { n: "Vegetable risotto",                  m: "arborio rice, courgette, parmesan" },
      chickpea:    { n: "Chickpeas with tomato and herbs",    m: "chickpeas, tomato, coriander, lemon" },
      salmonEgg:   { n: "Salmon with roasted aubergine",      m: "salmon, aubergine, spices" },
      mushroom:    { n: "Mushrooms with quinoa",              m: "mushrooms, quinoa, herbs" },
      cousPom:     { n: "Couscous with pomegranate",          m: "couscous, pomegranate, mint" },
      cornChick:   { n: "Corn and chickpea salad",            m: "sweetcorn, chickpeas, pepper" }
    },

    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    monthsNom: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    dow: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    kcal: "kcal", perDay: "per day",
    day1: "day", day2: "days", day5: "days",
    deliv1: "delivery", deliv2: "deliveries", deliv5: "deliveries",
    order1: "order", order2: "orders", order5: "orders",
    meal1: "meal", meal2: "meals", meal5: "meals",
    noneEx: "none",
    exFish: "no fish", exGluten: "gluten-free", exLactose: "lactose-free", exNuts: "no nuts",
    slotMorning: "07:00 – 10:00", slotEvening: "18:00 – 22:00",
    planOnce: "One-off order", planMonth: "Monthly plan", planQuarter: "Three months",
    goalSlim: "Weight loss", goalBalance: "Stay in shape", goalMass: "Muscle gain", goalVegan: "Plant-based",
    dishes: [
      { slot: "Breakfast", n: "Oats with berries and almonds",     m: "rolled oats, blueberry, almond" },
      { slot: "Snack",     n: "Yoghurt bowl with fruit",           m: "greek yoghurt, banana, blackberry" },
      { slot: "Lunch",     n: "Chicken salad with grilled veg",    m: "chicken breast, pepper, rocket" },
      { slot: "Afternoon", n: "Couscous with roasted vegetables",  m: "couscous, courgette, tomato" },
      { slot: "Dinner",    n: "Chickpeas with tomato and herbs",   m: "chickpeas, tomato, coriander, lemon" }
    ],
    calStartWord: "start",
    calInfo: "{n} · {slot} window",
    toastPaid: "Order placed. See your account below ↓",
    toastReset: "Demo data cleared",
    toastNoDate: "Pick a start date in the calendar first",
    accPlanSub: "{meals} · {kcal} kcal · {days}",
    accNextSub: "{slot} window",
    bonusHint1: "Place your first order to unlock the 5% tier.",
    bonusHint2: "Just {n} to go until 7% cashback.",
    bonusHint3: "Just {n} to go until 10% cashback.",
    bonusHintMax: "Top tier unlocked: 10% back on every order.",
    orderTitle: "{days} · {meals}"
  }
}

};
