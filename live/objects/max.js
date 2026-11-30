import { totalByUser } from './counting.js'

// -------------- Ключ с максимальным значением --------------

// Вариант 1: сортировка — O(n log n), коротко
export const mostExpensive = (prices) =>
  Object.entries(prices).sort((a, b) => b[1] - a[1])[0]?.[0]

// Вариант 2: один проход — O(n)
export const mostExpensiveForOf = (prices) => {
  let maxFruit = ''
  let maxPrice = -Infinity

  for (const [fruit, price] of Object.entries(prices)) {
    if (maxPrice < price) {
      maxFruit = fruit
      maxPrice = price
    }
  }

  return maxFruit
}

// Композиция: подсчёт сумм + поиск максимума
export const topCustomer = (orders) => mostExpensiveForOf(totalByUser(orders))
