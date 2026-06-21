function removeDuplicates(arr) {
  let tempArray = arr.sort((a, b) => a - b);

  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 1, 2, 2, 2, 3, 3]));

// Print Unique
function printWithUnique(arr) {
  let index = 0;
  const seen = new Set();

  for (const item of arr) {
    if (!seen.has(item)) {
      seen.add(item);
      index++;
    }
  }

  return index;
}

console.log(printWithUnique([1, 1, 2, 2, 2, 3, 3]));

function optimalRemoveDuplicates(arr) {
  if (!Array.isArray(arr)) return "invalid input";

  if (arr.length === 0) return "Array is Empty";

  let counter = 0;

  for(let i = 1; i< arr.length ; i++){
    if(arr[counter] !== arr[i]){
        counter++;
        arr[counter] = arr[i];
    }
  }

  return {count: counter + 1 , arr};
}

let count = optimalRemoveDuplicates([1, 1, 2, 2, 2, 3, 3]).count;
let uniqueArray = optimalRemoveDuplicates([1, 1, 2, 2, 2, 3, 3]).arr.slice(0, count);

console.log(count, uniqueArray)
