# QuickSort (JavaScript) — Implementation & Docs

This document describes the JavaScript sorting implementations included in `js/` and how to run the tests and benchmarks.

Files
- `js/quicksort.js` — QuickSort (recursive & iterative) with optimizations:
  - median-of-three pivot selection
  - insertion sort for small partitions (threshold = 16)
  - tail recursion elimination (recurse on smaller partition)
- `js/other_sorts.js` — MergeSort and HeapSort (max-heap)
- `js/benchmark.js` — micro-benchmark comparing implementations with built-in `Array.prototype.sort`
- `js/tests/run_tests.js` — lightweight test runner for Node (no external deps)

API / Usage
1. Require the module:

```js
const { quicksort, quicksortRecursive, quicksortIterative } = require('./quicksort');
const { mergesort, heapsort } = require('./other_sorts');
```

2. Sort an array in-place (recursive):

```js
const a = [3,5,2,6,1];
quicksortRecursive(a); // returns sorted array (same reference)
```

3. Use convenience wrapper (non-inplace copy):

```js
const out = quicksort(a, { inplace: false, recursive: true });
```

Running tests and benchmark
- Run tests (Node required):

```bash
node js/tests/run_tests.js
```

- Run benchmark:

```bash
node js/benchmark.js
```

How the QuickSort implementation works (high-level)
- Partition: Lomuto-style partitioning with pivot moved to `high` before partitioning.
- Pivot selection: median-of-three of `low`, `mid`, `high` to reduce worst-case behavior on sorted inputs.
- Small partitions: switch to insertion sort for partitions with length <= 16 to reduce overhead.
- Recursion control: tail recursion elimination — always recurse on the smaller partition and loop on the larger to keep stack depth O(log n) on average.

Complexity
- Average time: O(n log n)
- Worst-case time: O(n^2) (mitigated by pivot selection and randomized inputs)
- Space: O(log n) expected (in-place), O(n) worst-case without optimizations

Comparison notes
- `Array.prototype.sort` (JS built-in; often tuned in engine C/C++) will usually outperform these pure-JS implementations for large arrays.
- `mergesort` allocates intermediate arrays and is stable; `heapsort` is in-place but not stable.

Next steps / suggestions
- Add instrumentation (comparisons, swaps) for algorithmic comparisons independent of JS engine differences.
- Provide a browser-friendly bundle of `js/quicksort.js` to reuse in `web/index.html` instead of the demo implementation.
- Add `package.json` and optional Jest-based unit tests for integration with CI.

Contact
If you'd like a README or a single consolidated project-level documentation file, I can add that next.
