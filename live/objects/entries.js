// -------------- Объект → массив → обработка → объект --------------

export const doubleStock = (stock) =>
  Object.fromEntries(Object.entries(stock).map(([fruit, count]) => [fruit, count * 2]));

export const expensive = (prices, n) => Object.fromEntries(Object.entries(prices).filter(([, price]) => price > n));

export const cheapNames = (prices, n) =>
  Object.entries(prices)
    .filter(([, price]) => price < n)
    .map(([fruit]) => fruit);

export const swap = (obj) => Object.fromEntries(Object.entries(obj).map(([key, value]) => [value, key]));

// -------------- Только значения --------------

export const totalItems = (cart) => Object.values(cart).reduce((sum, count) => sum + count, 0);

export const average = (grades) => {
  const values = Object.values(grades);
  if (!values.length) return 0;
  return values.reduce((sum, grade) => sum + grade, 0) / values.length;
};

// -------------- Индекс по id через Map --------------

// Вариант 1: цикл и set
export const buildById = (items) => {
  const byId = new Map();

  for (const item of items) {
    byId.set(item.id, item);
  }

  return byId;
};

// Вариант 2: массив пар → Map
export const buildByIdShort = (items) => new Map(items.map((item) => [item.id, item]));

export const ordersWithNames = (users, orders) => {
  const usersById = new Map();
  for (const user of users) {
    usersById.set(user.id, user);
  }

  return orders.map((order) => {
    const name = usersById.get(order.userId)?.name ?? "Unknown";
    return { ...order, name };
  });
};
