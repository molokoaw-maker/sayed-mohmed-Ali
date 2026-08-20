# JavaScript versions of sorting algorithms

Files:

- `quicksort.js` — in-place QuickSort (recursive and iterative)
- `other_sorts.js` — MergeSort and HeapSort
- `benchmark.js` — micro-benchmark using `process.hrtime.bigint()`
- `tests/run_tests.js` — lightweight Node-based test runner (no external dependencies)

Run tests:

```bash
node js/tests/run_tests.js
```

Run benchmark:

```bash
node js/benchmark.js
```

These scripts assume you have Node.js installed.
