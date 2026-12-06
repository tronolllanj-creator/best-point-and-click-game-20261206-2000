export function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t = (t + 1831565813 | 0);
    let z = Math.imul(t ^ t >>> 15, t | 1);
    z = z + Math.imul(z ^ z >>> 7, z | 61);
    return ((z ^ z >>> 14) >>> 0) / 4294967296;
  };
}

export function createRng(seed) {
  const gen = mulberry32(seed);
  return {
    next() {
      return gen();
    },
    range(min, max) {
      return min + gen() * (max - min);
    },
    int(min, max) {
      return Math.floor(min + gen() * (max - min + 1));
    },
    pick(arr) {
      if (!arr || arr.length === 0) return undefined;
      return arr[Math.floor(gen() * arr.length)];
    }
  };
}
