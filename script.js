const STORAGE_KEY_STATE = "navigator_spb_state_v1";
const STORAGE_KEY_THEME = "navigator_spb_theme_v1";

const SUBJECTS = [
  "Математика",
  "Информатика",
  "Русский язык",
  "Физика",
  "Обществознание",
  "Английский язык",
  "История",
  "Химия"
];

const PRESETS = {
  it: {
    scores: { "Математика": 90, "Информатика": 94, "Русский язык": 88 },
    bonus: 5
  },
  eng: {
    scores: { "Математика": 78, "Физика": 80, "Русский язык": 77 },
    bonus: 3
  },
  econ: {
    scores: { "Математика": 84, "Обществознание": 88, "Русский язык": 90 },
    bonus: 5
  },
  hum: {
    scores: { "Английский язык": 90, "Обществознание": 86, "Русский язык": 92, "История": 84 },
    bonus: 4
  },
  reset: {
    scores: {},
    bonus: 0
  }
};

const UNI_COLORS = {
  "ИТМО": "var(--text-primary)",
  "СПбГУ": "var(--text-primary)",
  "Политех (СПбПУ)": "var(--text-secondary)",
  "СПбГЭТУ «ЛЭТИ»": "var(--text-secondary)",
  "ГУАП": "var(--text-muted)",
  "НИУ ВШЭ — СПб": "var(--text-primary)",
  "СПбГЭУ": "var(--text-secondary)",
  "Горный университет": "var(--text-muted)",
  "ВОЕНМЕХ": "var(--text-primary)",
  "СПбГТИ(ТУ)": "var(--text-secondary)"
};

const UNIVERSITIES = [
  {
    id: "ИТМО",
    fullName: "Университет ИТМО",
    founded: "1900",
    metro: "м. Горьковская • Кронверкский пр., 49",
    focus: "IT и инженерия",
    image: "images/itmo.webp",
    site: "https://abit.itmo.ru",
    description: "Один из самых крутых IT-вузов страны, студенты которого не раз выигрывали чемпионаты мира по программированию. Здесь сильные направления по разработке, нейросетям и кибербезопасности, много практики и живая студенческая движуха."
  },
  {
    id: "СПбГУ",
    fullName: "Санкт-Петербургский государственный университет",
    founded: "1724",
    metro: "м. Василеостровская • Университетская наб., 7–9",
    focus: "Классический",
    image: "images/spbgu.jpg",
    site: "https://abiturient.spbu.ru",
    description: "Самый старый и известный классический университет города с историческим зданием на Васильевском острове. Здесь есть почти всё: сильная математика, программирование, химия, экономика, языки и история."
  },
  {
    id: "Политех (СПбПУ)",
    fullName: "Политехнический университет Петра Великого (СПбПУ)",
    founded: "1899",
    metro: "м. Политехническая • ул. Политехническая, 29",
    focus: "IT и инженерия",
    image: "images/polytech.jpg",
    site: "https://enroll.spbstu.ru",
    description: "Огромный технический вуз со своим красивым парком и главным корпусом-дворцом. Отлично подойдёт тем, кто хочет заниматься программированием, роботами, энергетикой или инженерией."
  },
  {
    id: "СПбГЭТУ «ЛЭТИ»",
    fullName: "Электротехнический университет «ЛЭТИ»",
    founded: "1886",
    metro: "м. Петроградская • ул. Профессора Попова, 5",
    focus: "IT и инженерия",
    image: "images/leti.webp",
    site: "https://etu.ru/ru/abiturientam/",
    description: "Вуз на Петроградской стороне, где когда-то работал изобретатель радио Александр Попов. Сейчас здесь учат создавать микросхемы, электронику, умную технику и программное обеспечение."
  },
  {
    id: "ГУАП",
    fullName: "Университет аэрокосмического приборостроения (ГУАП)",
    founded: "1941",
    metro: "м. Московская / Адмиралтейская • ул. Большая Морская, 67",
    focus: "IT и инженерия",
    image: "images/guap.jpg",
    site: "https://priem.guap.ru",
    description: "Вуз для тех, кому интересны IT, авиация, беспилотники и космические технологии. Учит программистов и инженеров работать с бортовыми системами, навигацией и сетями."
  },
  {
    id: "НИУ ВШЭ — СПб",
    fullName: "Питерская Вышка (НИУ ВШЭ — Санкт-Петербург)",
    founded: "1998",
    metro: "м. Приморская / Чкаловская • Кожевенная линия, 54",
    focus: "Экономика",
    image: "images/hse.jpg",
    site: "https://spb.hse.ru/ba/",
    description: "Современный университет с новым кампусом и удобной системой обучения: можно выбирать дополнительные курсы под свои интересы. Силён в экономике, анализе данных, нейросетях и бизнесе."
  },
  {
    id: "СПбГЭУ",
    fullName: "Санкт-Петербургский экономический университет (СПбГЭУ)",
    founded: "1930",
    metro: "м. Садовая / Гостиный двор • наб. канала Грибоедова, 30–32",
    focus: "Экономика",
    image: "images/unecon.jpg",
    site: "https://priem.unecon.ru",
    description: "Главный экономический вуз города — его корпус со знаменитыми грифонами стоит прямо в центре Петербурга. Готовит специалистов по финансам, управлению, маркетингу и логистике."
  },
  {
    id: "Горный университет",
    fullName: "Санкт-Петербургский горный университет",
    founded: "1773",
    metro: "м. Горный институт • 21-я линия В.О., 2",
    focus: "Классический",
    image: "images/gorny.jpg",
    site: "https://priem.spmi.ru",
    description: "Первый технический вуз России со знаменитыми белыми колоннами на набережной Невы. Сильная подготовка инженеров, химиков и специалистов по нефти, газу и новым материалам."
  },
  {
    id: "ВОЕНМЕХ",
    fullName: "БГТУ «ВОЕНМЕХ» им. Д. Ф. Устинова",
    founded: "1932",
    metro: "м. Технологический институт • ул. 1-я Красноармейская, 1",
    focus: "IT и инженерия",
    image: "images/voenmeh.jpg",
    site: "https://priem.voenmeh.ru",
    description: "Известный инженерный вуз в центре города. Готовит специалистов по ракетостроению, робототехнике, программированию и системам управления — многие выпускники сразу идут работать на крупные заводы и в КБ."
  },
  {
    id: "СПбГТИ(ТУ)",
    fullName: "Технологический институт (СПбГТИ(ТУ))",
    founded: "1828",
    metro: "м. Технологический институт • Московский пр., 26",
    focus: "IT и инженерия",
    image: "images/spbgti.jpg",
    site: "https://technolog.edu.ru/abiturientu",
    description: "Знаменитая «Техноложка» прямо у метро Технологический институт. Главный центр по химии, биотехнологиям и созданию новых материалов, а ещё здесь сильная автоматизация и IT для производств."
  }
];

