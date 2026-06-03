


## Algorithm

```
function insertionSort(arr):
  for i = 1 to arr.length − 1:        ← outer counter i
    key = arr[i]
    j = i − 1                          ← inner counter j
    while j ≥ 0 and arr[j] > key:
      arr[j + 1] = arr[j]              ← shift right
      j = j − 1
    arr[j + 1] = key                   ← insert key
  return arr
```

### Two Counters

| Counter | Role |
|---------|------|
| `i` | Outer loop — selects the next unsorted element (`arr[i]`) |
| `j` | Inner loop — scans left through the sorted region `arr[0..i-1]` |

At the start of each outer pass `i`, the subarray `arr[0..i-1]` is guaranteed to be sorted. The algorithm picks `arr[i]` as the `key` and uses `j` to find and open the correct insertion slot.

---

## Complexity

| Case | Time | Space |
|------|------|-------|
| Best (already sorted) | O(n) | O(1) |
| Average | O(n²) | O(1) |
| Worst (reverse sorted) | O(n²) | O(1) |

- **In-place** — no extra array required.
- **Stable** — equal elements maintain their original relative order.
- **Adaptive** — runs faster on partially sorted data.

---

## Usage

### Run the demo

```bash
node insertionSort.js
```

Sample output:

```
=== Insertion Sort Demo ===

Example 1:
  Input : [5, 2, 8, 1, 9, 3]
  Output: [1, 2, 3, 5, 8, 9]

Example 2:
  Input : [10, 9, 8, 7, 6]
  Output: [6, 7, 8, 9, 10]

Example 3:
  Input : [1, 2, 3, 4, 5]
  Output: [1, 2, 3, 4, 5]
...
```

### Import as a module

Uncomment the `module.exports` line at the bottom of `insertionSort.js`, then:

```js
const { insertionSort, randomArray } = require('./insertionSort');

const arr = [64, 25, 12, 22, 11];
insertionSort(arr);
console.log(arr); // [11, 12, 22, 25, 64]
```

---

## File Structure

```
insertion-sort/
├── insertionSort.js   ← main implementation + demo
└── README.md          ← this file
```

---

## Code Walkthrough

```js
function insertionSort(arr) {
  // Outer counter i: each pass processes one new unsorted element
  for (let i = 1; i < arr.length; i++) {

    const key = arr[i];   // the element to be inserted
    let j = i - 1;        // inner counter j: starts just left of i

    // Shift elements greater than key one position to the right
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j]; // shift right
      j--;                  // move j left
    }

    // Place key in its correct sorted position
    arr[j + 1] = key;
  }
  return arr;
}
```

### Step-by-step trace on `[5, 2, 8, 1]`

| Pass (i) | key | j scans | Action | Array state |
|----------|-----|---------|--------|-------------|
| i = 1 | 2 | j=0: 5 > 2 → shift | insert 2 at 0 | `[2, 5, 8, 1]` |
| i = 2 | 8 | j=1: 5 < 8 → stop | insert 8 at 2 | `[2, 5, 8, 1]` |
| i = 3 | 1 | j=2,1,0: all > 1 → shift | insert 1 at 0 | `[1, 2, 5, 8]` |

---

## When to use Insertion Sort

Insertion Sort is a great choice when:

- The array is **small** (n < ~30) — low overhead beats asymptotically faster algorithms.
- The data is **nearly sorted** — O(n) performance in the best case.
- You need a **stable, in-place** sort with no extra memory.
- You are building a **hybrid sorter** (e.g., Timsort uses insertion sort on small runs).

Avoid it for large, randomly ordered datasets — prefer Merge Sort or Quick Sort there.

---

## License

MIT
