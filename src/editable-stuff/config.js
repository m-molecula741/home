// Navigation Bar SECTION
const navBar = {
  show: true,
};

// Ссылки с первого экрана и из блока контактов.
// Телефон на сайт не выводим.
const links = [
  {
    label: "Telegram",
    url: "https://t.me/m_molecula",
    icon: "fab fa-telegram",
  },
  {
    label: "GitHub",
    url: "https://github.com/m-molecula741",
    icon: "fab fa-github",
  },
  {
    label: "Почта",
    url: "mailto:akashi_seidjuro547@mail.ru",
    icon: "fas fa-envelope",
  },
];

// Main Body SECTION
const mainBody = {
  gradientColors: "#4484ce, #1ad7c0, #ff9b11, #9b59b6, #ff7f7f, #ecf0f1",
  firstName: "Магомедали",
  middleName: "",
  lastName: "Магомедов",
  role: "Python backend developer",
  tagline: "5+ лет коммерческого опыта · Москва",
  // Фото на первом экране. Чтобы сменить — положи новый файл сюда же, с тем же именем.
  photo: require("../editable-stuff/maga.jpg"),
  links,
};

// ABOUT SECTION
const about = {
  show: true,
  heading: "Обо мне",
  paragraphs: [
    "Python Backend Developer с 5+ годами коммерческой разработки на FastAPI и Django. Проектирую и сопровождаю REST API, асинхронные пайплайны и сервисы с PostgreSQL, Redis, Kafka и RabbitMQ.",
    "Есть опыт вывода MVP в production, миграции legacy на FastAPI, оптимизации SQL и аналитики в ClickHouse, применения CQRS и Clean Architecture. Участвую в system design, code review и менторинге junior-разработчиков.",
  ],
  facts: [
    { label: "Город", value: "Москва, м. Войковская" },
    { label: "Формат", value: "удалённо, офис или гибрид" },
    { label: "Занятость", value: "полная, частичная, проектная" },
    { label: "Переезд", value: "нет, командировки — да" },
    { label: "Языки", value: "русский — родной, английский — B1" },
  ],
};

// Последние репозитории подтягиваются с GitHub по дате обновления.
const repos = {
  show: true,
  heading: "Последние репозитории",
  gitHubUsername: "m-molecula741",
  reposLength: 4,
  specificRepos: [],
};

const leadership = {
  show: false,
  heading: "Leadership",
  message: "",
  images: [],
  imageSize: {
    width: "615",
    height: "450",
  },
};

