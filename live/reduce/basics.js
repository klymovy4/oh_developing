// -------------- reduce в одно значение --------------

export const product = (numbers) => numbers.reduce((result, n) => result * n, 1)

export const max = (numbers) => numbers.reduce((result, n) => Math.max(result, n), -Infinity)

export const sumEven = (numbers) =>
  numbers.reduce((acc, n) => (n % 2 === 0 ? acc + n : acc), 0)

// Несколько показателей за один проход + досчитать после
export const stats = (arr) => {
  if (arr.length === 0) return null

  const totals = arr.reduce(
    (result, item) => {
      result.sum += item
      // вариант: result.min = Math.min(result.min, item)
      if (result.max < item) result.max = item
      if (result.min > item) result.min = item
      return result
    },
    { max: -Infinity, min: Infinity, sum: 0 },
  )

  return { ...totals, count: arr.length, avg: totals.sum / arr.length }
}
