/* Словник перекладів VEZI. Читається ../../assets/js/i18n.js */
window.I18N = {

/* ============================ УКРАЇНСЬКА ============================ */
ua: {
  a11y: { skip: "Перейти до вмісту" },

  nav: {
    calc: "Калькулятор", services: "Послуги", tariffs: "Тарифи",
    how: "Як це працює", insurance: "Страхування", order: "Замовити",
    cta: "Порахувати"
  },

  hero: {
    label: "Київ та вся Україна",
    title: "Переїзд без нервів і без сюрпризів у рахунку",
    lead: "Порахуйте вартість за обʼємом речей просто зараз. Ціна фіксується в договорі до початку робіт і не змінюється, навіть якщо переїзд затягнеться.",
    cta1: "Порахувати переїзд", cta2: "Подивитися тарифи",
    chip1: "двокімнатна квартира", chip2: "вантажники", chip3: "від виїзду до ключів"
  },

  stats: {
    s1: "переїздів за 6 років",
    s2: "вкладаємось у названий час",
    s3: "доплат понад розрахунок",
    s4: "приймаємо заявки"
  },

  calc: {
    label: "Калькулятор", title: "Розрахунок за обʼємом речей",
    lead: "Обʼєм — головна величина в переїзді: від нього залежить і машина, і кількість вантажників, і час. Оберіть кількість кімнат або задайте кубатуру самі.",
    f1: "Що переїжджає",
    t1: "Квартира", t2: "Будинок", t3: "Офіс",
    f2: "Кількість кімнат", f2h: "задає орієнтовний обʼєм",
    r1: "1 кімната", r2: "2 кімнати", r3: "3 кімнати", r4: "4 і більше",
    f3: "Обʼєм речей",
    f3h: "Не знаєте кубатуру — залиште як є: ми підставили типовий обʼєм для вибраної кількості кімнат.",
    f4: "Поверхи та ліфт", from: "Звідки", to: "Куди", floor: "Поверх", lift: "Є вантажний ліфт",
    f5: "Відстань між адресами", f5h: "Перші 20 км у межах міста — безкоштовно.",
    f6: "Додаткові послуги",
    s1: "Пакування речей і матеріали",
    s2: "Розбирання та збирання меблів",
    s3: "Страхування вантажу",
    f7: "Оціночна вартість речей",
    f8: "Додаткові вантажники",
    f8h: "Базова бригада вже входить у ціну — додаткові потрібні для великих меблів або стислих строків.",
    res: "Вартість переїзду",
    truck: "машина", crew: "вантажники", time: "годин роботи",
    rowMove: "Перевезення", rowFloor: "Поверхи без ліфта", rowKm: "Відстань",
    rowSvc: "Додаткові послуги", rowIns: "Страхування",
    book: "Замовити за цією ціною",
    note: "Розрахунок попередній. Після безкоштовного відеоогляду ціна фіксується в договорі й далі не змінюється."
  },

  svc: {
    label: "Послуги", title: "Беремо на себе все, що ламається й губиться",
    lead: "Кожну послугу можна замовити окремо або включити в тариф. Ціни нижче — ті самі, що в калькуляторі.",
    s1: { t: "Пакування", d: "Коробки, бульбашкова плівка, стрейч і маркування — усе наше. Крихке пакуємо в кілька шарів і возимо окремо." },
    s2: { t: "Збирання меблів", d: "Розбираємо на старому місці, збираємо на новому. Фурнітуру складаємо в підписані пакети — нічого не губиться." },
    s3: { t: "Страхування вантажу", d: "Поліс на всю оціночну вартість речей. Пошкодили — компенсуємо за ринковою ціною, без експертиз за ваш кошт.", p: "1,5% від оцінки" },
    s4: { t: "Вантажники й техніка", d: "Візки, ремені, такелаж для сейфів і піаніно. Базова бригада входить у вартість переїзду." }
  },

  tar: {
    label: "Тарифи", title: "Три способи переїхати",
    lead: "Ціни показані для вашого поточного розрахунку. Змініть параметри в калькуляторі — суми тут перерахуються.",
    t1: { b: "Самі пакуєте", t: "Економ", d: "Машина й вантажники. Речі пакуєте самостійно, меблі не розбираємо.",
          l1: "Машина потрібного обʼєму", l2: "Базова бригада вантажників", l3: "Ремені та візки",
          n: "Найдешевший варіант, якщо є час пакуватись" },
    t2: { b: "Обирають найчастіше", t: "Стандарт", d: "Ми пакуємо, розбираємо й збираємо меблі. Ви лише показуєте, що куди ставити.",
          l1: "Усе з тарифу «Економ»", l2: "Пакування та всі матеріали", l3: "Розбирання і збирання меблів", l4: "Координатор на звʼязку весь день",
          n: "Переїзд за один день без вашої участі" },
    t3: { b: "Нічого не робите", t: "Під ключ", d: "Усе зі «Стандарту» плюс страховка, розпакування та вивіз коробок.",
          l1: "Усе з тарифу «Стандарт»", l2: "Страхування вантажу", l3: "Розпакування на новому місці", l4: "Вивіз коробок і сміття",
          n: "Заходите у квартиру, де вже все стоїть" }
  },

  how: {
    label: "Процес", title: "Як проходить переїзд",
    h1: { t: "Відеоогляд", d: "Показуєте речі по відеозвʼязку — 10 хвилин. Ми уточнюємо обʼєм і фіксуємо ціну в договорі." },
    h2: { t: "Пакування", d: "Приїжджаємо напередодні або зранку в день переїзду. Кожна коробка підписана кімнатою." },
    h3: { t: "Перевезення", d: "Машина під пломбою, маршрут видно у застосунку. Координатор на звʼязку весь час." },
    h4: { t: "Збирання на місці", d: "Заносимо, збираємо меблі, розставляємо за вашим планом. Коробки забираємо із собою." }
  },

  ins: {
    label: "Страхування",
    title: "Якщо щось розібʼється — це наша проблема, не ваша",
    lead: "Поліс оформлюємо на всю оціночну вартість речей. Компенсація — за ринковою ціною предмета, без експертиз за ваш кошт і без вирахування зносу.",
    r1: "Вартість поліса", r2: "Максимальне покриття",
    r3: "Строк виплати", r3v: "до 10 днів",
    r4: "Франшиза", r4v: "немає"
  },

  ord: {
    label: "Замовлення", title: "Залишіть заявку на переїзд",
    lead: "Передзвонимо протягом 15 хвилин, домовимось про відеоогляд і зафіксуємо дату. Ваш розрахунок уже підставлено праворуч.",
    name: "Як до вас звертатися", namePh: "Ім’я",
    phone: "Телефон", date: "Бажана дата переїзду",
    note: "Що важливо врахувати", notePh: "Піаніно, акваріум, вузькі сходи…",
    submit: "Відправити заявку",
    demo: "Це демонстраційний проєкт: заявка нікуди не надсилається й ніде не зберігається. Форма показана, щоб продемонструвати верстку й перевірку полів.",
    recap: "Ваш розрахунок",
    rType: "Обʼєкт", rVol: "Обʼєм", rTar: "Тариф", rRig: "Бригада", rKm: "Відстань", rTotal: "Разом"
  },

  ft: {
    about: "Служба переїзду для квартир, будинків і офісів. Київ та вся Україна, власний автопарк і штатні вантажники.",
    h1: "Розділи", h2: "Контакти", addr: "Київ, вул. Прикладна, 1",
    demo: "Демонстраційний проєкт для портфоліо. Компанія «VEZI», ціни, статистика та контакти вигадані. Заявки не надсилаються. Фотографії — Unsplash (вільна ліцензія).",
    rights: "© 2026 VEZI. Демо-проєкт.",
    by: "Дизайн і розробка — фріланс-портфоліо"
  },

  /* --- службові рядки для app.js --- */
  u: {
    m3: "м³", km: "км",
    hour1: "година", hour2: "години", hour5: "годин",
    person1: "вантажник", person2: "вантажники", person5: "вантажників",
    typeFlat: "Квартира", typeHouse: "Будинок", typeOffice: "Офіс",
    tarEconom: "Економ", tarStandard: "Стандарт", tarFull: "Під ключ",
    truckVan: "12 м³", truckMid: "22 м³", truckBig: "40 м³", truckTwo: "2 рейси",
    included: "входить", none: "—",
    perM3: "₴/м³", perLoader: "+450 ₴ за вантажника",
    fromWord: "від",
    sumHint: "{tar} · {vol} м³ · {km} км",
    errName: "Вкажіть, як до вас звертатися",
    errPhone: "Вкажіть номер телефону",
    errDate: "Оберіть дату переїзду",
    okSent: "Заявку прийнято. У демо вона нікуди не йде — так і має бути.",
    freeKm: "перші 20 км безкоштовно"
  }
},

/* ============================== ENGLISH ============================== */
en: {
  a11y: { skip: "Skip to content" },

  nav: {
    calc: "Calculator", services: "Services", tariffs: "Packages",
    how: "How it works", insurance: "Insurance", order: "Book",
    cta: "Get a price"
  },

  hero: {
    label: "Kyiv and all of Ukraine",
    title: "Moving without the stress or the surprise invoice",
    lead: "Work out the cost by the volume of your belongings right now. The price goes into the contract before we start and does not change, even if the move runs long.",
    cta1: "Calculate my move", cta2: "See the packages",
    chip1: "a two-room flat", chip2: "movers", chip3: "from loading to keys"
  },

  stats: {
    s1: "moves in 6 years",
    s2: "finish within the quoted time",
    s3: "charged above the quote",
    s4: "we take bookings"
  },

  calc: {
    label: "Calculator", title: "Priced by the volume of your things",
    lead: "Volume is what drives a move: it decides the van, the crew and the hours. Pick the number of rooms, or set the cubic metres yourself.",
    f1: "What is moving",
    t1: "Apartment", t2: "House", t3: "Office",
    f2: "Number of rooms", f2h: "sets an approximate volume",
    r1: "1 room", r2: "2 rooms", r3: "3 rooms", r4: "4 or more",
    f3: "Volume of belongings",
    f3h: "Not sure about the cubic metres? Leave it as is — we have filled in a typical volume for the number of rooms you chose.",
    f4: "Floors and lift", from: "From", to: "To", floor: "Floor", lift: "Goods lift available",
    f5: "Distance between addresses", f5h: "The first 20 km within the city are free.",
    f6: "Additional services",
    s1: "Packing and materials",
    s2: "Dismantling and reassembling furniture",
    s3: "Goods insurance",
    f7: "Declared value of belongings",
    f8: "Extra crew members",
    f8h: "A base crew is already included — extra hands are for heavy furniture or tight deadlines.",
    res: "Cost of your move",
    truck: "van", crew: "crew", time: "hours of work",
    rowMove: "Transport", rowFloor: "Floors without a lift", rowKm: "Distance",
    rowSvc: "Additional services", rowIns: "Insurance",
    book: "Book at this price",
    note: "This is a preliminary figure. After a free video survey the price is fixed in the contract and does not change."
  },

  svc: {
    label: "Services", title: "We take on everything that breaks or goes missing",
    lead: "Every service can be booked on its own or bundled into a package. The prices below are the same ones the calculator uses.",
    s1: { t: "Packing", d: "Boxes, bubble wrap, stretch film and labelling — all ours. Fragile items get several layers and travel separately." },
    s2: { t: "Furniture assembly", d: "We take it apart at the old place and put it back together at the new one. Fittings go into labelled bags, so nothing is lost." },
    s3: { t: "Goods insurance", d: "A policy covering the full declared value. If we damage something, we pay the market price — with no assessments at your expense.", p: "1.5% of declared value" },
    s4: { t: "Crew and equipment", d: "Trolleys, straps and rigging for safes and pianos. The base crew is included in the price of the move." }
  },

  tar: {
    label: "Packages", title: "Three ways to move",
    lead: "The prices shown match your current calculation. Change the settings in the calculator and these figures update.",
    t1: { b: "You pack", t: "Basic", d: "Van and crew. You pack your own things, we do not dismantle furniture.",
          l1: "A van of the right size", l2: "Base crew of movers", l3: "Straps and trolleys",
          n: "The cheapest option if you have time to pack" },
    t2: { b: "Most popular", t: "Standard", d: "We pack, dismantle and reassemble the furniture. You only say where things go.",
          l1: "Everything in Basic", l2: "Packing and all materials", l3: "Furniture dismantled and reassembled", l4: "A coordinator on the phone all day",
          n: "A one-day move without you lifting anything" },
    t3: { b: "You do nothing", t: "Full service", d: "Everything in Standard plus insurance, unpacking and box removal.",
          l1: "Everything in Standard", l2: "Goods insurance", l3: "Unpacking at the new address", l4: "Boxes and waste taken away",
          n: "You walk into a home that is already set up" }
  },

  how: {
    label: "Process", title: "How a move goes",
    h1: { t: "Video survey", d: "You show us your things over a video call — ten minutes. We confirm the volume and fix the price in the contract." },
    h2: { t: "Packing", d: "We arrive the day before or on the morning of the move. Every box is labelled with its room." },
    h3: { t: "Transport", d: "The van is sealed and the route is visible in the app. A coordinator stays reachable throughout." },
    h4: { t: "Setting up", d: "We carry everything in, reassemble the furniture and place it to your plan. The boxes leave with us." }
  },

  ins: {
    label: "Insurance",
    title: "If something breaks, that is our problem, not yours",
    lead: "The policy covers the full declared value of your belongings. Compensation is at the market price of the item, with no assessments at your expense and no deduction for wear.",
    r1: "Policy cost", r2: "Maximum cover",
    r3: "Payout time", r3v: "up to 10 days",
    r4: "Excess", r4v: "none"
  },

  ord: {
    label: "Booking", title: "Request your move",
    lead: "We call back within 15 minutes, arrange the video survey and lock in the date. Your calculation is already filled in on the right.",
    name: "What should we call you", namePh: "Name",
    phone: "Phone", date: "Preferred moving date",
    note: "Anything we should know", notePh: "Piano, aquarium, narrow stairs…",
    submit: "Send request",
    demo: "This is a demo project: the request is not sent anywhere and is not stored. The form is here to show the layout and field validation.",
    recap: "Your calculation",
    rType: "Property", rVol: "Volume", rTar: "Package", rRig: "Crew", rKm: "Distance", rTotal: "Total"
  },

  ft: {
    about: "A moving company for apartments, houses and offices. Kyiv and all of Ukraine, with our own vans and in-house crews.",
    h1: "Sections", h2: "Contact", addr: "1 Prykladna St, Kyiv",
    demo: "Demo project for a freelance portfolio. The company VEZI, its prices, statistics and contact details are fictional. Requests are not sent. Photography: Unsplash (free licence).",
    rights: "© 2026 VEZI. Demo project.",
    by: "Design and development — freelance portfolio"
  },

  u: {
    m3: "m³", km: "km",
    hour1: "hour", hour2: "hours", hour5: "hours",
    person1: "mover", person2: "movers", person5: "movers",
    typeFlat: "Apartment", typeHouse: "House", typeOffice: "Office",
    tarEconom: "Basic", tarStandard: "Standard", tarFull: "Full service",
    truckVan: "12 m³", truckMid: "22 m³", truckBig: "40 m³", truckTwo: "2 trips",
    included: "included", none: "—",
    perM3: "$/m³", perLoader: "+$14 per mover",
    fromWord: "from",
    sumHint: "{tar} · {vol} m³ · {km} km",
    errName: "Please tell us what to call you",
    errPhone: "Please enter a phone number",
    errDate: "Please choose a moving date",
    okSent: "Request received. In this demo it goes nowhere — that is intentional.",
    freeKm: "first 20 km free"
  }
}

};
