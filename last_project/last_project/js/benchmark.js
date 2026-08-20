// Simple benchmark comparing JS quicksort (recursive/iterative), mergesort, heapsort, and built-in sort
const { quicksort } = require('./quicksort');
const { mergesort, heapsort } = require('./other_sorts');

function timeFunc(fn, arr) {
  const t0 = process.hrtime.bigint();
  fn(arr);
  const t1 = process.hrtime.bigint();
  return Number(t1 - t0) / 1e9;
}

function benchOnce(n = 10000, repeats = 5) {
  const results = { quicksort_recursive: [], quicksort_iterative: [], merge: [], heap: [], builtin: [] };
  for (let r = 0; r < repeats; r++) {
    const a = Array.from({ length: n }, () => Math.random());
    results.quicksort_recursive.push(timeFunc(x => quicksort(x, { inplace: true, recursive: true }), a.slice()));
    results.quicksort_iterative.push(timeFunc(x => quicksort(x, { inplace: true, recursive: false }), a.slice()));
    results.merge.push(timeFunc(x => mergesort(x), a.slice()));
    results.heap.push(timeFunc(x => heapsort(x), a.slice()));
    results.builtin.push(timeFunc(x => x.sort((p, q) => p - q), a.slice()));
  }
  console.log(`n=${n}, repeats=${repeats}`);
  for (const k of Object.keys(results)) {
    const arr = results[k];
    const mean = arr.reduce((s, v) => s + v, 0) / arr.length;
    console.log(`${k}: ${mean.toFixed(6)} s (avg)`);
  }
}

if (require.main === module) {
  [1000, 5000, 20000].forEach(n => benchOnce(n, 5));
}
