// -------------- groupByCategory --------------
const products = [
  { id: 1, title: "iPhone", category: "smartphones", price: 999 },
  { id: 2, title: "MacBook", category: "laptops", price: 9919 },
  { id: 3, title: "Galaxy", category: "smartphones", price: 99 },
  { id: 4, title: "ThinkPad", category: "laptops", price: 989 },
  { id: 5, title: "Mascara", category: "beauty", price: 99899 },
  { id: 6, title: "Samsung", category: "smartphones", price: 9 },
];

const groupByCategory = (products, cb) => {
  const groupedByCategory = {};
  for (let index = 0; index < products.length; index++) {
    const element = products[index];

    if (groupedByCategory[element.category]) {
      groupedByCategory[element.category].push(element);
    } else {
      groupedByCategory[element.category] = [element];
    }
  }

  return groupedByCategory;
};

// console.log(groupByCategory(products))

// -------------- countWords --------------
const text = "React is great  and React is fast and fun  - react, react! React. Привет мир привет";

const countWords = (text) => {
  const wordCounts = {};
  const words = text.toLowerCase().split(/\s+/);

  for (let i = 0; i < words.length; i++) {
    const cleanWord = words[i].replace(/[^a-z0-9]/g, "");
    if (!cleanWord) continue;

    wordCounts[cleanWord] = (wordCounts[cleanWord] ?? 0) + 1;

    // if (wordCounts[element]) {
    //   wordCounts[element] = wordCounts[element] + 1
    // } else {
    //   wordCounts[element] = 1
    // }
  }

  return wordCounts;
};
// console.log(countWords(text))

// -------------- unique --------------
//. ------------ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
const numbers = [1, 2, 2, 2, 3, 4, 4, 4, 5, 1, 0];

const unique = (numbers) => {
  const uniqueArr = new Set(numbers);

  return [...new Set(numbers)];
  // return Array.from(uniqueArr)
  // return [...uniqueArr]
};

const uniqueByFilter = (numbers) => {
  return numbers.filter((number, index) => numbers.indexOf(number) === index);
};

// console.log(unique(numbers))
// [1, 2, 3, 4, 5]

// console.log(uniqueByFilter(numbers))

// -------------- unique object by id--------------

const users = [
  { id: 1, name: "Anna", active: false },
  { id: 2, name: "Boris", active: true },
  { id: 1, name: "Anna 2", active: false },
  { id: 3, name: "Clara", active: true },
  { id: 2, name: "Boris (updated)", active: true },
];

const uniqueById = (users) => {
  return users.filter((user, index) => index === users.findIndex((userIndex) => user.id === userIndex.id));
};

// console.log(uniqueById(users))

const uniqueBySet = (users) => {
  const seenIds = new Set();
  return users.filter((user) => {
    if (seenIds.has(user.id)) {
      return false;
    } else {
      seenIds.add(user.id);
      return true;
    }
  });
};

// console.log(uniqueBySet(users))

const myMap = (array, callback) => {
  const newArray = [];

  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    newArray.push(callback(element, index, array));
  }

  return newArray;
};

// console.log(myMap([1, 2, 3], (n) => n * 2))
// console.log(myMap(['a', 'b'], (letter, index) => `${index}: ${letter}`))

// -------------- intersection --------------

const a = [1, 2, 3, 4, 5];
const b = [4, 5, 6, 7];

const intersectionFilter = (a, b) => {
  return a.filter((n) => b.includes(n));
};

// console.log(intersectionFilter(a, b))
// [4, 5] — числа, которые есть в обоих массивах

const intersection = (a, b) => {
  const bSet = new Set(b);
  return a.filter((n) => bSet.has(n));
};

// console.log(intersection(a, b))

const prices = { apple: 1.2, banana: 0.5, cherry: 3, mango: 2.5, arbuz: 90 };

Object.keys(prices); // ['apple', 'banana', 'cherry']

// console.log(Object.keys(prices))

// console.log(Object.values(prices))

const entriesFrom = Object.entries(prices);

// console.log(entriesFrom)

// console.log(Object.fromEntries(entriesFrom))

const result = Object.fromEntries(Object.entries(prices).map(([fruit, price]) => [fruit, price * 41]));
// console.log(result)

const cart = { apple: 3, banana: 5, cherry: 2 }; // товар → количество

const totalItems = (cart) => Object.values(cart).reduce((sum, count) => sum + count, 0);

