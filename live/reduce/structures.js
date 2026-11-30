// -------------- reduce в объект или массив --------------

export const namesById = (items) =>
  items.reduce((result, item) => {
    result[item.id] = item.name;
    return result;
  }, {});

export const countLetters = (word) =>
  [...word.toLowerCase()].reduce((counts, letter) => {
    counts[letter] = (counts[letter] ?? 0) + 1;
    return counts;
  }, {});

// Рекурсивное «расплющивание» любой глубины
export const flatten = (array) =>
  array.reduce((result, item) => {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
    return result;
  }, []);

// -------------- Разбить на части --------------

// Вариант 1: текущая часть в отдельной переменной
export const chunk = (arr, size) => {
  let current = [];

  return arr.reduce((chunks, item, index) => {
    current.push(item);

    if (current.length === size) {
      chunks.push(current);
      current = [];
    }

    if (index === arr.length - 1 && current.length !== 0) {
      chunks.push(current);
    }

    return chunks;
  }, []);
};

// Вариант 2: текущая часть — последний элемент копилки
export const chunk2 = (arr, size) =>
  arr.reduce((chunks, item) => {
    const last = chunks.at(-1);

    if (!last || last.length === size) {
      chunks.push([item]);
    } else {
      last.push(item);
    }

    return chunks;
  }, []);

// -------------- Универсальная группировка --------------

export const groupBy = (items, keyFn) =>
  items.reduce((groups, item) => {
    const key = keyFn(item);
    (groups[key] ??= []).push(item);
    return groups;
  }, {});

export const countByFirstLetter = (words) => {
  return words.reduce((counts, word) => {
    if (!word) return counts;
    const firstLetter = word[0].toLowerCase();
    counts[firstLetter] = (counts[firstLetter] ?? 0) + 1;

    return counts;
  }, {});
};
