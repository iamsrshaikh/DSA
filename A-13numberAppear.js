// Find the number that appears once, and the other numbers twice

// Brute Force => O(N*N)
function getSingleElement(arr) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count === 1) return arr[i];
  }

  return -1;
}

console.log(getSingleElement([4, 1, 2, 1, 2]));

//Using Hash Map => O(N)+O(N)+O(N)
function getSingleElementMap(arr) {
  if (!Array.isArray(arr)) return "invalid input";

  let n = arr.length;

  if (n === 0) return "Array is Empty";

  // Step 1: Find the maximum element
  let maxi = Math.max(...arr);

  // Step 2: Create hash array and initialize to 0
  let hash = new Array(maxi + 1).fill(0);

  // Step 3: Count frequency of each number
  for (let i = 0; i < n; i++) {
    hash[arr[i]]++;
  }

  // Step 4: Find and return the number with frequency = 1
  for (let i = 0; i < n; i++) {
    if (hash[arr[i]] === 1) return arr[i];
  }

  return -1; // fallback
}

console.log(getSingleElementMap([4, 1, 2, 1, 2]));



// Since the problem guarantees: Every element appears exactly twice except one, we can use XOR operator (^)

function getSingleElementOptimized(arr) {

    let xor = 0;

    for(let num of arr){
        xor ^= num;
    }

    return xor;
}

console.log(getSingleElementOptimized([4, 1, 2, 1, 2]));