// Запуск: node main.js (или npm start)
// Раскомментируй блок, который хочешь посмотреть

import {
  unique,
  hasDuplicates,
  hasDuplicates2,
  uniqueByFilter,
  uniqueById,
  uniqueBySet,
  lastShown,
  lastShownSpread,
} from "./arrays/unique.js";
import {
  intersection,
  intersectionFilter,
  difference,
  findDuplicates,
  findDuplicatesSet,
  onlyOnce,
  onlyOnceByEntries,
  availableTitles,
  pairs,
} from "./arrays/sets.js";
import {
  everyOther,
  firstPositions,
  isFirstTime,
  unique2,
  uniqueIgnoreCase,
  uniqueById2,
  activeNames,
  firstUndoneIndex,
} from "./arrays/search.js";
import {
  doubleStock,
  expensive,
  cheapNames,
  swap,
  totalItems,
  average,
  buildById,
  buildByIdShort,
  ordersWithNames,
} from "./objects/entries.js";
import {
  groupByCategory,
  countWords,
  totalByUser,
  totalByUserForOf,
  ordersCount,
  mostFrequent,
} from "./objects/counting.js";
import { mostExpensive, mostExpensiveForOf, topCustomer } from "./objects/max.js";
import { product, max, sumEven, stats } from "./reduce/basics.js";
import { namesById, countLetters, flatten, chunk, chunk2, groupBy, countByFirstLetter } from "./reduce/structures.js";
import { myMap, myFilter } from "./implementations/myMap.js";
import {
  sumTo,
  sumArray,
  factorial,
  reverse,
  deepSum,
  deepSumReduce,
  countItems,
  createCounter,
  countCommentsReduce,
  countCommentsForOf,
  findCommentById,
  findCommentByIdStack,
  collectCommentIds,
  getMaxCommentDepth,
} from "./recursion/basic.js";

import { request, test, loadSequential, loadParallel, sleep, fetchUser, withTimeout } from "./promise/promise.js";

// -------------- Данные --------------

const products = [
  { id: 1, title: "iPhone", category: "smartphones", price: 999, inStock: true },
  { id: 2, title: "MacBook", category: "laptops", price: 1999, inStock: false },
  { id: 3, title: "Galaxy", category: "smartphones", price: 799, inStock: false },
  { id: 4, title: "Mascara", category: "beauty", price: 15, inStock: true },
];

const users = [
  { id: 1, name: "Anna", active: false },
  { id: 2, name: "Boris", active: true },
  { id: 1, name: "Anna 2", active: false },
  { id: 3, name: "Clara", active: true },
  { id: 2, name: "Boris (updated)", active: true },
];

const orders = [
  { user: "anna", amount: 30 },
  { user: "boris", amount: 50 },
  { user: "anna", amount: 20 },
  { user: "clara", amount: 10 },
  { user: "boris", amount: 25 },
];

const prices = { apple: 1.2, banana: 0.5, cherry: 3, mango: 2.5 };

const comments = [
  {
    id: 1,
    text: "Отличная статья",
    replies: [
      { id: 2, text: "Согласен", replies: [] },
      {
        id: 3,
        text: "Не совсем",
        replies: [{ id: 4, text: "Почему?", replies: [] }],
      },
    ],
  },
  { id: 5, text: "Спасибо", replies: [] },
  {
    id: 6,
    text: "Спасибо",
    replies: [
      {
        id: 7,
        text: "Не совсем",
        replies: [{ id: 8, text: "Почему?", replies: [] }],
      },
    ],
  },
];

// -------------- arrays/unique --------------

// console.log("unique", unique([1, 2, 2, 3, 1])); // [1, 2, 3]
// console.log("uniqueByFilter", uniqueByFilter([1, 2, 2, 3, 1])); // [1, 2, 3]
// console.log("uniqueById", uniqueById(users)); // Anna, Boris, Clara
// console.log("uniqueBySet", uniqueBySet(users)); // Anna, Boris, Clara
// console.log("lastShown", lastShown(users)); // Anna 2, Boris (updated), Clara
// console.log("lastShownSpread", lastShownSpread(users)); // то же
// console.log(hasDuplicates([1, 2, 3, 4]));
// console.log(hasDuplicates([1, 2, 2, 3, 4]));

