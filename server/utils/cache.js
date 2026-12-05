// A tiny memory notebook: remembers recent AI answers for 10 minutes
const store = new Map();
const TTL = 10 * 60 * 1000;
const MAX_ITEMS = 200;

export const cacheGet = (key) => {
  const item = store.get(key);
  if (!item) return null;
  if (Date.now() > item.expires) {
    store.delete(key);
    return null;
  }
  return item.value;
};

export const cacheSet = (key, value) => {
  if (store.size >= MAX_ITEMS) store.delete(store.keys().next().value); // remove the oldest
  store.set(key, { value, expires: Date.now() + TTL });
};