// Lightweight test runner for Node (no external deps)
const assert = require('assert');
const { quicksort, quicksortRecursive, quicksortIterative } = require('../quicksort');
const { mergesort, heapsort } = require('../other_sorts');

function checkAllEqual(a) {
  const expected = a.slice().sort((p, q) => p - q);
  const arr1 = a.slice(); quicksortRecursive(arr1);
  if (JSON.stringify(arr1) !== JSON.stringify(expected)) {
    throw new Error(`quicksortRecursive failed. got=${JSON.stringify(arr1)} expected=${JSON.stringify(expected)}`);
  }
  const arr2 = a.slice(); quicksortIterative(arr2);
  if (JSON.stringify(arr2) !== JSON.stringify(expected)) {
    throw new Error(`quicksortIterative failed. got=${JSON.stringify(arr2)} expected=${JSON.stringify(expected)}`);
  }
  const qrec = quicksort(a.slice(), { inplace: false, recursive: true });
  if (JSON.stringify(qrec) !== JSON.stringify(expected)) {
    throw new Error(`quicksort(recursive wrapper) failed. got=${JSON.stringify(qrec)} expected=${JSON.stringify(expected)}`);
  }
  const qiter = quicksort(a.slice(), { inplace: false, recursive: false });
  if (JSON.stringify(qiter) !== JSON.stringify(expected)) {
    throw new Error(`quicksort(iterative wrapper) failed. got=${JSON.stringify(qiter)} expected=${JSON.stringify(expected)}`);
  }
  const m = mergesort(a);
  if (JSON.stringify(m) !== JSON.stringify(expected)) {
    throw new Error(`mergesort failed. got=${JSON.stringify(m)} expected=${JSON.stringify(expected)}`);
  }
  const h = heapsort(a);
  if (JSON.stringify(h) !== JSON.stringify(expected)) {
    throw new Error(`heapsort failed. got=${JSON.stringify(h)} expected=${JSON.stringify(expected)}`);
  }
}

function run() {
  console.log('Running JS tests...');
  const cases = [[], [1], [1,2,3,4,5], [5,4,3,2,1], [2,2,2,2]];
  for (const c of cases) {
    try {
      checkAllEqual(c);
    } catch (err) {
      console.error('Test failed for input:', c);
      try {
        const before = c.slice();
        const arr1 = c.slice(); quicksortRecursive(arr1);
        console.error(' after quicksortRecursive:', arr1);
        const arr2 = c.slice(); quicksortIterative(arr2);
        console.error(' after quicksortIterative:', arr2);
        console.error(' expected:', c.slice().sort((p,q)=>p-q));
      } catch (ex) {
        console.error('During debug printing, error:', ex);
      }
      throw err;
    }
  }
  checkAllEqual([2,2,2,2]);
  for (let i = 0; i < 50; i++) {
    const len = Math.floor(Math.random() * 200);
    const a = Array.from({ length: len }, () => Math.floor(Math.random() * 1000) - 500);
    checkAllEqual(a);
  }
  // larger
  const big = Array.from({ length: 2000 }, () => Math.random() * 1e6 - 5e5);
  const arr = big.slice(); quicksortRecursive(arr);
  assert.deepStrictEqual(arr, big.slice().sort((p,q)=>p-q));
  console.log('All JS tests passed.');
}

if (require.main === module) run();