// Демонстрационная база программ вузов СПб (ориентировочные данные для учебного проекта)
const PROGRAMS = [
  {
    university: "ИТМО",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 60, "Информатика": 65, "Русский язык": 60 },
    passing: { year: 2025, score: 290, source: "https://abit.itmo.ru" },
    budgetPlaces: 120,
    paidPerYear: 460000,
    description: "Учат с нуля придумывать, писать и запускать крупные сайты, мобильные приложения и сервисы, которыми пользуются миллионы людей.",
    careers: "программист, мобильный разработчик, тестировщик, руководитель IT-команды."
  },
  {
    university: "ИТМО",
    code: "01.03.02",
    program: "Прикладная математика и информатика",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 65, "Информатика": 65, "Русский язык": 60 },
    passing: { year: 2025, score: 294, source: "https://abit.itmo.ru" },
    budgetPlaces: 95,
    paidPerYear: 480000,
    description: "Очень много математики и алгоритмов: здесь учат писать нейросети, решать сложные олимпиадные задачи и делать быстрый код.",
    careers: "ML-инженер (создаёт ИИ), специалист по данным, разработчик алгоритмов."
  },
  {
    university: "ИТМО",
    code: "10.03.01",
    program: "Информационная безопасность",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 55, "Информатика": 60, "Русский язык": 55 },
    passing: { year: 2025, score: 274, source: "https://abit.itmo.ru" },
    budgetPlaces: 80,
    paidPerYear: 410000,
    description: "Учат находить дыры в защите сайтов и программ, шифровать данные и защищать компании от хакеров.",
    careers: "специалист по кибербезопасности, «белый» хакер (пентестер), аналитик защиты сетей."
  },
  {
    university: "СПбГУ",
    code: "01.03.02",
    program: "Прикладная математика и информатика",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 65, "Информатика": 65, "Русский язык": 65 },
    passing: { year: 2025, score: 282, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 110,
    paidPerYear: 440000,
    description: "Глубокая фундаментальная математика плюс программирование: учат строить компьютерные модели сложных процессов и работать с ИИ.",
    careers: "разработчик, аналитик данных, исследователь в области ИИ и математики."
  },
  {
    university: "НИУ ВШЭ — СПб",
    code: "01.03.02",
    program: "Прикладной анализ данных и искусственный интеллект",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 65, "Информатика": 65, "Русский язык": 60 },
    passing: { year: 2025, score: 286, source: "https://spb.hse.ru/ba/" },
    budgetPlaces: 60,
    paidPerYear: 520000,
    description: "Учат работать с огромными базами данных, обучать нейросети и делать IT-проекты для бизнеса на русском и английском языках.",
    careers: "Data Scientist, аналитик в IT-компаниях, разработчик систем ИИ."
  },
  {
    university: "Политех (СПбПУ)",
    code: "09.03.01",
    program: "Информатика и вычислительная техника",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 50, "Информатика": 55, "Русский язык": 50 },
    passing: { year: 2025, score: 256, source: "https://enroll.spbstu.ru" },
    budgetPlaces: 150,
    paidPerYear: 310000,
    description: "Изучают не только языки программирования, но и как устроено «железо»: процессоры, серверы, сети и облачные технологии.",
    careers: "системный программист, инженер по сетям и серверам, разработчик софта."
  },
  {
    university: "СПбГЭТУ «ЛЭТИ»",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 50, "Информатика": 55, "Русский язык": 50 },
    passing: { year: 2025, score: 264, source: "https://etu.ru/ru/abiturientam/" },
    budgetPlaces: 105,
    paidPerYear: 300000,
    description: "Практика создания программ от идеи до готового продукта: веб-сайты, мобильные приложения и софт для электронных приборов.",
    careers: "веб-разработчик, программист, инженер-тестировщик, IT-архитектор."
  },
  {
    university: "ГУАП",
    code: "09.03.02",
    program: "Информационные системы и технологии",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 232, source: "https://priem.guap.ru" },
    budgetPlaces: 140,
    paidPerYear: 270000,
    description: "Учат создавать IT-системы для компаний, работать с базами данных, сайтами и подключать умные устройства к интернету.",
    careers: "разработчик IT-систем, специалист по базам данных, системный аналитик."
  },
  {
    university: "Политех (СПбПУ)",
    code: "14.03.01",
    program: "Ядерная энергетика и теплофизика",
    type: "Технические",
    required: ["Математика", "Физика", "Русский язык"],
    minScores: { "Математика": 50, "Физика": 50, "Русский язык": 50 },
    passing: { year: 2025, score: 218, source: "https://enroll.spbstu.ru" },
    budgetPlaces: 90,
    paidPerYear: 280000,
    description: "Физика тепла и атома: как работают атомные электростанции, турбины и откуда города получают электричество и тепло.",
    careers: "инженер на АЭС и ТЭЦ, проектировщик энергетических систем, физик-энергетик."
  },
  {
    university: "СПбГЭТУ «ЛЭТИ»",
    code: "11.03.04",
    program: "Электроника и наноэлектроника",
    type: "Технические",
    required: ["Математика", "Физика", "Русский язык"],
    minScores: { "Математика": 45, "Физика": 48, "Русский язык": 45 },
    passing: { year: 2025, score: 224, source: "https://etu.ru/ru/abiturientam/" },
    budgetPlaces: 130,
    paidPerYear: 265000,
    description: "Изучают, из чего сделаны чипы, процессоры, экраны смартфонов, солнечные батареи и лазеры — и как их проектировать.",
    careers: "инженер-электронщик, разработчик микросхем и деталей для гаджетов."
  },
  {
    university: "ГУАП",
    code: "24.03.02",
    program: "Системы управления движением и навигация",
    type: "Технические",
    required: ["Математика", "Физика", "Русский язык"],
    minScores: { "Математика": 42, "Физика": 45, "Русский язык": 42 },
    passing: { year: 2025, score: 208, source: "https://priem.guap.ru" },
    budgetPlaces: 75,
    paidPerYear: 260000,
    description: "Как самолёты, ракеты, дроны и корабли понимают, где находятся и куда лететь: датчики, гироскопы и автопилоты.",
    careers: "инженер по авиаприборам и дронам, разработчик систем навигации."
  },
  {
    university: "Горный университет",
    code: "18.03.01",
    program: "Химическая технология",
    type: "Естественнонаучные",
    required: ["Математика", "Химия", "Русский язык"],
    minScores: { "Математика": 50, "Химия": 55, "Русский язык": 50 },
    passing: { year: 2025, score: 242, source: "https://priem.spmi.ru" },
    budgetPlaces: 100,
    paidPerYear: 295000,
    description: "Как из нефти, газа и природного сырья делают топливо, пластик, удобрения и прочные материалы без вреда для природы.",
    careers: "инженер-технолог в нефтегазовой компании, химик на производстве, эколог."
  },
  {
    university: "СПбГУ",
    code: "04.03.01",
    program: "Химия",
    type: "Естественнонаучные",
    required: ["Химия", "Математика", "Русский язык"],
    minScores: { "Химия": 60, "Математика": 55, "Русский язык": 60 },
    passing: { year: 2025, score: 262, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 65,
    paidPerYear: 360000,
    description: "Классическая наука о веществах: много работы в современных лабораториях, синтез новых соединений и лекарств.",
    careers: "учёный-химик, лаборант-исследователь, разработчик лекарств и материалов."
  },
  {
    university: "СПбГУ",
    code: "38.03.01",
    program: "Экономика",
    type: "Экономические",
    required: ["Математика", "Обществознание", "Русский язык"],
    minScores: { "Математика": 60, "Обществознание": 65, "Русский язык": 65 },
    passing: { year: 2025, score: 278, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 70,
    paidPerYear: 410000,
    description: "Разбирают, как устроены деньги, банки, налоги, рынки и почему одни компании и страны богатеют, а другие — нет.",
    careers: "экономист, финансовый аналитик, специалист в банке или крупной компании."
  },
  {
    university: "НИУ ВШЭ — СПб",
    code: "38.03.01",
    program: "Экономика",
    type: "Экономические",
    required: ["Математика", "Обществознание", "Русский язык"],
    minScores: { "Математика": 60, "Обществознание": 60, "Русский язык": 60 },
    passing: { year: 2025, score: 281, source: "https://spb.hse.ru/ba/" },
    budgetPlaces: 55,
    paidPerYear: 510000,
    description: "Экономика с сильным уклоном в математику и расчёты: учат оценивать риски, считать бюджеты и анализировать бизнес.",
    careers: "финансовый аналитик, бизнес-аналитик, консультант, инвестор."
  },
  {
    university: "СПбГЭУ",
    code: "38.03.02",
    program: "Менеджмент",
    type: "Экономические",
    required: ["Математика", "Обществознание", "Русский язык"],
    minScores: { "Математика": 45, "Обществознание": 50, "Русский язык": 50 },
    passing: { year: 2025, score: 248, source: "https://priem.unecon.ru" },
    budgetPlaces: 85,
    paidPerYear: 290000,
    description: "Учат организовывать работу команды, запускать проекты, продвигать товары, выстраивать продажи и доставку.",
    careers: "менеджер проектов, маркетолог, руководитель отдела, предприниматель."
  },
  {
    university: "СПбГУ",
    code: "45.03.02",
    program: "Лингвистика",
    type: "Гуманитарные",
    required: ["Английский язык", "Обществознание", "Русский язык"],
    minScores: { "Английский язык": 65, "Обществознание": 60, "Русский язык": 65 },
    passing: { year: 2025, score: 284, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 45,
    paidPerYear: 390000,
    description: "Глубокое изучение иностранных языков, устных и письменных переводов, а также того, как устроена речь и общение.",
    careers: "переводчик, преподаватель языков, специалист в международных компаниях."
  },
  {
    university: "СПбГУ",
    code: "46.03.01",
    program: "История",
    type: "Гуманитарные",
    required: ["История", "Обществознание", "Русский язык"],
    minScores: { "История": 55, "Обществознание": 55, "Русский язык": 60 },
    passing: { year: 2025, score: 266, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 60,
    paidPerYear: 330000,
    description: "Изучают историю России и разных стран по старинным документам и источникам, учатся проверять факты и работать в архивах.",
    careers: "историк, сотрудник музея или архива, журналист, преподаватель."
  },
  {
    university: "ВОЕНМЕХ",
    code: "09.03.01",
    program: "Информатика и вычислительная техника",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 238, source: "https://priem.voenmeh.ru" },
    budgetPlaces: 95,
    paidPerYear: 255000,
    description: "Программирование компьютеров и микроконтроллеров, настройка сетей и разработка программ для инженерных приборов.",
    careers: "программист, разработчик встроенных систем, системный администратор."
  },
  {
    university: "ВОЕНМЕХ",
    code: "15.03.06",
    program: "Мехатроника и робототехника",
    type: "Технические",
    required: ["Математика", "Физика", "Русский язык"],
    minScores: { "Математика": 42, "Физика": 45, "Русский язык": 42 },
    passing: { year: 2025, score: 216, source: "https://priem.voenmeh.ru" },
    budgetPlaces: 70,
    paidPerYear: 245000,
    description: "Сочетание механики, электроники и кода: учат собирать роботов, подключать датчики и писать программы для их движения.",
    careers: "инженер-робототехник, конструктор автоматических линий и дронов."
  },
  {
    university: "ВОЕНМЕХ",
    code: "27.03.04",
    program: "Управление в технических системах",
    type: "Технические",
    required: ["Математика", "Физика", "Русский язык"],
    minScores: { "Математика": 42, "Физика": 45, "Русский язык": 42 },
    passing: { year: 2025, score: 212, source: "https://priem.voenmeh.ru" },
    budgetPlaces: 65,
    paidPerYear: 240000,
    description: "Учат делать автоматику, которая сама управляет сложными машинами, ракетами, станками и кораблями без ошибок.",
    careers: "инженер по автоматизации, разработчик систем управления техникой."
  },
  {
    university: "СПбГТИ(ТУ)",
    code: "18.03.01",
    program: "Химическая технология",
    type: "Естественнонаучные",
    required: ["Математика", "Химия", "Русский язык"],
    minScores: { "Математика": 45, "Химия": 48, "Русский язык": 45 },
    passing: { year: 2025, score: 226, source: "https://technolog.edu.ru/abiturientu" },
    budgetPlaces: 140,
    paidPerYear: 245000,
    description: "Учат получать пластики, лекарства, краски, прочные композиты и управлять химическими процессами на заводах.",
    careers: "инженер-химик, технолог в фармацевтике или на химическом заводе."
  },
  {
    university: "СПбГТИ(ТУ)",
    code: "19.03.01",
    program: "Биотехнология",
    type: "Естественнонаучные",
    required: ["Математика", "Химия", "Русский язык"],
    minScores: { "Математика": 45, "Химия": 48, "Русский язык": 45 },
    passing: { year: 2025, score: 234, source: "https://technolog.edu.ru/abiturientu" },
    budgetPlaces: 75,
    paidPerYear: 255000,
    description: "Как с помощью бактерий, дрожжей и клеток создают лекарства, витамины, вакцины и современные продукты питания.",
    careers: "биотехнолог, специалист в фармкомпаниях, пищевой и биоиндустрии."
  },
  {
    university: "СПбГТИ(ТУ)",
    code: "09.03.01",
    program: "Информатика и вычислительная техника",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 239, source: "https://technolog.edu.ru/abiturientu" },
    budgetPlaces: 75,
    paidPerYear: 250000,
    description: "Программирование, компьютерные сети и автоматизация заводов: как с помощью кода управлять оборудованием и данными.",
    careers: "программист, инженер по автоматизации, сетевой специалист."
  },
  {
    university: "СПбГТИ(ТУ)",
    code: "09.03.02",
    program: "Информационные системы и технологии",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 242, source: "https://technolog.edu.ru/abiturientu" },
    budgetPlaces: 80,
    paidPerYear: 250000,
    description: "Создание программ, баз данных и компьютерных моделей, которые помогают управлять целыми заводами и лабораториями.",
    careers: "разработчик IT-систем, специалист по базам данных и цифровым производствам."
  },
  {
    university: "ИТМО",
    code: "09.03.02",
    program: "Информационные системы и технологии",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 55, "Информатика": 60, "Русский язык": 55 },
    passing: { year: 2025, score: 284, source: "https://abit.itmo.ru" },
    budgetPlaces: 115,
    paidPerYear: 440000,
    description: "Веб-сервисы, компьютерная графика, дизайн интерфейсов и разработка приложений с упором на практику и стартапы.",
    careers: "frontend/backend-разработчик, дизайнер интерфейсов (UX/UI), геймдев-программист."
  },
  {
    university: "СПбГУ",
    code: "02.03.03",
    program: "Математическое обеспечение и администрирование информационных систем",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 60, "Информатика": 60, "Русский язык": 60 },
    passing: { year: 2025, score: 278, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 75,
    paidPerYear: 420000,
    description: "Учат глубоко понимать, как работают операционные системы, базы данных, сети и сложный код на C++, Java и Python.",
    careers: "системный программист, администратор баз данных, разработчик бэкенда."
  },
  {
    university: "СПбГУ",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 60, "Информатика": 65, "Русский язык": 60 },
    passing: { year: 2025, score: 285, source: "https://abiturient.spbu.ru" },
    budgetPlaces: 65,
    paidPerYear: 430000,
    description: "Много командной разработки: учат проектировать архитектуру больших программ, тестировать код и выпускать готовые продукты.",
    careers: "software-инженер, разработчик приложений, QA-инженер, тимлид."
  },
  {
    university: "Политех (СПбПУ)",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 55, "Информатика": 58, "Русский язык": 50 },
    passing: { year: 2025, score: 272, source: "https://enroll.spbstu.ru" },
    budgetPlaces: 110,
    paidPerYear: 330000,
    description: "Практика создания мобильных приложений, веб-платформ и серверного кода, работа в команде по правилам IT-компаний.",
    careers: "программист Python/Java/JS, мобильный разработчик, DevOps-инженер."
  },
  {
    university: "Политех (СПбПУ)",
    code: "02.03.02",
    program: "Фундаментальная информатика и информационные технологии",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 55, "Информатика": 58, "Русский язык": 50 },
    passing: { year: 2025, score: 268, source: "https://enroll.spbstu.ru" },
    budgetPlaces: 85,
    paidPerYear: 320000,
    description: "Сильная база по алгоритмам, C++/Python, компьютерному зрению и анализу больших объёмов данных.",
    careers: "разработчик алгоритмов, специалист по анализу данных, инженер компьютерного зрения."
  },
  {
    university: "Политех (СПбПУ)",
    code: "10.03.01",
    program: "Информационная безопасность",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 50, "Информатика": 55, "Русский язык": 50 },
    passing: { year: 2025, score: 254, source: "https://enroll.spbstu.ru" },
    budgetPlaces: 95,
    paidPerYear: 300000,
    description: "Учат защищать серверы, базы данных и локальные сети компаний, расследовать кибератаки и проверять код на уязвимости.",
    careers: "специалист по защите информации, инженер сетевой безопасности."
  },
  {
    university: "СПбГЭТУ «ЛЭТИ»",
    code: "09.03.01",
    program: "Информатика и вычислительная техника",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 50, "Информатика": 55, "Русский язык": 50 },
    passing: { year: 2025, score: 258, source: "https://etu.ru/ru/abiturientam/" },
    budgetPlaces: 125,
    paidPerYear: 295000,
    description: "Учат писать быстрый код на C/C++ и Python, разбираться в устройстве компьютеров, сетей и микроконтроллеров.",
    careers: "системный программист, разработчик прошивок и сетевых решений."
  },
  {
    university: "ГУАП",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 244, source: "https://priem.guap.ru" },
    budgetPlaces: 85,
    paidPerYear: 275000,
    description: "Разработка веб-приложений, игр и программ для умной техники — от проектирования интерфейса до тестирования готовой игры или сервиса.",
    careers: "разработчик игр и приложений, веб-программист, тестировщик ПО."
  },
  {
    university: "ГУАП",
    code: "10.03.01",
    program: "Информационная безопасность",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 236, source: "https://priem.guap.ru" },
    budgetPlaces: 90,
    paidPerYear: 270000,
    description: "Защита программ, сайтов и корпоративных сетей от взлома и утечек, работа с шифрованием и антивирусными системами.",
    careers: "специалист по информационной безопасности, аудитор защиты IT-систем."
  },
  {
    university: "СПбГЭУ",
    code: "09.03.03",
    program: "Прикладная информатика",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 246, source: "https://priem.unecon.ru" },
    budgetPlaces: 55,
    paidPerYear: 295000,
    description: "Программирование для бизнеса и банков: создание онлайн-магазинов, ботов, систем учёта и аналитики продаж.",
    careers: "бизнес-аналитик в IT, веб-разработчик, программист 1С/CRM и финтеха."
  },
  {
    university: "ВОЕНМЕХ",
    code: "09.03.04",
    program: "Программная инженерия",
    type: "Технические",
    required: ["Математика", "Информатика", "Русский язык"],
    minScores: { "Математика": 45, "Информатика": 50, "Русский язык": 45 },
    passing: { year: 2025, score: 242, source: "https://priem.voenmeh.ru" },
    budgetPlaces: 65,
    paidPerYear: 260000,
    description: "Создание надёжных компьютерных программ, 3D-тренажёров и систем управления для современной техники и IT-компаний.",
    careers: "программист C++/C#, разработчик 3D-приложений, инженер по тестированию."
  }
];

