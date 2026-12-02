export const test = async () => {
  console.log("старт", Date.now());
  //   await sleep(10000);
  console.log("финиш", Date.now());
};
// test();

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const fetchUser = (id) => sleep(1000).then(() => ({ id, name: `User ${id}` }));

export const loadSequential = async (ids) => {
  const users = [];
  for (const id of ids) {
    const user = await fetchUser(id);
    users.push(user);
  }

  return users;
};

export const loadParallel = (ids) => {
  const usersPromises = [];

  for (const id of ids) {
    usersPromises.push(fetchUser(id));
  }
  //   console.log(usersPromises);

  return Promise.all(usersPromises);
};

export const withTimeout = (promise, ms) => {
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms));

  return Promise.race([promise, timeout]);
};

export const request = () => {
  console.log(123);
};
