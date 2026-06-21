// O(n log n)
function secondSmallLargeBrute(arr) {
  if (!Array.isArray(arr)) return "Not an Array";

  if (arr.length <= 1) return -1;

  let sortedArray = arr.sort((a, b) => a - b);

  let secondSmallest = sortedArray[1];
  let secondLargest = sortedArray[arr.length - 2];

  for (let i = 1; i < arr.length; i++) {
    if (sortedArray[i] !== sortedArray[i - 1]) {
      secondSmallest = sortedArray[i];
      break;
    }
  }

  for (let j = arr.length - 2; j >= 0; j--) {
    if (sortedArray[j] !== sortedArray[j + 1]) {
      secondLargest = sortedArray[j];
      break;
    }
  }

  return `Second Smallest: ${secondSmallest}
Second Largest: ${secondLargest}`;
}

console.log(secondSmallLargeBrute([1, 2, 1, 4, 5, 7, 7]));
console.log(secondSmallLargeBrute([]));
console.log(secondSmallLargeBrute([5]));

// using Set Method
const secondSmallLargeUsingSet = (arr) => {
  if (!Array.isArray(arr)) return "Not an Array";

  if (arr.length <= 1) return -1;

  // Removes duplicate items and sort it with unique values
  const sortedArray = [...new Set(arr)].sort((a, b) => a - b);

  const secondSmallest = sortedArray[1];
  const secondLargest = sortedArray[sortedArray.length - 2];

  return `Second Smallest: ${secondSmallest}
Second Largest: ${secondLargest}`;
};


console.log(secondSmallLargeUsingSet([1, 2, 1, 4, 5, 7, 7]));
console.log(secondSmallLargeUsingSet([]));
console.log(secondSmallLargeUsingSet([5]));


// Perform a single traversal to find the smallest and largest elements in the array.
// After that, traverse the array again to find the element just greater than the smallest element (this will be the second smallest).
// Similarly, find the element just smaller than the largest element (this will be the second largest).

function betterApproach(arr){
 if (!Array.isArray(arr)) return "Not an Array";

  if (arr.length <= 1) return -1;

  let smallest = Infinity;
  let secondSmallest = Infinity;
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i of arr){
    smallest = Math.min(smallest, i);
    largest = Math.max(largest, i)
  }

  for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] < secondSmallest && arr[i] !== smallest){
        secondSmallest = arr[i]
    }

    if(arr[i] > secondLargest && arr[i] !== largest){
        secondLargest = arr[i]
    }
  }

  return `Second Smallest: ${secondSmallest}
Second Largest: ${secondLargest}`;
}

console.log(betterApproach([1, 2, 1, 4, 5, 7, 7]));