// // Time Complexity O(n log n)
// function isSortedArray(arr) {
//   let sortedArray = [...arr].sort((a, b) => a - b);

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== sortedArray[i]) {
//       return "Array is not sorted";
//     }
//   }

//   return "Array is sorted in ASC order";
// }

// console.log(isSortedArray([1, 2, 3, 4, 5])); // Sorted
// console.log(isSortedArray([5, 4, 6, 7, 8])); // Not sorted
// console.log(isSortedArray([1, 5, 3, 4])); // Not sorted;

// // Traverse once and compare adjacent elements - O(n)
// function isOptimizedSortedArray(arr) {
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[i - 1]) {
//       return "Not sorted";
//     }
//   }

//   return "Sorted in ASC order";
// }

// console.log(isOptimizedSortedArray([1, 2, 3, 4, 5])); // Sorted
// console.log(isOptimizedSortedArray([5, 4, 6, 7, 8])); // Not sorted
// console.log(isOptimizedSortedArray([1, 5, 3, 4])); // Not sorted;

// // Compare every element with all elements after it. O(n²)

// function isSortedThirdWay(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (j = i + 1; j < arr.length; j++) {
//       if (arr[i] > arr[j]) {
//         return "Not Sorted";
//       }
//     }
//   }

//   return "Sorted";
// }

// console.log(isSortedThirdWay([1, 2, 3, 4, 5])); // Sorted
// console.log(isSortedThirdWay([5, 4, 6, 7, 8])); // Not sorted
// console.log(isSortedThirdWay([1, 5, 3, 4])); // Not sorted;

function isOptimizedSortedArrayWithOption(arr, option) {
  if (!Array.isArray(arr)) return "Invalid Array";
  if (!option) return "Provide Option";

  for (let i = 1; i < arr.length; i++) {
    let condition =
      option === "ASC" ? arr[i] < arr[i - 1] : arr[i] > arr[i - 1];
    if (condition) {
      return "Not sorted";
    }
  }

  return `Sorted in ${option} order`;
}

console.log(isOptimizedSortedArrayWithOption([1, 2, 3, 4, 5], 'ASC')); // ASC Sorted
console.log(isOptimizedSortedArrayWithOption([5, 4, 3, 2, 1], 'DSC')); // DSC Sorted
console.log(isOptimizedSortedArrayWithOption([5, 4, 6, 7, 8], 'DSC')); // Not sorted
console.log(isOptimizedSortedArrayWithOption([5, 4, 6, 7, 8], 'ASC')); // Not sorted
