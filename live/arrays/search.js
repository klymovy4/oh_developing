// -------------- Лестница к «уникальным через filter + indexOf» --------------

// 1. Индекс в filter: каждый второй элемент
export const everyOther = (arr) => arr.filter((_, index) => index % 2 === 0);

// 2. Где впервые встречается каждый элемент
export const firstPositions = (arr) => arr.map((el) => arr.indexOf(el));

// 3. Первый ли это раз: «где стою» === «где впервые»
export const isFirstTime = (arr) => arr.map((el, index) => index === arr.indexOf(el));

// 4. Оставить только первые появления
export const unique2 = (arr) => arr.filter((el, index) => index === arr.indexOf(el));

// 5. Уникальные без учёта регистра: findIndex с условием
export const uniqueIgnoreCase = (arr) =>
  arr.filter((word, index) => index === arr.findIndex((other) => other.toLowerCase() === word.toLowerCase()));

// 6. Уникальные пользователи по id
export const uniqueById2 = (arr) =>
  arr.filter((user, index) => index === arr.findIndex((other) => other.id === user.id));

// -------------- Фильтр + сортировка строк --------------

export const activeNames = (users) =>
  users
    .filter((user) => user.active)
    .map((user) => user.name)
    .sort((a, b) => a.localeCompare(b));

export const firstUndoneIndex = (arr) => {
  return arr.findLastIndex((task) => !task.done);
};
