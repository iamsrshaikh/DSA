function rightRotate(arr, k) {
  if (!Array.isArray(arr)) return "Invalid Input";

  if (arr.length === 0) return "Array is Empty";

  k = k % arr.length;

  const rotated = arr.slice(arr.length - k);
  const remaining = arr.slice(0, arr.length - k);

  return [...rotated, ...remaining];
}

console.log(rightRotate([1, 2, 3, 4, 5, 6, 7], 2));

function reverse(nums, start, end) {
  while (start < end) {
    [nums[start], nums[end]] = [nums[end], nums[start]];
    start++;
    end--;
  }
}

// Using reverse
function rightRotateUsingReverse(arr, n) {
  n = n % arr.length;

  //reverse the entire array
  reverse(arr, 0, arr.length - 1);

  //reverse first n elements
  reverse(arr, 0, n - 1);

  //reverse remaining elements
  reverse(arr, n, arr.length - 1);

  return arr;
}

console.log(rightRotateUsingReverse([1, 2, 3, 4, 5, 6, 7], 2));
