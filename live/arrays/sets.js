// -------------- Пересечение: есть в обоих массивах --------------

// Вариант 1: filter + includes — O(n × m)
export const intersectionFilter = (a, b) => a.filter((n) => b.includes(n));

// Вариант 2: Set — O(n + m)
export const intersection = (a, b) => {
  const bSet = new Set(b);
  return a.filter((n) => bSet.has(n));
};

// -------------- Разница: есть в первом, нет во втором --------------

export const difference = (a, b) => {
  const bSet = new Set(b);
  return a.filter((n) => !bSet.has(n));
};

// -------------- Дубликаты: числа, которые встречаются больше одного раза --------------

// Вариант 1: подсчёт в объекте (порядок — по возрастанию числовых ключей)
export const findDuplicates = (arr) => {
  const counts = {};

  for (const element of arr) {
    counts[element] = (counts[element] ?? 0) + 1;
  }

  return Object.entries(counts)
    .filter(([, count]) => count > 1)
    .map(([num]) => Number(num));
};

// Вариант 2: два Set (порядок — по первому повтору, числа остаются числами)
export const findDuplicatesSet = (arr) => {
  const seen = new Set();
  const duplicates = new Set();

  for (const n of arr) {
    if (seen.has(n)) duplicates.add(n);
    seen.add(n);
  }

  return [...duplicates];
};

// -------------- Встречаются ровно один раз --------------

// Вариант 1: подсчёт + filter по исходному массиву (сохраняет порядок и типы)
export const onlyOnce = (arr) => {
  const counts = {};

  for (const n of arr) {
    counts[n] = (counts[n] ?? 0) + 1;
  }

  return arr.filter((n) => counts[n] === 1);
};

// Вариант 2: подсчёт + entries (ключи становятся строками, нужен Number)
export const onlyOnceByEntries = (arr) => {
  const counts = {};

  for (const n of arr) {
    counts[n] = (counts[n] ?? 0) + 1;
  }

  return Object.entries(counts)
    .filter(([, value]) => value === 1)
    .map(([n]) => Number(n));
};

export const availableTitles = (products) => {
  return products.filter((product) => product.inStock).map((product) => product.title);
};

export const pairs = (array) => {
  const result = [];

  for (let i = 0; i < array.length; i += 2) {
    const element = array[i];
    if (i + 1 >= array.length) {
      result.push([element]);
      return result;
    }
    result.push([element, array[i + 1]]);
  }

  return result;
};