const experiences = {
  show: true,
  heading: "Опыт работы",
  summary: "5 лет 2 месяца",
  data: [
    {
      role: "Python-разработчик",
      company: 'ООО «НСК»',
      companyUrl: "https://nsc.media",
      place: "Москва",
      date: "Апрель 2023 — Август 2026",
      duration: "3 года 5 месяцев",
      stack:
        "Python, FastAPI, PostgreSQL, Redis, SQLAlchemy, ClickHouse, Kafka, Docker, pytest",
      points: [
        "Разработал backend MVP e-commerce платформы для проверки продуктовых гипотез: API личного кабинета, управление карточками товаров и избранным. Участвовал в проектировании бизнес-логики и структуры приложения.",
        "Провёл рефакторинг legacy-сервиса по Clean Architecture: domain, API и данные разведены. Срок типовой фичи в этом сервисе сократился примерно с 5 дней до 3.",
        "Оптимизировал PostgreSQL по EXPLAIN ANALYZE: индексы и планы. Критичные запросы по карточкам и отчётам ускорил с ~900 мс до ~180 мс.",
        "Собрал аналитику на ClickHouse. Тяжёлые отчёты ушли с PostgreSQL: формирование типового дашборда с ~8 с до ~1.5 с.",
        "Участвовал во внедрении CQRS. Пропускная способность read-контура выросла примерно в 2 раза, с ~400 до ~800 RPS на ключевом API.",
        "Проводил code review, помогал младшим разработчикам, участвовал в обсуждении архитектурных решений и внедрении единых инженерных практик.",
        "Декомпозировал функциональные требования на технические задачи, оценивал трудозатраты и участвовал в планировании разработки.",
      ],
    },
    {
      role: "Python backend developer",
      company: 'ООО «Айготта»',
      place: "Москва",
      date: "Сентябрь 2022 — Апрель 2023",
      duration: "8 месяцев",
      stack:
        "Python, Django, DRF, PostgreSQL, Redis, SQLAlchemy, ClickHouse, RabbitMQ, Docker, pytest",
      points: [
        "Участвовал в разработке WMS-системы: сервис авторизации, модуль сборки заказов и бизнес-логика расчёта скидок.",
        "Перенёс legacy с Django/DRF на FastAPI и asyncio, контракты API сохранил. p95 горячих ручек снизил примерно с 600 мс до 200 мс.",
        "Оптимизировал SQL-запросы и работу с базой, разбирал узкие места по EXPLAIN ANALYZE.",
        "Написал unit- и integration-тесты на pytest. Покрытие legacy выросло на 15 п.п., с 70% до 85%.",
        "Собрал воркеры на RabbitMQ. Повтор при ошибках внешних систем убрал примерно 90% ручных перезапусков интеграций.",
        "Подготовил техническую документацию API и интеграционные инструкции для внешних пользователей сервисов.",
      ],
    },
    {
      role: "Python backend developer",
      company: "Gurtam",
      companyUrl: "https://gurtam.com",
      date: "Июль 2021 — Август 2022",
      duration: "1 год 2 месяца",
      stack: "Python, PostgreSQL, Django, pytest, Docker",
      points: [
        "Разработал сервис оценки технического состояния оборудования и прогнозирования отказов с использованием вероятностных моделей. По результатам тестирования относительная ошибка прогноза составила 2%.",
        "Участвовал в оптимизации алгоритмов построения маршрутов. Реализовал приближённый алгоритм задачи коммивояжёра, расходы на топливо сократились на 8%.",
        "Разрабатывал автоматизированные тесты для backend-сервисов. Покрытие трёх сервисов выросло с 83% до 89%.",
        "Готовил техническую документацию и описание API для интеграции сервисов.",
      ],
    },
  ],
};

const education = {
  show: true,
  heading: "Образование",
  items: [
    {
      school:
        "Московский авиационный институт (национальный исследовательский университет)",
      place: "Москва",
      year: "2024",
      degree: "Магистр",
      faculty:
        "Институт «Системы управления, информатика и электроэнергетика»",
      program: "Проектирование высоконагруженных интернет сервисов",
    },
    {
      school:
        "Московский авиационный институт (национальный исследовательский университет)",
      place: "Москва",
      year: "2022",
      degree: "Бакалавр",
      faculty: "Системы управления, информатика и электроэнергетика",
      program: "Программная инженерия",
    },
  ],
  courses: [
    {
      title: "Архитектура информационных систем",
      place: "AVITO TECH",
      year: "2023",
    },
    {
      title: "Архитектура высоконагруженных систем",
      place: "МТС",
      year: "2023",
    },
    {
      title: "Паттерны и практики написания кода",
      place: "AVITO",
      year: "2023",
    },
    {
      title: "Менеджмент в IT",
      place: "Леруа Мерлен",
      year: "2023",
    },
  ],
};

const skills = {
  show: true,
  heading: "Навыки",
  groups: [
    {
      title: "Язык и фреймворки",
      items: [
        "Python",
        "FastAPI",
        "Django",
        "Django REST Framework",
        "SQLAlchemy",
        "Asyncio",
        "ООП",
        "Алгоритмы и структуры данных",
      ],
    },
    {
      title: "Данные",
      items: [
        "SQL",
        "PostgreSQL",
        "MySQL",
        "ClickHouse",
        "Redis",
        "MongoDB",
        "NoSQL",
      ],
    },
    {
      title: "Очереди и интеграции",
      items: ["Apache Kafka", "RabbitMQ", "Celery", "gRPC", "Airflow"],
    },
    {
      title: "Инфраструктура",
      items: ["Docker", "Kubernetes", "Linux", "Git", "CI/CD", "Poetry"],
    },
    {
      title: "Тесты и наблюдаемость",
      items: ["Pytest", "Unit-тесты", "Prometheus", "Grafana"],
    },
  ],
};

const getInTouch = {
  show: true,
  heading: "Контакты",
  message: "Написать можно в Telegram или на почту.",
  email: "akashi_seidjuro547@mail.ru",
};

export {
  navBar,
  mainBody,
  about,
  repos,
  skills,
  leadership,
  getInTouch,
  experiences,
  education,
};
