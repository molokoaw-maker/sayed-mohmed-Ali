// QuickSort implemented in JavaScript for demo UI

function quicksort(arr) {
  // in-place quicksort with median-of-three pivot
  function insertionSort(a, l, r) {
    for (let i = l + 1; i <= r; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= l && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
    }
  }

  function medianOfThree(a, i, j, k) {
    const A = a[i], B = a[j], C = a[k];
    if (A < B) return (B < C) ? j : (A < C ? k : i);
    return (A < C) ? i : (B < C ? k : j);
  }

  function partition(a, low, high) {
    const m = medianOfThree(a, low, Math.floor((low + high) / 2), high);
    [a[m], a[high]] = [a[high], a[m]];
    const pivot = a[high];
    let i = low;
    for (let j = low; j < high; j++) {
      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];
        i++;
      }
    }
    [a[i], a[high]] = [a[high], a[i]];
    return i;
  }

  function _qs(a, low, high) {
    while (low < high) {
      if (high - low + 1 <= 16) { insertionSort(a, low, high); break; }
      const p = partition(a, low, high);
      if (p - low < high - p) {
        _qs(a, low, p - 1);
        low = p + 1;
      } else {
        _qs(a, p + 1, high);
        high = p - 1;
      }
    }
  }

  _qs(arr, 0, arr.length - 1);
  return arr;
}

document.getElementById('sortBtn').addEventListener('click', () => {
  const raw = document.getElementById('input').value;
  try {
    const nums = raw.split(',').map(s => s.trim()).filter(s => s.length).map(Number);
    if (nums.some(x => Number.isNaN(x))) throw new Error('Input contains invalid number');
    const out = quicksort(nums.slice());
    document.getElementById('result').textContent = out.join(', ');
  } catch (err) {
    document.getElementById('result').textContent = 'Error: ' + err.message;
  }
});

document.getElementById('clearBtn').addEventListener('click', () => {
  document.getElementById('input').value = '';
  document.getElementById('result').textContent = '(sorted output will appear here)';
});