// console.log(totalItems(cart))
// 10

const expensive = (prices, n) => {
  return Object.fromEntries(Object.entries(prices).filter(([, price]) => price > n));
};
// console.log(expensive(prices, 2))
// { cherry: 3, mango: 2.5 }  — только то, что дороже 2

const mostExpensive = (prices) => {
  return Object.entries(prices).sort((a, b) => b[1] - a[1])[0][0];
};

// console.log(mostExpensive(prices))
// 'cherry'

const mostExpensiveForOf = (prices) => {
  let maxFruit = "";
  let maxPrice = -Infinity;

  for (const [fruit, price] of Object.entries(prices)) {
    if (maxPrice < price) {
      maxFruit = fruit;
      maxPrice = price;
    }
  }
  return maxFruit;
};

// console.log(mostExpensiveForOf(prices))
// console.log(mostExpensiveForOf(prices))

const orders = [
  { user: "anna", amount: 30 },
  { user: "boris", amount: 50 },
  { user: "anna", amount: 20 },
  { user: "clara", amount: 10 },
  { user: "boris", amount: 25 },
  { user: "Kasparov", amount: 70 },
];

const totalByUser = (orders) => {
  const totals = {};

  for (let index = 0; index < orders.length; index++) {
    const order = orders[index];

    if (totals[order.user]) {
      totals[order.user] = totals[order.user] + order.amount;
    } else {
      totals[order.user] = order.amount;
    }
  }

  return totals;
};

// console.log(totalByUser(orders))
// { anna: 50, boris: 75, clara: 10 }

const totalByUserForOf = (orders) => {
  const totals = {};

  for (const order of orders) {
    totals[order.user] = (totals[order.user] ?? 0) + order.amount;
  }

  return totals;
};

// console.log('totalByUserForOf', totalByUserForOf(orders))

// const topCustomer = (orders) => {
//   const totals = totalByUserForOf(orders)
//   const bestCustomer = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]

//   return `${bestCustomer[0]} — у него сумма ${bestCustomer[1]} это больше всех`
// }

// console.log(topCustomer(orders))

const topCustomer = (orders) => mostExpensiveForOf(totalByUser(orders));

// задача 6. Поменять ключи и значения местами // { a: 1, b: 2 } → { 1: 'a', 2: 'b' }

const obj = { a: 1, b: 2, c: 3, d: 4 };
const swap = (obj) => {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => [value, key]));
};

// console.log(swap(obj))

// задача 7. Последнее появление пользователя через Map

const lastShown = (users) => {
  const lastUsers = new Map();
  const result = [];
  for (const user of users) {
    lastUsers.set(user.id, user);
  }
  lastUsers.forEach((user) => {
    result.push(user);
  });

  console.log([...lastUsers.values()]);

  return result;
};

// console.log(lastShown(users))

const map = new Map([
  ["anna", 50],
  ["boris", 75],
  ["clara", 10],
]);

// console.log(Object.fromEntries([...map]))

const stock = { apples: 10, pears: 4, plums: 7 };

const doubleStock = (stock) => {
  return Object.fromEntries(Object.entries(stock).map(([fruit, count]) => [fruit, count * 2]));
};

// console.log(doubleStock(stock))
// { apples: 20, pears: 8, plums: 14 }

const grades = { math: 5, history: 4, physics: 3, art: 5 };

const average = (grades) => {
  const gradesArr = Object.values(grades);
  if (!gradesArr.length) return 0;
  return gradesArr.reduce((sum, grade) => sum + grade, 0) / gradesArr.length;
};
// console.log(average(grades))
// console.log(average({}))
// 4.25

const ordersCount = (orders) => {
  const counts = {};

  for (let index = 0; index < orders.length; index++) {
    const element = orders[index];

    //   if (!countObj[element.user]) {
    //     countObj[element.user] = 1
    //   } else {
    //     countObj[element.user] = countObj[element.user] + 1
    //   }
    // counts[element.user] = counts[element.user] ? counts[element.user] + 1 : 1
    // or
    counts[element.user] = (counts[element.user] ?? 0) + 1;
  }
  return counts;
};

// console.log(ordersCount(orders))
// { anna: 2, boris: 2, clara: 1 }

