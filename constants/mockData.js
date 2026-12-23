const BASE_PLANTS = [
  {
    id: '1',
    name: 'Монстера Делициоза',
    room: 'Гостиная',
    status: 'Пора полить',
    statusType: 'warning',
    priority: 'high',
    schedule: 'Раз в 7 дней',
    lastWatering: '11 июня',
    lastSpraying: '15 июня',
    photo: require('../assets/monstera.jpg'),
    location: { room: 'Гостиная', windowSide: 'Юго-восток', coords: { lat: 55.7558, lng: 37.6173 } },
    specialistContact: { name: 'Ботанический центр «Флора»', phone: '+7 (999) 123-45-67' },
    careHistory: [
      { id: 'h1', date: '11 июня', action: 'Полив (500 мл)', status: 'completed' },
      { id: 'h2', date: '15 июня', action: 'Опрыскивание листьев', status: 'completed' },
    ],
  },
  {
    id: '2',
    name: 'Фикус Лирата',
    room: 'Кабинет',
    status: 'Опрыскать',
    statusType: 'info',
    priority: 'medium',
    schedule: 'Раз в 5 дней',
    lastWatering: '10 июня',
    lastSpraying: '14 июня',
    photo: require('../assets/ficus.jpg'),
    location: { room: 'Кабинет', windowSide: 'Восток', coords: { lat: 55.7512, lng: 37.6184 } },
    specialistContact: { name: 'Агроном Анна', phone: '+7 (999) 765-43-21' },
    careHistory: [
      { id: 'h3', date: '10 июня', action: 'Полив (350 мл)', status: 'completed' },
    ],
  },
  {
    id: '3',
    name: 'Сансевиерия Зейланика',
    room: 'Спальня',
    status: 'Полито',
    statusType: 'success',
    priority: 'low',
    schedule: 'Раз в 14 дней',
    lastWatering: 'Сегодня',
    lastSpraying: '12 июня',
    photo: require('../assets/sansevieria.jpg'),
    location: { room: 'Спальня', windowSide: 'Север', coords: { lat: 55.7539, lng: 37.6208 } },
    specialistContact: { name: 'Садовый клуб «Зелень»', phone: '+7 (999) 555-01-99' },
    careHistory: [
      { id: 'h4', date: 'Сегодня', action: 'Умеренный полив', status: 'completed' },
    ],
  },
];

const EXTRA_NAMES = [
  'Замиокулькас',
  'Спатифиллум',
  'Хлорофитум',
  'Драцена',
  'Алоэ Вера',
  'Калатея',
  'Плющ',
  'Антуриум',
  'Орхидея Фаленопсис',
];
const ROOMS = ['Гостиная', 'Спальня', 'Кабинет', 'Кухня'];
const PHOTOS = [
  require('../assets/monstera.jpg'),
  require('../assets/ficus.jpg'),
  require('../assets/sansevieria.jpg'),
];

const GENERATED_PLANTS = Array.from({ length: 27 }, (_, index) => {
  const num = index + 4;
  const room = ROOMS[index % ROOMS.length];
  return {
    id: String(num),
    name: `${EXTRA_NAMES[index % EXTRA_NAMES.length]} #${num}`,
    room,
    status: index % 3 === 0 ? 'Пора полить' : 'Полито',
    statusType: index % 3 === 0 ? 'warning' : 'success',
    priority: index % 2 === 0 ? 'medium' : 'low',
    schedule: `Раз в ${5 + (index % 10)} дней`,
    lastWatering: `${1 + (index % 20)} июня`,
    lastSpraying: `${2 + (index % 20)} июня`,
    photo: PHOTOS[index % PHOTOS.length],
    location: {
      room,
      windowSide: 'Запад',
      coords: { lat: 55.75 + index * 0.001, lng: 37.61 + index * 0.001 },
    },
    specialistContact: { name: 'Дежурный флорист', phone: '+7 (999) 000-11-22' },
    careHistory: [
      { id: `h_${num}`, date: '15 июня', action: 'Плановый осмотр', status: 'completed' },
    ],
  };
});

export const PLANTS = [...BASE_PLANTS, ...GENERATED_PLANTS];
