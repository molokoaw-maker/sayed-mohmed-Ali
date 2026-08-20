// MergeSort and HeapSort implementations in JavaScript

function mergesort(arr) {
  if (arr.length <= 1) return arr.slice();
  const mid = Math.floor(arr.length / 2);
  const left = mergesort(arr.slice(0, mid));
  const right = mergesort(arr.slice(mid));
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) out.push(left[i++]); else out.push(right[j++]);
  }
  while (i < left.length) out.push(left[i++]);
  while (j < right.length) out.push(right[j++]);
  return out;
}

function heapsort(arr) {
  // implement a simple binary heap (min-heap) backed heapsort
  const a = arr.slice();
  const n = a.length;
  // heapify
  function siftDown(start, end) {
    // maintain max-heap property for ascending sort
    let root = start;
    while (true) {
      let child = 2 * root + 1;
      if (child > end) break;
      if (child + 1 <= end && a[child] < a[child + 1]) child++;
      if (a[root] < a[child]) {
        [a[root], a[child]] = [a[child], a[root]];
        root = child;
      } else break;
    }
  }
  // build heap
  for (let start = Math.floor((n - 2) / 2); start >= 0; start--) siftDown(start, n - 1);
  // extract
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    siftDown(0, end - 1);
  }
  return a;
}

module.exports = { mergesort, heapsort };
