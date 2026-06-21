//Brute force
function moveZeoresToEnd(arr) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let zeroes = [];
  let nonZeroes = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      nonZeroes.push(arr[i]);
    } else {
      zeroes.push(0);
    }
  }

  let result = [...nonZeroes, ...zeroes];

  return result;
}

console.log(moveZeoresToEnd([1, 0, 2, 3, 0, 4, 0, 1]));

// Optimal Approach - Two Pointers and swap array
function moveZeroesToEndOptimal(arr) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let firstZero = arr.findIndex((item) => item === 0);

  if (!firstZero) return arr;

  for (let i = firstZero + 1; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[firstZero], arr[i]] = [arr[i], arr[firstZero]];
      firstZero++;
    }
  }

  return arr;
}

console.log(moveZeroesToEndOptimal([1, 0, 2, 0, 0, 3, 0, 4, 0, 1, 6]));
