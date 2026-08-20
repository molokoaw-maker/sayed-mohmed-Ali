// QuickSort implementations (recursive and iterative) in JavaScript
// Exports: quicksortRecursive(arr, options), quicksortIterative(arr, options), quicksort(arr, options)

function insertionSort(arr, left = 0, right = arr.length - 1) {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function medianOfThree(arr, a, b, c) {
  const A = arr[a], B = arr[b], C = arr[c];
  if (A < B) return (B < C) ? b : (A < C ? c : a);
  return (A < C) ? a : (B < C ? c : b);
}

function partition(arr, low, high, pivotChoice) {
  if (pivotChoice === 'median') {
    const mid = Math.floor((low + high) / 2);
    const m = medianOfThree(arr, low, mid, high);
    [arr[m], arr[high]] = [arr[high], arr[m]];
  }
  const pivot = arr[high];
  let i = low;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[high]] = [arr[high], arr[i]];
  return i;
}

function quicksortRecursive(arr, options = {}) {
  const { pivot = 'median', insertionThreshold = 16 } = options;
  function _qs(low, high) {
    while (low < high) {
      const size = high - low + 1;
      if (size <= insertionThreshold) {
        insertionSort(arr, low, high);
        break;
      }
      const p = partition(arr, low, high, pivot);
      const leftSize = p - low;
      const rightSize = high - p;
      if (leftSize < rightSize) {
        _qs(low, p - 1);
        low = p + 1;
      } else {
        _qs(p + 1, high);
        high = p - 1;
      }
    }
  }
  _qs(0, arr.length - 1);
  return arr;
}

function quicksortIterative(arr, options = {}) {
  const { pivot = 'median', insertionThreshold = 16 } = options;
  const stack = [[0, arr.length - 1]];
  while (stack.length) {
    const [low, high] = stack.pop();
    if (low >= high) continue;
    const size = high - low + 1;
    if (size <= insertionThreshold) {
      insertionSort(arr, low, high);
      continue;
    }
    const p = partition(arr, low, high, pivot);
    const leftSize = p - 1 - low;
    const rightSize = high - (p + 1);
    if (leftSize > rightSize) {
      if (low < p - 1) stack.push([low, p - 1]);
      if (p + 1 < high) stack.push([p + 1, high]);
    } else {
      if (p + 1 < high) stack.push([p + 1, high]);
      if (low < p - 1) stack.push([low, p - 1]);
    }
  }
  return arr;
}

function quicksort(inputArr, options = {}) {
  const { inplace = true, recursive = true } = options;
  const arr = inplace ? inputArr : inputArr.slice();
  if (recursive) return quicksortRecursive(arr, options);
  return quicksortIterative(arr, options);
}

module.exports = { quicksortRecursive, quicksortIterative, quicksort };
