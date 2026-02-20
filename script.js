class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.capacity) {
      const leastUsedKey = this.cache.keys().next().value;
      this.cache.delete(leastUsedKey);
    }
  }
}
//

// --- CONTOH PENGGUNAAN ---
const cache = new LRUCache(2);

cache.put(1, 1);
// null
cache.put(2, 2);
// null
console.log(cache.get(1)); // 1
cache.put(3, 3);
// null (evict key 2)
console.log(cache.get(2)); // -1
cache.put(4, 4);
// null (evict key 1)
console.log(cache.get(1)); // -1
console.log(cache.get(3)); // 3
console.log(cache.get(4)); // 4
