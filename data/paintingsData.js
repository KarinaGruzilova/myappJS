const paintings = [
  {
    id: 1,
    title: "Звездная ночь",
    artist: "Винсент Ван Гог",
    year: 1889,
    description: "Одна из самых известных картин Ван Гога, изображающая ночной вид из окна его приюта в Сен-Реми-де-Прованс.",
    genre: ["Пейзаж", "Постимпрессионизм"],
    medium: "Масло, холст",
    dimensions: {
      width: 73.7,
      height: 92.1,
      unit: "см"
    },
    price: 95000000,
    imageUrl: "https://example.com/images/starry-night.jpg",
    isFeatured: true,
    createdAt: "2023-01-15"
  },
  {
    id: 2,
    title: "Девочка с персиками",
    artist: "Валентин Серов",
    year: 1887,
    description: "Портрет Веры Мамонтовой, дочери известного промышленника и мецената Саввы Мамонтова.",
    genre: ["Портрет", "Реализм"],
    medium: "Масло, холст",
    dimensions: {
      width: 91,
      height: 85,
      unit: "см"
    },
    price: 0,
    imageUrl: "https://example.com/images/girl-with-peaches.jpg",
    isFeatured: true,
    createdAt: "2023-01-20"
  },
  {
    id: 3,
    title: "Черный квадрат",
    artist: "Казимир Малевич",
    year: 1915,
    description: "Самое известное произведение Казимира Малевича, икона супрематизма и современного искусства.",
    genre: ["Абстракция", "Супрематизм"],
    medium: "Масло, холст",
    dimensions: {
      width: 79.5,
      height: 79.5,
      unit: "см"
    },
    price: 20000000,
    imageUrl: "https://example.com/images/black-square.jpg",
    isFeatured: false,
    createdAt: "2023-02-05"
  },
  {
    id: 4,
    title: "Утро в сосновом лесу",
    artist: "Иван Шишкин",
    year: 1889,
    description: "Знаменитая картина с медведями, хотя медведей написал Константин Савицкий.",
    genre: ["Пейзаж", "Анималистика"],
    medium: "Масло, холст",
    dimensions: {
      width: 139,
      height: 213,
      unit: "см"
    },
    price: 35000000,
    imageUrl: "https://example.com/images/morning-in-pine-forest.jpg",
    isFeatured: true,
    createdAt: "2023-02-10"
  },
  {
    id: 5,
    title: "Купание красного коня",
    artist: "Кузьма Петров-Водкин",
    year: 1912,
    description: "Одна из самых знаковых картин русского символизма, предвещающая грядущие перемены в России.",
    genre: ["Символизм"],
    medium: "Масло, холст",
    dimensions: {
      width: 160,
      height: 186,
      unit: "см"
    },
    price: 0,
    imageUrl: "https://example.com/images/bathing-of-red-horse.jpg",
    isFeatured: false,
    createdAt: "2023-02-15"
  },
  {
    id: 6,
    title: "Неравный брак",
    artist: "Василий Пукирев",
    year: 1862,
    description: "Социальная драма, изображающая брак по расчету между молодый девушкой и стариком.",
    genre: ["Жанровая живопись", "Реализм"],
    medium: "Масло, холст",
    dimensions: {
      width: 173,
      height: 136.5,
      unit: "см"
    },
    price: 18000000,
    imageUrl: "https://example.com/images/unequal-marriage.jpg",
    isFeatured: false,
    createdAt: "2023-02-20"
  },
  {
    id: 7,
    title: "Богатыри",
    artist: "Виктор Васнецов",
    year: 1898,
    description: "Самая известная картина Васнецова, изображающая трех былинных богатырей: Илью Муромца, Добрыню Никитича и Алешу Поповича.",
    genre: ["Былинный жанр", "Историческая живопись"],
    medium: "Масло, холст",
    dimensions: {
      width: 295.3,
      height: 446,
      unit: "см"
    },
    price: 0,
    imageUrl: "https://example.com/images/bogatyrs.jpg",
    isFeatured: true,
    createdAt: "2023-03-01"
  },
  {
    id: 8,
    title: "Апофеоз войны",
    artist: "Василий Верещагин",
    year: 1871,
    description: "Антивоенное произведение, изображающее пирамиду из человеческих черепов в пустыне.",
    genre: ["Батальная живопись", "Критический реализм"],
    medium: "Масло, холст",
    dimensions: {
      width: 127,
      height: 197,
      unit: "см"
    },
    price: 25000000,
    imageUrl: "https://example.com/images/apotheosis-of-war.jpg",
    isFeatured: false,
    createdAt: "2023-03-05"
  },
  {
  id: 9,
  title: "Бурлаки на Волге",
  artist: "Илья Репин", 
  year: 1873,
  description: "Знаменитое произведение, изображающее группу бурлаков, тянущих баржу по реке Волге. Картина стала символом тяжелого труда и социальной несправедленности.",
  genre: ["Реализм", "Социальная живопись"],
  medium: "Масло, холст",
  dimensions: {
    width: 131.5,
    height: 281,
    unit: "см"
  },
  price: 18000000,
  imageUrl: "https://example.com/images/burlaki-na-volge.jpg",
  isFeatured: true,
  createdAt: "2023-04-12"
},
{
  id: 10,
  title: "Девятый вал",
  artist: "Иван Айвазовский",
  year: 1850,
  description: "Легендарная картина, изображающая морскую стихию после сильного шторма. Группа людей пытается спастись на обломках мачт среди гигантских волн.",
  genre: ["Романтизм"],
  medium: "Масло, холст", 
  dimensions: {
    width: 221,
    height: 332,
    unit: "см"
  },
  price: 35000000,
  imageUrl: "https://example.com/images/ninth-wave.jpg",
  isFeatured: true,
  createdAt: "2023-05-18"
},
{
  id: 11,
  title: "Постоянство памяти",
  artist: "Сальвадор Дали",
  year: 1931,
  description: "Знаменитая картина с плавящимися часами, ставшая символом сюрреализма и исследования концепции времени.",
  genre: ["Сюрреализм"],
  medium: "Масло, холст",
  dimensions: {
    width: 24,
    height: 33,
    unit: "см"
  },
  price: 150000000,
  imageUrl: "https://example.com/images/persistence-of-memory.jpg",
  isFeatured: true,
  createdAt: "2023-06-10"
},
{
  id: 12,
  title: "Танец",
  artist: "Анри Матисс",
  year: 1910,
  description: "Яркое произведение фовизма, изображающее хоровод танцующих фигур на фоне контрастного пейзажа.",
  genre: ["Фовизм", "Экспрессионизм"],
  medium: "Масло, холст",
  dimensions: {
    width: 260,
    height: 391,
    unit: "см"
  },
  price: 120000000,
  imageUrl: "https://example.com/images/dance.jpg",
  isFeatured: false,
  createdAt: "2023-06-25"
},
{
  id: 13,
  title: "Композиция VIII",
  artist: "Василий Кандинский",
  year: 1923,
  description: "Абстрактная работа, представляющая синтез геометрических форм и цвета, воплощающий теорию духовного в искусстве.",
  genre: ["Абстракция", "Баухаус"],
  medium: "Масло, холст",
  dimensions: {
    width: 140,
    height: 201,
    unit: "см"
  },
  price: 45000000,
  imageUrl: "https://example.com/images/composition-viii.jpg",
  isFeatured: true,
  createdAt: "2023-07-05"
},
{
  id: 14,
  title: "Рождение Венеры",
  artist: "Сандро Боттичелли",
  year: 1485,
  description: "Шедевр эпохи Возрождения, изображающий рождение богини Венеры из морской пены.",
  genre: ["Мифологическая живопись", "Возрождение"],
  medium: "Темпера, холст",
  dimensions: {
    width: 172.5,
    height: 278.5,
    unit: "см"
  },
  price: 0,
  imageUrl: "https://example.com/images/birth-of-venus.jpg",
  isFeatured: true,
  createdAt: "2023-07-20"
},
{
  id: 15,
  title: "Крик",
  artist: "Эдвард Мунк",
  year: 1893,
  description: "Икона экспрессионизма, передающая чувство экзистенциальной тревоги и отчаяния через деформированную фигуру на фоне кровавого неба.",
  genre: ["Экспрессионизм"],
  medium: "Масло, темпера, пастель на картоне",
  dimensions: {
    width: 91,
    height: 73.5,
    unit: "см"
  },
  price: 120000000,
  imageUrl: "https://example.com/images/scream.jpg",
  isFeatured: false,
  createdAt: "2023-08-01"
}
];


module.exports = paintings;