const items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 3, name: "Item 3" },
  { id: 4, name: "Item 4" },
  { id: 5, name: "Item 5" },
  { id: 6, name: "Item 6" },
  { id: 7, name: "Item 7" },
  { id: 8, name: "Item 8" },
  { id: 9, name: "Item 9" },
  { id: 10, name: "Item 10" },
];

const byId = new Map();
for (let index = 0; index < items.length; index++) {
  const element = items[index];
  byId.set(element.id, element);
}

// console.log(byId.get(10))

const cheapNames = (prices, n) => {
  return Object.entries(prices)
    .filter(([_fruit, price]) => price < n)
    .map(([fruit]) => fruit);
};

// console.log(cheapNames(prices, 2))
// ['apple', 'banana']

// reduce

const numbersArray = [2, 3, 4, 13, 6, 3, -2];

const product = (numberArray) => numberArray.reduce((result, n) => result * n, 1);

// console.log(product(numbersArray))

const max = (numbersArray) => {
  return numbersArray.reduce((result, n) => Math.max(result, n), -Infinity);
};

// console.log(max(numbersArray))

const usersforReduce = [
  { id: 1, name: "Anna" },
  { id: 2, name: "Boris" },
  { id: 3, name: "Max" },
];

const namesById = (items) => {
  return items.reduce((acc, item) => {
    result[item.id] = item.name;

    return result;
  }, {});
};

// console.log(namesById(usersforReduce))
// { 1: 'Anna', 2: 'Boris' }

const countLetters = (word) => {
  return [...word.toLowerCase()].reduce((counts, letter) => {
    counts[letter] = counts[letter] ? counts[letter] + 1 : 1;
    return counts;
  }, {});
};

// console.log(countLetters('banana'))
// console.log(countLetters('Bob'))
// { b: 1, a: 3, n: 2 });

const sumEven = (numberArr) => {
  return numberArr.reduce((acc, n) => {
    // if (n % 2 === 0) {
    //   acc = acc + n
    // }
    // return acc

    return n % 2 === 0 ? acc + n : acc;
  }, 0);
};

// console.log(sumEven([1, 2, 3, 4, 5, 6, 2])) // 12

const flatten = (array) => {
  return array.reduce((arr, item) => {
    if (Array.isArray(item)) {
      arr.push(...flatten(item));
    } else {
      arr.push(item);
    }

    return arr;
  }, []);
};

// console.log(flatten([1, [1, 2, [-9, -8]], [3], [4, 5, [6, 7]]]))
// [1, 2, 3, 4, 5]

const stats = (arr) => {
  if (arr.length === 0) return null;

  const totals = arr.reduce(
    (result, item) => {
      result.sum += item;

      // or result.min = Math.min(result.min, item)
      // result.max = Math.max(result.max, item)
      if (result.max < item) {
        result.max = item;
      }
      if (result.min > item) {
        result.min = item;
      }

      return result;
    },
    { max: -Infinity, min: Infinity, sum: 0 },
  );

  return { ...totals, count: arr.length, avg: totals.sum / arr.length };
};

// console.log(stats([3, 9, 2, 12, 7, 0, -1, -100, 109]))
// { min: 2, max: 9, sum: 21 });

const chunk = (arr, n) => {
  let lenghtArray = [];

  return arr.reduce((chunks, item, index) => {
    lenghtArray.push(item);

    if (lenghtArray.length === n) {
      chunks.push(lenghtArray);
      lenghtArray = [];
    }

    if (arr.length - 1 === index && lenghtArray.length !== 0) {
      chunks.push(lenghtArray);
    }

    return chunks;
  }, []);
};

// console.log(chunk([-1, 1, 2, 3, 4, 5], 3))
// [[1, 2, 3], [4, 5, 6], [7]]

const chunk2 = (arr, size) =>
  arr.reduce((chunks, item) => {
    const last = chunks.at(-1);
    if (!last || last.length === size) {
      chunks.push([item]); // частей нет или последняя заполнена — начать новую
    } else {
      last.push(item); // иначе — добавить в последнюю
    }

    return chunks;
  }, []);

// console.log(chunk2([-1, 1, 2, 3, 4, 5], 2))

const groupBy = (items, keyFn) => {
  return items.reduce((groups, item) => {
    const key = keyFn(item);
    (groups[key] ??= []).push(item);
    return groups;
  }, {});
};

