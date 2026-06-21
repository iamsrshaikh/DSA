//Two nested for loops => O(N²)

function twoSum(arr, target) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let result = {
    exist: "No",
    indices: [],
  };

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        result.exist = "YES";
        result.indices = [i, j];
        return result;
      }
    }
  }

  return result;
}

console.log(twoSum([2, 6, 5, 8, 11], 15));

//Using JS Map =>  O(N)

function twoSumMap(arr, target) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  const store = new Map();
  let result = {
    exist: "No",
    indices: [],
  };

  for (let i = 0; i < arr.length; i++) {
    const compliment = target - arr[i];

    if (store.has(compliment)) {
      result = {
        exist: "YES",
        indices: [store.get(compliment), i],
      };
    }

    store.set(arr[i], i);
  }

  return result;
}

console.log(twoSumMap([2, 6, 5, 8, 11], 19));

// Optimal Way

// We will keep a left pointer at the first index and a right pointer at the last index.
// Now until left < right, we will check the sum of arr[left] and arr[right].
// Now if the sum < target, we need bigger numbers and so we will increment the left pointer.
// But if sum > target, we need to consider lesser numbers and so we will decrement the right pointer.

function twoSumOptimal(arr, target) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let originalArrayIndices = arr.map((item, index) => [item, index]);
  let result = {
    exist: "No",
    indices: [],
  };

  originalArrayIndices.sort((a, b) => a[0] - b[0]);
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = originalArrayIndices[left][0] + originalArrayIndices[right][0];
    if (sum === target) {
      return (result = {
        exist: "YES",
        indices: [
          originalArrayIndices[left][1],
          originalArrayIndices[right][1],
        ],
      });
    } else if (sum < target) left++;
    else right--;
  }

  return result;
}

console.log(twoSumOptimal([11, 2, 6, 13], 8));