/* ==================== SHARED UTILITIES ==================== */
function formatMoney(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽/год";
}

function getUniColor(university) {
  return UNI_COLORS[university] || "var(--text-primary)";
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.scores === "object") {
        return {
          scores: parsed.scores,
          bonus: Math.min(10, Math.max(0, Number(parsed.bonus) || 0))
        };
      }
    }
  } catch {
    // Ignore malformed storage
  }
  // Default starter preset on first visit so UI looks alive immediately
  return {
    scores: { ...PRESETS.it.scores },
    bonus: PRESETS.it.bonus
  };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function evaluateProgram(program, scores, bonus) {
  const chosen = Object.keys(scores);
  const hasAll = program.required.every(req => chosen.includes(req));
  if (!hasAll) return null;

  const examSum = program.required.reduce((acc, subj) => acc + scores[subj], 0);
  const totalWithBonus = examSum + bonus;
  const failedMins = program.required.filter(subj => scores[subj] < program.minScores[subj]);
  const delta = totalWithBonus - program.passing.score;

  let statusKey = "ok";
  let statusText = "Высокие шансы";
  let priority = 3;

  if (failedMins.length > 0) {
    statusKey = "bad";
    statusText = `Не пройден порог: ${failedMins.map(s => `${s} < ${program.minScores[s]}`).join(", ")}`;
    priority = 0;
  } else if (delta >= 0) {
    statusKey = "ok";
    statusText = "Высокие шансы";
    priority = 3;
  } else if (delta >= -15) {
    statusKey = "warn";
    statusText = "Пограничный балл";
    priority = 2;
  } else {
    statusKey = "bad";
    statusText = "Низкие шансы";
    priority = 1;
  }

  return {
    examSum,
    totalWithBonus,
    failedMins,
    delta,
    statusKey,
    statusText,
    priority
  };
}

