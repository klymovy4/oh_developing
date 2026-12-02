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

export const countCommentsReduce = (array) => {
  return array.reduce((count, item) => {
    if (Array.isArray(item.replies)) {
      count += 1 + countCommentsReduce(item.replies);
    }

    return count;
  }, 0);
};

export const countCommentsForOf = (array) => {
  let total = 0;
  for (const item of array) {
    if (Array.isArray(item.replies)) {
      total += 1 + countCommentsForOf(item.replies);
      console.log("total", total);
    }
  }
  return total;
};

export const findCommentById = (comments, targetId) => {
  for (const item of comments) {
    if (targetId === item.id) {
      return item;
    }

    if (Array.isArray(item.replies)) {
      const found = findCommentById(item.replies, targetId);
      if (found) {
        return found;
      }
    }
  }
  return null;
};

export const findCommentByIdStack = (comments, targetId) => {
  const stack = [...comments];

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current || typeof current !== "object") continue;
    if (current.id === targetId) {
      return current;
    }
    if (Array.isArray(current.replies)) {
      stack.push(...current.replies);
    }
  }
  return null;
};

export const collectCommentIds = (comments) => {
  const ids = [];

  for (const item of comments) {
    if (item.id !== undefined) {
      ids.push(item.id);
    }

    if (Array.isArray(item.replies)) {
      ids.push(...collectCommentIds(item.replies));
    }
  }

  return ids;
};

export const getMaxCommentDepth = (comments) => {
  if (!Array.isArray(comments) || comments.length === 0) {
    return 0; // пустой массив имеет глубину 0
  }

  let maxDepth = 0;

  for (const item of comments) {
    if (!item || typeof item !== "object") continue;

    // 1. Узнай глубину вложенных ответов (если Array.isArray(item.replies), вызови getMaxCommentDepth(item.replies), иначе 0)
    const repliesDepth = Array.isArray(item.replies) ? getMaxCommentDepth(item.replies) : 0;

    // 2. Посчитай глубину текущего элемента с учётом его ответов (1 + repliesDepth)
    const currentDepth = 1 + repliesDepth;

    // 3. Обнови maxDepth через Math.max(maxDepth, currentDepth)
    maxDepth = Math.max(maxDepth, currentDepth);
  }

  return maxDepth;
};