// console.log(groupBy(products, (p) => p.category));
// console.log(groupBy([1, 2, 3, 4, 5, 88, 11], (n) => (n % 2 === 0 ? "even" : "odd")));
// console.log(groupBy(["hi", "go", "hello", "hey", "yo", "lol"], (word) => word.length));
// console.log(groupBy(["apple", "avocado", "banana"], (word) => word[0]));
// ожидается { a: ['apple', 'avocado'], b: ['banana'] }

const findDuplicates = (arr) => {
  const search = {};

  for (const element of arr) {
    search[element] = (search[element] || 0) + 1;
  }

  return Object.entries(search)
    .filter(([_, count]) => count > 1)
    .map(([num]) => Number(num));
};

// console.log(findDuplicates([4, 0, 1, 2, 3, 4, 5, 2, 4, 0, 4, 2, 2]));
// [2, 4] — числа, которые встречаются больше одного раза, каждое по одному разу

const findDuplicatesSet = (arr) => {
  const seen = new Set();
  const duplicates = new Set();

  for (const n of arr) {
    if (seen.has(n)) {
      duplicates.add(n);
    }
    seen.add(n);
  }
  console.log(seen);

  return [...duplicates];
};

// console.log(findDuplicatesSet([4, 0, 1, 2, 3, 4, 5, 2, 4, 0, 4, 2, 2, 100]));

const onlyOnce = (arr) => {
  const counts = {};

  for (const n of arr) {
    counts[n] = (counts[n] ?? 0) + 1;
  }

  return arr.filter((n) => counts[n] === 1);
  // or
  return Object.entries(counts)
    .filter(([_, value]) => value === 1)
    .map(([n]) => Number(n));
};

// console.log(onlyOnce([1, 2, 3, 2, 4, 5, 4]));
// [1, 3, 5]

const activeNames = (users) => {
  return users
    .filter((user) => user.active)
    .map((user) => user.name)
    .sort((a, b) => a.localeCompare(b));
};

// console.log(activeNames(users));s
// ['Boris', 'Clara', 'Dan']

const difference = (a, b) => {
  const bSet = new Set(b);
  for (const n of a) {
    return a.filter((n) => bSet.has(n));
  }

  // return bSet;
};

// console.log(difference([1, 1, 1, 2, 3, 4, 5], [0, 3, 2, 4]));

// [1, 3, 5] — что есть в первом, но нет во втором

const mostFrequent = (arr) => {
  const counts = {};
  let bestCount = 0;
  let best;
  for (const n of arr) {
    counts[n] = (counts[n] ?? 0) + 1;
    if (bestCount < counts[n]) {
      bestCount = counts[n];
      best = n;
    }
  }

  return best;
};

// console.log(mostFrequent(["a", "c", "c", "a", "b", "c", "b", "c"]));

// 'a' — встречается 3 раза

const everyOther = (arr) => {
  return arr.filter((_, index) => index % 2 === 0);
};

// console.log(everyOther(["a", "b", "c", "d", "e"]));

// ['a', 'c', 'e'] — элементы с индексами 0, 2, 4

const firstPositions = (arr) => {
  return arr.map((el) => arr.indexOf(el));
};

// console.log(firstPositions(["a", "b", "a", "c", "b"]));

// [0, 1, 0, 3, 1]

const isFirstTime = (arr) => {
  return arr.map((el, index) => index === arr.indexOf(el));
};

// console.log(isFirstTime(["a", "b", "a", "c", "b"]));
// [true, true, false, true, false]

const unique2 = (arr) => {
  return arr.filter((el, index) => index === arr.indexOf(el));
};

// console.log(unique2(["a", "b", "a", "c", "b"]));

// ['a', 'b', 'c']

const uniqueIgnoreCase = (arr) => {
  return arr.filter((_, index) => index === arr.findIndex((el) => el.toLowerCase() === arr[index].toLowerCase()));
};

console.log(uniqueIgnoreCase(["Apple", "banana", "apple", "Banana", "cherry"]));
// ['Apple', 'banana', 'cherry']);

const users3 = [
  { id: 1, name: "Anna" },
  { id: 2, name: "Boris" },
  { id: 1, name: "Anna 2" },
  { id: 3, name: "Clara" },
];

const uniqueById2 = (arr) => {
  return arr.filter((user, index) => index === arr.findIndex((other) => other.id === user.id));
};
console.log(uniqueById2(users3));

// [{ id: 1, name: 'Anna' }, { id: 2, name: 'Boris' }, { id: 3, name: 'Clara' }]