// console.log(hasDuplicates2([1, 2, 3, 4]));
// console.log(hasDuplicates2([1, 2, 2, 3, 4]));

// -------------- arrays/sets --------------

// console.log("intersection", intersection([1, 2, 3, 4, 5], [4, 5, 6])); // [4, 5]
// console.log("intersectionFilter", intersectionFilter([1, 2, 3, 4, 5], [4, 5, 6])); // [4, 5]
// console.log("difference", difference([1, 2, 3, 4, 5], [2, 4])); // [1, 3, 5]
// console.log("findDuplicates", findDuplicates([4, 0, 1, 4, 2, 0, 2])); // [0, 2, 4]
// console.log("findDuplicatesSet", findDuplicatesSet([4, 0, 1, 4, 2, 0, 2])); // [4, 0, 2]
// console.log("onlyOnce", onlyOnce([5, 2, 3, 2, 4, 1, 4])); // [5, 3, 1]
// console.log("onlyOnceByEntries", onlyOnceByEntries([5, 2, 3, 2, 4, 1, 4])); // [1, 3, 5]
// console.log(availableTitles(products));

// -------------- arrays/search --------------

// const letters = ["a", "b", "a", "c", "b"];
// console.log("everyOther", everyOther(["a", "b", "c", "d", "e"])); // ['a', 'c', 'e']
// console.log("firstPositions", firstPositions(letters)); // [0, 1, 0, 3, 1]
// console.log("isFirstTime", isFirstTime(letters)); // [true, true, false, true, false]
// console.log("unique2", unique2(letters)); // ['a', 'b', 'c']
// console.log("uniqueIgnoreCase", uniqueIgnoreCase(["Apple", "banana", "apple", "Banana", "cherry"])); // ['Apple', 'banana', 'cherry']
// console.log("uniqueById2", uniqueById2(users)); // Anna, Boris, Clara
// console.log("activeNames", activeNames(users)); // ['Boris', 'Boris (updated)', 'Clara']
// console.log(
//   firstUndoneIndex([
//     { id: 1, done: true },
//     { id: 2, done: true },
//     { id: 3, done: true },
//     { id: 4, done: false },
//   ]),
// );

// console.log(pairs([1, 0, 3, 4, 5]));

// -------------- objects/entries --------------

// console.log("doubleStock", doubleStock({ apples: 10, pears: 4 })); // { apples: 20, pears: 8 }
// console.log("expensive", expensive(prices, 2)); // { cherry: 3, mango: 2.5 }
// console.log("cheapNames", cheapNames(prices, 2)); // ['apple', 'banana']
// console.log("swap", swap({ a: 1, b: 2 })); // { 1: 'a', 2: 'b' }
// console.log("totalItems", totalItems({ apple: 3, banana: 5, cherry: 2 })); // 10
// console.log("average", average({ math: 5, history: 4, physics: 3, art: 5 })); // 4.25
// console.log("buildById", buildById(products).get(2).title); // 'MacBook'
// console.log("buildByIdShort", buildByIdShort(products).get(2).title); // 'MacBook'
// console.log(
//   ordersWithNames(
//     [
//       { id: 1, name: "Anna" },
//       { id: 2, name: "Boris" },
//     ],
//     [
//       { userId: 2, amount: 50 },
//       { userId: 1, amount: 30 },
//       { userId: 2, amount: 20 },
//       { userId: 3, amount: 20 },
//     ],
//   ),
// );

// -------------- objects/counting --------------

// console.log("groupByCategory", groupByCategory(products));
// console.log("countWords", countWords("React, react! REACT. Привет мир привет")); // { react: 3, привет: 2, мир: 1 }
// console.log("totalByUser", totalByUser(orders)); // { anna: 50, boris: 75, clara: 10 }
// console.log("totalByUserForOf", totalByUserForOf(orders)); // то же
// console.log("ordersCount", ordersCount(orders)); // { anna: 2, boris: 2, clara: 1 }
// console.log("mostFrequent", mostFrequent(["a", "c", "c", "a", "b", "c"])); // 'c'

// -------------- objects/max --------------

// console.log("mostExpensive", mostExpensive(prices)); // 'cherry'
// console.log("mostExpensiveForOf", mostExpensiveForOf(prices)); // 'cherry'
// console.log("topCustomer", topCustomer(orders)); // 'boris'

