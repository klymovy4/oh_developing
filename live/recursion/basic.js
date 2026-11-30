export const sumTo = (n) => {
  if (n === 1) return n;
  return n + sumTo(n - 1);
};

export const sumArray = (arr) => {
  if (arr.length === 0) return 0;
  return arr[0] + sumArray(arr.slice(1));
};

export const factorial = (n) => {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
};

export const reverse = (word) => {
  if (!word) return "";
  return reverse(word.slice(1)) + word[0];
};

export const deepSum = (arr) => {
  if (arr.length === 0) return 0;

  if (typeof arr[0] === "number") {
    return arr[0] + deepSum(arr.slice(1));
  }

  if (Array.isArray(arr[0])) {
    return deepSum(arr[0]) + deepSum(arr.slice(1));
  }
};

export const deepSumReduce = (arr) => {
  return arr.reduce((sum, element) => sum + (Array.isArray(element) ? deepSumReduce(element) : element), 0);
};

export const createCounter = (number) => {
  let n = number;

  return {
    increment: () => (n += 1),
    decrement: () => (n -= 1),
    reset: () => (n = number),
    value: () => n,
  };
};

export const countItems = (arr) => {
  if (arr.length === 0) return 0;

  if (typeof arr[0] === "number") {
    return 1 + countItems(arr.slice(1));
  }

  if (Array.isArray(arr[0])) {
    return countItems(arr[0]) + countItems(arr.slice(1));
  }

  return countItems(arr.slice(1));
};
