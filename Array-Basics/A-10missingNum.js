// Time: O(n log n) because of sorting.
// Space: O(n) because of the copied array.

function findMissing(arr) {
  if (!Array.isArray(arr)) return "Invalid Input";

  if (arr.length === 0) return "Array is Empty";

  let tempArray = [...arr].sort((a, b) => a - b);

  for (let i = 0; i < tempArray.length - 1; i++) {
    if (tempArray[i] !== i + 1) return i + 1;
  }
}

console.log(findMissing([8, 2, 4, 5, 3, 7, 1]));
console.log(findMissing([2, 4, 5, 1]));

// Using Hashing - O(n) Time and O(n) Space
function findMissingHash(arr) {
  if (!Array.isArray(arr)) return "Invalid Input";

  const length = arr.length;

  if (length === 0) return "Array is Empty";

  const hash = new Array(length + 1).fill(0);

  for (let i = 0; i < length; i++) {
    hash[arr[i]]++;
  }

  for (let i = 1; i <= length + 1; i++) {
    if (hash[i] === 0) return i;
  }

  return -1;
}

console.log(findMissingHash([8, 2, 4, 5, 3, 7, 1]));
console.log(findMissingHash([2, 4, 5, 1]));
