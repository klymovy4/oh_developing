// -------------- Свои реализации методов массива --------------

export const myMap = (array, callback) => {
  const result = []

  for (let index = 0; index < array.length; index++) {
    result.push(callback(array[index], index, array))
  }

  return result
}

export const myFilter = (array, callback) => {
  const result = []

  for (let index = 0; index < array.length; index++) {
    if (callback(array[index], index, array)) {
      result.push(array[index])
    }
  }

  return result
}