// -------------- reduce/basics --------------

// console.log("product", product([2, 3, 4])); // 24
// console.log("max", max([-5, -2, -9])); // -2
// console.log("sumEven", sumEven([1, 2, 3, 4, 5, 6])); // 12
// console.log("stats", stats([3, 9, 2, 7])); // { max: 9, min: 2, sum: 21, count: 4, avg: 5.25 }
const counter = createCounter(10);

// console.log(counter.increment());
// console.log(counter.increment());
// console.log(counter.decrement());
// console.log(counter.decrement());
// console.log(counter.reset());

// console.log(countItems(["asd", 111, [2, 3], [4, [5, [6, 10]]]]));

// -------------- reduce/structures --------------

// console.log("namesById", namesById(users.slice(0, 2))); // { 1: 'Anna', 2: 'Boris' }
// console.log("countLetters", countLetters("banana")); // { b: 1, a: 3, n: 2 }
// console.log("flatten", flatten([1, [2, [3, [4]]], [5]])); // [1, 2, 3, 4, 5]
// console.log("chunk", chunk([1, 2, 3, 4, 5, 6], 3)); // [[1, 2, 3], [4, 5, 6]]
// console.log("chunk2", chunk2([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
// console.log(
//   "groupBy",
//   groupBy(["hi", "hello", "hey", "yo"], (word) => word.length),
// ); // { 2: [...], 3: [...], 5: [...] }
// console.log(countByFirstLetter(["", "Apple", "apple", "avocado", "banana", "blueberry", "cherry"]));

// -------------- implementations --------------

// console.log(
//   "myMap",
//   myMap([1, 2, 3], (n) => n * 2),
// ); // [2, 4, 6]
// console.log(
//   "myFilter",
//   myFilter([1, 2, 3, 4], (n) => n % 2 === 0),
// ); // [2, 4]

// -------------- recursion --------------

// console.log(sumTo(333));
// console.log(sumArray([3, 1, 4]));
// console.log(factorial(-2));
// console.log(reverse("hello word"));
// console.log(deepSum([[90], 1, [2, 3], [4, [5, 6], 4, 0]]));
// console.log(deepSumReduce([[90], 1, [2, 3], [4, [5, 6], 4, 0]]));
// console.log(countCommentsReduce(comments));
// console.log(countCommentsForOf(comments));
// console.log(findCommentById(comments, 3));
// console.log(findCommentByIdStack(comments, 8));
// console.log(collectCommentIds(comments));
console.log(getMaxCommentDepth(comments));

// -------------- promise --------------

// console.log(test());
// console.log(loadSequential([1, 2, 3]));
// console.log(await loadParallel([1, 2, 3, 4]));

// console.log(await withTimeout(fetchUser(1), 2000));
// console.log(await withTimeout(fetchUser(1), 900));

class HttpError extends Error {
  constructor(status, data) {
    super(`HTTP ${status}: ${data?.message ?? ""}`);
    this.status = status;
    this.data = data;
    this.name = "HttpError";
  }
}

const button = document.getElementById("fetchButton");
const loader = document.getElementById("loader");
const result = document.getElementById("result");
const input = document.getElementById("input");
const img = document.getElementById("img-response");

const requestUrl = async (url) => {
  const response = await fetch(url);
  const data = await response.json().catch(() => null);

  if (!response.ok) throw new HttpError(response.status, data);
  return data;
};

const handleFetchClick = async () => {
  const id = Number(input.value);
  if (!Number.isInteger(id) || id <= 0) {
    result.textContent = "Enter correct id";
    img.hidden = true;
    return;
  }

  loader.hidden = false;
  button.disabled = true;
  result.textContent = "";
  img.hidden = true;

  try {
    const product = await requestUrl(`https://dummyjson.com/products/${id}`);
    result.textContent = product.title;
    img.src = product.thumbnail;
    img.hidden = false;
    img.alt = product.title;
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      result.textContent = "No goods";
    } else if (error instanceof HttpError) {
      result.textContent = `Server error: ${error.status}`;
    } else {
      result.textContent = "No server connection";
    }
  } finally {
    loader.hidden = true;
    button.disabled = false;
  }
};

button.addEventListener("click", handleFetchClick);
