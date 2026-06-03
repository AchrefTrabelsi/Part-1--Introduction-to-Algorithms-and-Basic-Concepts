/**
 * @file insertionSort.js
 * @description Implementation of the Insertion Sort algorithm in JavaScript.
 *
 * Insertion Sort works similarly to sorting playing cards in your hands:
 * - You start with one card (first element) and consider it sorted.
 * - For each new card you pick up, you compare it with cards already in hand
 *   and slide it into the correct position.
 *
 * Key points:
 *   - Uses TWO counters: outer counter `i` (current element) and inner counter `j` (scan left).
 *   - At each pass `i`, the subarray arr[0..i-1] is already sorted.
 *   - arr[i] (the "key") is inserted into its correct position within arr[0..i-1].
 *
 * Time Complexity:
 *   - Best case:    O(n)      — already sorted array
 *   - Average case: O(n²)
 *   - Worst case:   O(n²)     — reverse-sorted array
 *
 * Space Complexity: O(1) — in-place algorithm, no extra array needed
 *
 * @author  Your Name
 * @version 1.0.0
 */

/**
 * Sorts an array of numbers in ascending order using Insertion Sort.
 *
 * Algorithm outline:
 *  1. Start from index i = 1 (the second element).
 *  2. Save arr[i] as `key` — the element we want to place correctly.
 *  3. Use counter j = i - 1 to scan backwards through the sorted region arr[0..i-1].
 *  4. While arr[j] > key, shift arr[j] one position to the right (arr[j+1] = arr[j])
 *     and decrement j.
 *  5. When the loop ends, arr[j+1] is the correct slot — place key there.
 *  6. Repeat for all i up to arr.length - 1.
 *
 * @param {number[]} arr - The array of numbers to sort (modified in-place).
 * @returns {number[]} The same array, sorted in ascending order.
 *
 * @example
 * insertionSort([5, 2, 8, 1, 9]);   // returns [1, 2, 5, 8, 9]
 * insertionSort([]);                 // returns []
 * insertionSort([42]);               // returns [42]
 * insertionSort([3, 3, 1]);          // returns [1, 3, 3]  (stable)
 */
function insertionSort(arr) {
  // Outer counter i: iterates over each unsorted element starting at index 1.
  // At the beginning of each pass, arr[0..i-1] is already in sorted order.
  for (let i = 1; i < arr.length; i++) {

    // Save the current element as the "key" to be inserted into the sorted region.
    const key = arr[i];

    // Inner counter j: starts just before index i and scans left through sorted region.
    let j = i - 1;

    // Shift elements of arr[0..i-1] that are greater than key one position to the right.
    // This opens up the correct insertion slot for key.
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j]; // shift element right
      j--;                  // move inner counter left
    }

    // Insert key into its correct sorted position.
    // After the while loop, j points to the last element that is <= key,
    // so j+1 is the insertion index.
    arr[j + 1] = key;
  }

  return arr;
}


// ─── Helper: generate a random integer array ──────────────────────────────────

/**
 * Generates an array of `size` random integers between `min` and `max` (inclusive).
 *
 * @param {number} size - Number of elements.
 * @param {number} [min=1] - Minimum value (inclusive).
 * @param {number} [max=100] - Maximum value (inclusive).
 * @returns {number[]} Array of random integers.
 */
function randomArray(size, min = 1, max = 100) {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * (max - min + 1)) + min
  );
}


// ─── Demo ──────────────────────────────────────────────────────────────────────

const examples = [
  [5, 2, 8, 1, 9, 3],
  [10, 9, 8, 7, 6],   // worst case: reverse sorted
  [1, 2, 3, 4, 5],    // best case: already sorted
  [],                  // edge case: empty
  [42],                // edge case: single element
  [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5], // with duplicates
];

console.log("=== Insertion Sort Demo ===\n");

examples.forEach((arr, idx) => {
  const original = [...arr]; // copy before mutation
  const sorted   = insertionSort(arr);
  console.log(`Example ${idx + 1}:`);
  console.log(`  Input : [${original.join(", ")}]`);
  console.log(`  Output: [${sorted.join(", ")}]`);
  console.log();
});

// Random array demo
const rnd = randomArray(8);
console.log("Random array demo:");
console.log(`  Before: [${[...rnd].join(", ")}]`);  // note: rnd is mutated below
const sortedRnd = insertionSort([...rnd]);
console.log(`  After : [${sortedRnd.join(", ")}]`);

// ─── Exports (for use as a module) ────────────────────────────────────────────
// Uncomment the line below if using in a Node.js module environment:
// module.exports = { insertionSort, randomArray };