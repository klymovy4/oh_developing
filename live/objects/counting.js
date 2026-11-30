// -------------- Шаблон «накопить по ключу» --------------

// Группировка по категории (конкретная версия; универсальная — groupBy в reduce/structures.js)
export const groupByCategory = (products) => {
  const groups = {}

  for (const product of products) {
    if (groups[product.category]) {
      groups[product.category].push(product)
    } else {
      groups[product.category] = [product]
    }
  }

  return groups
}

// \p{L} — любая буква любого алфавита, \p{N} — любая цифра
export const countWords = (text) => {
  const wordCounts = {}
  const words = text.toLowerCase().split(/\s+/)

  for (const word of words) {
    const cleanWord = word.replace(/[^\p{L}\p{N}]/gu, '')
    if (!cleanWord) continue
    wordCounts[cleanWord] = (wordCounts[cleanWord] ?? 0) + 1
  }

  return wordCounts
}

// -------------- Сумма заказов по пользователям --------------

// Вариант 1: обычный for и if/else
export const totalByUser = (orders) => {
  const totals = {}

  for (let index = 0; index < orders.length; index++) {
    const order = orders[index]

    if (totals[order.user]) {
      totals[order.user] = totals[order.user] + order.amount
    } else {
      totals[order.user] = order.amount
    }
  }

  return totals
}

// Вариант 2: for...of и ?? 0
export const totalByUserForOf = (orders) => {
  const totals = {}

  for (const order of orders) {
    totals[order.user] = (totals[order.user] ?? 0) + order.amount
  }

  return totals
}

// -------------- Количество заказов по пользователям --------------

export const ordersCount = (orders) => {
  const counts = {}

  for (const order of orders) {
    counts[order.user] = (counts[order.user] ?? 0) + 1
    // вариант: counts[order.user] = counts[order.user] ? counts[order.user] + 1 : 1
  }

  return counts
}

// -------------- Самый частый элемент --------------

// Максимум ищется прямо во время подсчёта, один проход
export const mostFrequent = (arr) => {
  const counts = {}
  let bestCount = 0
  let best

  for (const n of arr) {
    counts[n] = (counts[n] ?? 0) + 1
    if (bestCount < counts[n]) {
      bestCount = counts[n]
      best = n
    }
  }

  return best
}
