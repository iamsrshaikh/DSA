// Linear Scan
// Time Complexity = O(n)
const findLargest = (num) => {
  if (!Array.isArray(num)) return "invalid input";

  if (num.length === 0) return "Array is Empty";

  let largestNum = num[0];

  for (let i = 0; i < num.length; i++) {
    if (num[i] > largestNum) {
      largestNum = num[i];
    }
  }

  return largestNum;
};


// Brute Force (A brute force approach means solving a problem in the most straightforward way without optimization.)
// Time Complexity = O(nlogn)
const findLargestSort = (nums) => {
  if (!Array.isArray(nums)) return "invalid input";

  if (nums.length === 0) return "Array is Empty";

  // sort() mutates the original array, hence make a copy
  let sortedArray = [...nums].sort((a, b) => b - a);
  

  return sortedArray[0];
};

console.log(findLargest([-4, -3, 0, 1, -8]))
console.log(findLargestSort([8, 10, 5, 7, 9]));