function populateUniSelect(selectEl) {
  if (!selectEl) return;
  const universities = [...new Set(PROGRAMS.map(p => p.university))].sort((a, b) =>
    a.localeCompare(b, "ru")
  );
  universities.forEach(uni => {
    const opt = document.createElement("option");
    opt.value = uni;
    opt.textContent = uni;
    selectEl.appendChild(opt);
  });
}

/* ==================== THEME SWITCHER ==================== */
function initTheme() {
  const btn = document.getElementById("themeToggle");
  const sunSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (btn) {
      btn.innerHTML = theme === "light" ? moonSvg : sunSvg;
    }
  }

  let saved = "dark";
  try {
    saved = localStorage.getItem(STORAGE_KEY_THEME) || "dark";
  } catch {
    saved = "dark";
  }
  applyTheme(saved);

  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY_THEME, next);
      } catch {
        // Ignore
      }
    });
  }
}

/* ==================== CALCULATOR PAGE ==================== */
function initCalculator() {
  const subjectsDiv = document.getElementById("subjects");
  const resultsDiv = document.getElementById("results");
  const resultsStatsDiv = document.getElementById("resultsStats");
  const totalSpan = document.getElementById("total");
  const bonusSlider = document.getElementById("bonusSlider");
  const bonusValue = document.getElementById("bonusValue");
  const uniSelect = document.getElementById("calcUniFilter");
  const sortSelect = document.getElementById("calcSort");
  const statusPills = document.getElementById("statusFilterPills");

  if (!subjectsDiv || !resultsDiv) return;

  populateUniSelect(uniSelect);

  let state = loadState();
  let statusFilter = "all";

  // Build subject rows
  const rowRefs = [];
  SUBJECTS.forEach((subj, i) => {
    const isChecked = Object.prototype.hasOwnProperty.call(state.scores, subj);
    const val = isChecked ? state.scores[subj] : 75;

    const row = document.createElement("div");
    row.className = `subject-item${isChecked ? " active" : ""}`;
    row.innerHTML = `
      <div class="subject-top">
        <label class="subject-check" for="chk_${i}">
          <input type="checkbox" id="chk_${i}" ${isChecked ? "checked" : ""}>
          <span class="subject-name">${subj}</span>
        </label>
        <input type="number" inputmode="numeric" class="score-input" id="val_${i}" min="0" max="100" value="${val}" ${isChecked ? "" : "disabled"} aria-label="Баллы: ${subj}">
      </div>
      <div class="slider-wrap">
        <input type="range" class="score-slider" id="rng_${i}" min="0" max="100" value="${val}" style="--pct: ${val}%" aria-label="Слайдер баллов: ${subj}">
      </div>
    `;
    subjectsDiv.appendChild(row);

    const chk = row.querySelector(`#chk_${i}`);
    const num = row.querySelector(`#val_${i}`);
    const rng = row.querySelector(`#rng_${i}`);

    function syncValue(raw) {
      let clean = parseInt(raw, 10);
      if (Number.isNaN(clean)) clean = 0;
      clean = Math.min(100, Math.max(0, clean));
      num.value = clean;
      rng.value = clean;
      rng.style.setProperty("--pct", `${clean}%`);
      if (chk.checked) {
        state.scores[subj] = clean;
        saveState(state);
        renderCalculator();
      }
    }

    chk.addEventListener("change", () => {
      num.disabled = !chk.checked;
      row.classList.toggle("active", chk.checked);
      if (chk.checked) {
        state.scores[subj] = Math.min(100, Math.max(0, parseInt(num.value, 10) || 0));
      } else {
        delete state.scores[subj];
      }
      saveState(state);
      renderCalculator();
    });

    num.addEventListener("input", () => syncValue(num.value));
    rng.addEventListener("input", () => syncValue(rng.value));

    rowRefs.push({ subj, row, chk, num, rng });
  });

  // Bonus slider setup
  function syncBonusUI(val) {
    bonusSlider.value = val;
    bonusSlider.style.setProperty("--pct", `${(val / 10) * 100}%`);
    bonusValue.textContent = `+${val} б.`;
  }
  syncBonusUI(state.bonus);

  bonusSlider.addEventListener("input", () => {
    state.bonus = Math.min(10, Math.max(0, parseInt(bonusSlider.value, 10) || 0));
    syncBonusUI(state.bonus);
    saveState(state);
    renderCalculator();
  });

  // Presets
  document.querySelectorAll(".preset-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      state = {
        scores: { ...preset.scores },
        bonus: preset.bonus
      };
      rowRefs.forEach(({ subj, row, chk, num, rng }) => {
        const has = Object.prototype.hasOwnProperty.call(state.scores, subj);
        const val = has ? state.scores[subj] : 75;
        chk.checked = has;
        num.disabled = !has;
        num.value = val;
        rng.value = val;
        rng.style.setProperty("--pct", `${val}%`);
        row.classList.toggle("active", has);
      });
      syncBonusUI(state.bonus);
      saveState(state);
      renderCalculator();
    });
  });

  // Filters & sort listeners
  if (statusPills) {
    statusPills.querySelectorAll(".filter-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        statusPills.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        statusFilter = pill.dataset.status;
        renderCalculator();
      });
    });
  }

  if (uniSelect) uniSelect.addEventListener("change", renderCalculator);
  if (sortSelect) sortSelect.addEventListener("change", renderCalculator);

  function renderStats(items) {
    if (!resultsStatsDiv) return;
    const totalCount = items.length;
    const okCount = items.filter(x => x.eval.statusKey === "ok").length;
    const warnCount = items.filter(x => x.eval.statusKey === "warn").length;
    const badCount = items.filter(x => x.eval.statusKey === "bad").length;

    resultsStatsDiv.innerHTML = `
      <div class="stat-mini">
        <div class="stat-mini-val">${totalCount}</div>
        <div class="stat-mini-lbl">Доступно программ</div>
      </div>
      <div class="stat-mini ok">
        <div class="stat-mini-val">${okCount}</div>
        <div class="stat-mini-lbl">Высокие шансы</div>
      </div>
      <div class="stat-mini warn">
        <div class="stat-mini-val">${warnCount}</div>
        <div class="stat-mini-lbl">Пограничный балл</div>
      </div>
      <div class="stat-mini bad">
        <div class="stat-mini-val">${badCount}</div>
        <div class="stat-mini-lbl">Не хватает / порог</div>
      </div>
    `;
  }

  function renderCalculator() {
    const chosen = Object.keys(state.scores);
    const rawSum = chosen.reduce((acc, s) => acc + state.scores[s], 0);
    totalSpan.textContent = chosen.length > 0 ? rawSum + state.bonus : 0;

    if (chosen.length < 3) {
      renderStats([]);
      resultsDiv.innerHTML = `
        <div class="panel empty-state">
          <div class="empty-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </div>
          <h3>Выберите минимум 3 предмета ЕГЭ</h3>
          <p>Отметь экзамены слева или выбери готовую подборку сверху, чтобы увидеть подходящие специальности.</p>
        </div>
      `;
      return;
    }

    const evaluatedAll = PROGRAMS
      .map(p => ({ program: p, eval: evaluateProgram(p, state.scores, state.bonus) }))
      .filter(x => x.eval !== null);

    renderStats(evaluatedAll);

    if (evaluatedAll.length === 0) {
      resultsDiv.innerHTML = `
        <div class="panel empty-state">
          <div class="empty-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <h3>Подходящих комбинаций не найдено</h3>
          <p>Для выбранного набора экзаменов в базе пока нет направлений. Попробуйте добавить профильный предмет или посмотреть весь каталог.</p>
        </div>
      `;
      return;
    }

    const selectedUni = uniSelect ? uniSelect.value : "all";
    const sortBy = sortSelect ? sortSelect.value : "chance";

    let filtered = evaluatedAll.filter(x => {
      const matchUni = selectedUni === "all" || x.program.university === selectedUni;
      const matchStatus = statusFilter === "all" || x.eval.statusKey === statusFilter;
      return matchUni && matchStatus;
    });

    filtered.sort((a, b) => {
      if (sortBy === "passing-desc") return b.program.passing.score - a.program.passing.score;
      if (sortBy === "passing-asc") return a.program.passing.score - b.program.passing.score;
      if (sortBy === "places-desc") return b.program.budgetPlaces - a.program.budgetPlaces;
      // Default: chance
      if (b.eval.priority !== a.eval.priority) return b.eval.priority - a.eval.priority;
      return b.eval.delta - a.eval.delta;
    });

    if (filtered.length === 0) {
      resultsDiv.innerHTML = `
        <div class="panel empty-state">
          <h3>По выбранным фильтрам ничего не найдено</h3>
          <p>Сбросьте фильтр по статусу или выберите «Все вузы».</p>
        </div>
      `;
      return;
    }

    resultsDiv.innerHTML = "";
    filtered.forEach(({ program: p, eval: ev }, idx) => {
      const uniColor = getUniColor(p.university);
      const maxScale = 310;
      const userPct = Math.min(100, Math.round((ev.totalWithBonus / maxScale) * 100));
      const passingPct = Math.min(100, Math.round((p.passing.score / maxScale) * 100));
      const deltaSign = ev.delta >= 0 ? `+${ev.delta}` : `${ev.delta}`;
      const deltaClass = ev.delta >= 0 ? "plus" : ev.delta >= -15 ? "near" : "minus";

      const reqChipsHtml = p.required.map(subj => {
        const userScore = state.scores[subj];
        const minReq = p.minScores[subj];
        const passed = userScore >= minReq;
        return `
          <span class="req-chip ${passed ? "pass" : "fail"}">
            ${passed ? "✓" : "✕"} ${subj}: <strong>${userScore}</strong> / мин. ${minReq}
          </span>
        `;
      }).join("");

      const card = document.createElement("article");
      card.className = "program-card";
      card.style.setProperty("--uni-color", uniColor);
      card.style.animationDelay = `${Math.min(idx * 40, 240)}ms`;
      card.innerHTML = `
        <div class="card-meta">
          <span class="uni-badge"><span class="uni-dot"></span>${p.university}</span>
          <span class="meta-pill code">${p.code}</span>
          <span class="meta-pill">${p.type}</span>
          <span class="meta-pill places">${p.budgetPlaces} бюдж. мест</span>
        </div>

        <h3 class="program-title"><span class="program-num">№${idx + 1}</span><span>${p.program}</span></h3>
        <p class="program-desc">${p.description}</p>
        <div class="program-career"><strong>Кем работать:</strong> ${p.careers}</div>

        <div class="req-chips">${reqChipsHtml}</div>

        <div class="score-progress-wrap">
          <div class="score-progress-labels">
            <span>Твой балл${state.bonus > 0 ? ` (с +${state.bonus} доп.)` : ""}: <strong>${ev.totalWithBonus}</strong></span>
            <span class="delta-pill ${deltaClass}">${deltaSign} к проходному ${p.passing.score}</span>
          </div>
          <div class="progress-track" title="Белая отметка — проходной балл ${p.passing.score}">
            <div class="progress-fill ${ev.statusKey}" style="width: ${userPct}%"></div>
            <div class="passing-marker" style="left: ${passingPct}%"></div>
          </div>
        </div>

        <div class="card-footer">
          <span class="status-badge ${ev.statusKey}">${ev.statusText}</span>
          <div class="card-actions">
            <span class="tuition-note">Платное: ~${formatMoney(p.paidPerYear)}</span>
            <a href="${p.passing.source}" target="_blank" rel="noopener noreferrer" class="btn-link">Сайт вуза ↗</a>
          </div>
        </div>
      `;
      resultsDiv.appendChild(card);
    });
  }

  renderCalculator();
}

