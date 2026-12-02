// Данные демонстрационной студии. Пути к медиа задаются относительно index.html.
export const bookingUrl = "";

export const masters = [
  {
    id: "anna",
    name: "Анна Левина",
    bookingName: "Анне",
    role: "Стилист по стрижкам",
    experience: "8 лет",
    photo: "images/stylist-1.webp",
    bookingUrl: "https://www.yclients.ru/",
  },
  {
    id: "ilya",
    name: "Илья Серов",
    bookingName: "Илье",
    role: "Стилист-колорист",
    experience: "7 лет",
    photo: "images/stylist-2.webp",
  },
  {
    id: "vera",
    name: "Вера Миронова",
    bookingName: "Вере",
    role: "Колорист",
    experience: "6 лет",
    photo: "images/stylist-3.webp",
  },
];

export const works = [
  {
    title: "Графичное каре",
    masterId: "anna",
    media: [
      {
        src: "images/bob-1.webp",
        alt: "Тёмное каре с короткой прямой чёлкой, вид спереди",
      },
      { src: "images/bob-2.webp", alt: "Ровная линия среза каре на затылке" },
    ],
  },
  {
    title: "Медный каскад",
    masterId: "ilya",
    media: [
      {
        src: "images/copper-1.webp",
        alt: "Мягкие медные волны, обрамляющие лицо",
      },
      { src: "images/copper-2.webp", alt: "Слои медного каскада со спины" },
    ],
  },
  {
    title: "Пшеничный блонд",
    masterId: "vera",
    media: [
      {
        src: "images/blonde-1.webp",
        alt: "Светлый пшеничный оттенок и слои у лица",
      },
      {
        src: "images/blonde-2.webp",
        alt: "Переходы светлого оттенка по длине волос со спины",
      },
    ],
  },
];

export const prices = {
  Стрижки: [
    { name: "Стрижка и укладка", time: "60–90 мин", price: "от 3 200 ₽" },
    { name: "Короткая стрижка", time: "60 мин", price: "от 2 800 ₽" },
    { name: "Коррекция чёлки", time: "20 мин", price: "900 ₽" },
  ],
  Окрашивание: [
    { name: "Окрашивание в один тон", time: "120 мин", price: "от 6 500 ₽" },
    { name: "Сложное окрашивание", time: "180–300 мин", price: "от 12 000 ₽" },
    { name: "Тонирование", time: "60–90 мин", price: "от 4 000 ₽" },
  ],
  "Уход и укладка": [
    { name: "Восстанавливающий уход", time: "45 мин", price: "от 2 500 ₽" },
    { name: "Укладка на брашинг", time: "45–60 мин", price: "от 2 200 ₽" },
    { name: "Вечерняя укладка", time: "60–90 мин", price: "от 3 500 ₽" },
  ],
};

export const interiors = [
  { src: "images/salon-1.webp", alt: "Общий вид рабочего зала студии" },
  {
    src: "images/salon-2.webp",
    alt: "Детали интерьера и зона отдыха в студии",
  },
];
