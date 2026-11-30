// -------------- Уникальные значения --------------

// Вариант 1: через Set — O(n), только для примитивов
export const unique = (numbers) => [...new Set(numbers)];

// Вариант 2: через filter + indexOf — O(n²), показывает механику
export const uniqueByFilter = (numbers) => numbers.filter((number, index) => numbers.indexOf(number) === index);

// -------------- Уникальные объекты по id (первое появление) --------------

// Вариант 1: filter + findIndex — O(n²)
export const uniqueById = (users) =>
  users.filter((user, index) => index === users.findIndex((other) => other.id === user.id));

// Вариант 2: Set встреченных id — O(n)
export const uniqueBySet = (users) => {
  const seenIds = new Set();

  return users.filter((user) => {
    if (seenIds.has(user.id)) return false;
    seenIds.add(user.id);
    return true;
  });
};

// -------------- Последнее появление пользователя через Map --------------

// Вариант 1: перебор Map через forEach
export const lastShown = (users) => {
  const byId = new Map();
  const result = [];

  for (const user of users) {
    byId.set(user.id, user);
  }
  byId.forEach((user) => {
    result.push(user);
  });

  return result;
};

// Вариант 2: значения Map сразу в массив
export const lastShownSpread = (users) => {
  const byId = new Map();

  for (const user of users) {
    byId.set(user.id, user);
  }

  return [...byId.values()];
};

export const hasDuplicates = (array) => array.length !== new Set(array).size;

export const hasDuplicates2 = (array) => {
  const seen = new Set();

  for (const element of array) {
    if (seen.has(element)) {
      return true;
    }
    seen.add(element);
  }

  return false;
};