/* ==================== CATALOG PAGE ==================== */
function initCatalog() {
  const catalogDiv = document.getElementById("catalog");
  const kpiDiv = document.getElementById("catalogKpi");
  const uniFilter = document.getElementById("uniFilter");
  const sortSelect = document.getElementById("catalogSort");
  const searchInput = document.getElementById("catalogSearch");
  const typePills = document.getElementById("typeFilterPills");

  if (!catalogDiv) return;

  populateUniSelect(uniFilter);

  const urlParams = new URLSearchParams(window.location.search);
  const initialUni = urlParams.get("uni");
  if (initialUni && uniFilter) {
    const hasOption = [...uniFilter.options].some(opt => opt.value === initialUni);
    if (hasOption) uniFilter.value = initialUni;
  }

  const savedState = loadState();
  const hasSavedScores = Object.keys(savedState.scores).length >= 3;

  // Render top KPI strip
  if (kpiDiv) {
    const unisCount = new Set(PROGRAMS.map(p => p.university)).size;
    const avgPassing = Math.round(
      PROGRAMS.reduce((acc, p) => acc + p.passing.score, 0) / PROGRAMS.length
    );
    const totalPlaces = PROGRAMS.reduce((acc, p) => acc + p.budgetPlaces, 0);

    kpiDiv.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-value">${PROGRAMS.length}</div>
        <div class="kpi-label">Программ в базе</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">${unisCount}</div>
        <div class="kpi-label">Вузов Санкт-Петербурга</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">${avgPassing}</div>
        <div class="kpi-label">Средний проходной (2025)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">${totalPlaces}</div>
        <div class="kpi-label">Бюджетных мест</div>
      </div>
    `;
  }

  let selectedType = "all";

  if (typePills) {
    typePills.querySelectorAll(".filter-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        typePills.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        selectedType = pill.dataset.type;
        renderCatalog();
      });
    });
  }

  if (uniFilter) uniFilter.addEventListener("change", renderCatalog);
  if (sortSelect) sortSelect.addEventListener("change", renderCatalog);
  if (searchInput) searchInput.addEventListener("input", renderCatalog);

  function renderCatalog() {
    const selectedUni = uniFilter ? uniFilter.value : "all";
    const sortBy = sortSelect ? sortSelect.value : "code-asc";
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    let list = PROGRAMS.filter(p => {
      const matchUni = selectedUni === "all" || p.university === selectedUni;
      const matchType = selectedType === "all" || p.type === selectedType;
      const matchQuery =
        !query ||
        p.program.toLowerCase().includes(query) ||
        p.university.toLowerCase().includes(query) ||
        p.code.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.careers.toLowerCase().includes(query) ||
        p.required.some(r => r.toLowerCase().includes(query));
      return matchUni && matchType && matchQuery;
    });

    list.sort((a, b) => {
      if (sortBy === "code-asc") {
        const cmp = a.code.localeCompare(b.code);
        return cmp !== 0 ? cmp : b.passing.score - a.passing.score;
      }
      if (sortBy === "passing-asc") return a.passing.score - b.passing.score;
      if (sortBy === "places-desc") return b.budgetPlaces - a.budgetPlaces;
      if (sortBy === "uni") return a.university.localeCompare(b.university, "ru");
      return b.passing.score - a.passing.score;
    });

    if (list.length === 0) {
      catalogDiv.innerHTML = `
        <div class="panel empty-state" style="grid-column: 1 / -1;">
          <h3>Направления не найдены</h3>
          <p>Попробуйте изменить поисковый запрос или сбросить фильтры.</p>
        </div>
      `;
      return;
    }

    catalogDiv.innerHTML = "";
    list.forEach((p, idx) => {
      const uniColor = getUniColor(p.university);
      const ev = hasSavedScores ? evaluateProgram(p, savedState.scores, savedState.bonus) : null;

      const reqChipsHtml = p.required
        .map(s => `<span class="req-chip">${s} (от ${p.minScores[s]})</span>`)
        .join("");

      const statusPart = ev
        ? `<span class="status-badge ${ev.statusKey}">${ev.statusText} (${ev.totalWithBonus})</span>`
        : `<span class="meta-pill">Проходной ${p.passing.year}: <strong style="font-family:var(--font-mono);color:var(--text-primary);margin-left:4px;">${p.passing.score}</strong></span>`;

      const card = document.createElement("article");
      card.className = "program-card";
      card.style.setProperty("--uni-color", uniColor);
      card.style.animationDelay = `${Math.min(idx * 35, 240)}ms`;
      card.innerHTML = `
        <div class="card-meta">
          <span class="uni-badge"><span class="uni-dot"></span>${p.university}</span>
          <span class="meta-pill code">${p.code}</span>
          <span class="meta-pill">${p.type}</span>
          <span class="meta-pill places">${p.budgetPlaces} мест</span>
        </div>

        <h3 class="program-title"><span class="program-num">№${idx + 1}</span><span>${p.program}</span></h3>
        <p class="program-desc">${p.description}</p>
        <div class="program-career"><strong>Кем работать:</strong> ${p.careers}</div>

        <div class="req-chips">${reqChipsHtml}</div>

        <div class="card-footer">
          ${statusPart}
          <div class="card-actions">
            <span class="tuition-note">Проходной: <strong>${p.passing.score}</strong> • ~${formatMoney(p.paidPerYear)}</span>
            <a href="${p.passing.source}" target="_blank" rel="noopener noreferrer" class="btn-link">Поступить ↗</a>
          </div>
        </div>
      `;
      catalogDiv.appendChild(card);
    });
  }

  renderCatalog();
}

/* ==================== CURSOR MIST EFFECT ==================== */
function initCursorMist() {
  if (typeof window === "undefined" || !window.matchMedia) return;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.id = "cursorMist";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  let targetX = -999;
  let targetY = -999;
  let curX = -999;
  let curY = -999;
  let lastSpawnX = -999;
  let lastSpawnY = -999;
  let haloAlpha = 0;
  let pointerInside = false;
  let rafId = null;

  const puffs = [];

  function spawnPuff(x, y, dx, dy) {
    if (puffs.length > 36) puffs.shift();
    const speed = Math.min(18, Math.hypot(dx, dy));
    puffs.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      vx: dx * 0.045 + (Math.random() - 0.5) * 0.45,
      vy: dy * 0.045 - 0.25 - Math.random() * 0.35,
      radius: 18 + speed * 0.7 + Math.random() * 14,
      grow: 0.45 + Math.random() * 0.35,
      life: 0,
      maxLife: 36 + Math.random() * 20,
      peakAlpha: 0.055 + Math.min(0.035, speed * 0.002)
    });
  }

  function startLoop() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const mistRgb = isLight ? "0, 0, 0" : "255, 255, 255";
    const alphaScale = isLight ? 0.55 : 1;

    if (pointerInside) {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      haloAlpha += (1 - haloAlpha) * 0.12;
    } else {
      haloAlpha *= 0.9;
    }

    // Soft ambient cursor mist halo
    if (haloAlpha > 0.01 && curX > -500) {
      const haloRadius = 115;
      const grad = ctx.createRadialGradient(curX, curY, 0, curX, curY, haloRadius);
      grad.addColorStop(0, `rgba(${mistRgb}, ${(0.095 * haloAlpha * alphaScale).toFixed(4)})`);
      grad.addColorStop(0.45, `rgba(${mistRgb}, ${(0.04 * haloAlpha * alphaScale).toFixed(4)})`);
      grad.addColorStop(1, `rgba(${mistRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(curX, curY, haloRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Drifting mist puffs
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.life += 1;
      if (p.life >= p.maxLife) {
        puffs.splice(i, 1);
        continue;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.radius += p.grow;

      const progress = p.life / p.maxLife;
      const fade = Math.sin(progress * Math.PI);
      const a = p.peakAlpha * fade * alphaScale;

      if (a > 0.001) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        g.addColorStop(0, `rgba(${mistRgb}, ${a.toFixed(4)})`);
        g.addColorStop(0.55, `rgba(${mistRgb}, ${(a * 0.4).toFixed(4)})`);
        g.addColorStop(1, `rgba(${mistRgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (pointerInside || haloAlpha > 0.015 || puffs.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    "mousemove",
    e => {
      const x = e.clientX;
      const y = e.clientY;
      if (!pointerInside) {
        curX = x;
        curY = y;
        lastSpawnX = x;
        lastSpawnY = y;
        pointerInside = true;
      }
      const dx = x - targetX;
      const dy = y - targetY;
      targetX = x;
      targetY = y;

      if (Math.hypot(x - lastSpawnX, y - lastSpawnY) >= 8) {
        spawnPuff(x, y, dx, dy);
        lastSpawnX = x;
        lastSpawnY = y;
      }
      startLoop();
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointerInside = false;
    startLoop();
  });
}

/* ==================== UNIVERSITIES GALLERY PAGE ==================== */
function initUniversities() {
  const grid = document.getElementById("universitiesGrid");
  const searchInput = document.getElementById("uniSearch");
  const focusPills = document.getElementById("uniFocusPills");
  if (!grid) return;

  let selectedFocus = "all";

  if (focusPills) {
    focusPills.querySelectorAll(".filter-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        focusPills.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        selectedFocus = pill.dataset.focus;
        renderUniversities();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderUniversities);
  }

  function renderUniversities() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const list = UNIVERSITIES.filter(u => {
      const matchFocus = selectedFocus === "all" || u.focus === selectedFocus;
      const matchQuery =
        !query ||
        u.id.toLowerCase().includes(query) ||
        u.fullName.toLowerCase().includes(query) ||
        u.metro.toLowerCase().includes(query) ||
        u.description.toLowerCase().includes(query);
      return matchFocus && matchQuery;
    });

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="panel empty-state" style="grid-column: 1 / -1;">
          <h3>Университеты не найдены</h3>
          <p>Попробуйте изменить поисковый запрос или выбрать другой фильтр.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = "";
    list.forEach((u, idx) => {
      const uniPrograms = PROGRAMS.filter(p => p.university === u.id);
      const totalPlaces = uniPrograms.reduce((acc, p) => acc + p.budgetPlaces, 0);
      const avgPassing = uniPrograms.length
        ? Math.round(uniPrograms.reduce((acc, p) => acc + p.passing.score, 0) / uniPrograms.length)
        : "—";

      const card = document.createElement("article");
      card.className = "uni-photo-card";
      card.style.animationDelay = `${Math.min(idx * 45, 280)}ms`;
      card.innerHTML = `
        <div class="uni-photo-wrap">
          <img src="${u.image}" alt="${u.fullName}" loading="lazy">
          <div class="uni-photo-vignette"></div>
          <div class="uni-photo-badges">
            <span class="uni-photo-pill">${u.focus}</span>
            <span class="uni-photo-pill year">осн. ${u.founded}</span>
          </div>
        </div>

        <div class="uni-card-body">
          <div class="uni-card-head">
            <h2>${u.fullName}</h2>
            <div class="uni-card-address">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span>${u.metro}</span>
            </div>
          </div>

          <p class="uni-card-desc">${u.description}</p>

          <div class="uni-card-stats">
            <div class="uni-stat-item">
              <div class="uni-stat-val">${uniPrograms.length}</div>
              <div class="uni-stat-lbl">программ в базе</div>
            </div>
            <div class="uni-stat-item">
              <div class="uni-stat-val">${totalPlaces}</div>
              <div class="uni-stat-lbl">бюджетных мест</div>
            </div>
            <div class="uni-stat-item">
              <div class="uni-stat-val">${avgPassing}</div>
              <div class="uni-stat-lbl">ср. проходной</div>
            </div>
          </div>

          <div class="uni-card-footer">
            <a href="programs.html?uni=${encodeURIComponent(u.id)}" class="btn-primary-bw">Направления вуза →</a>
            <a href="${u.site}" target="_blank" rel="noopener noreferrer" class="btn-link">Сайт приёмной ↗</a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  renderUniversities();
}

/* ==================== BOOTSTRAP ==================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initCursorMist();
  initCalculator();
  initCatalog();
  initUniversities();
});
