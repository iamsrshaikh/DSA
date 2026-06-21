function unionOfArray(arr1, arr2) {
  let mergedArray = [...arr1, ...arr2].sort((a, b) => a - b);

  return [...new Set(mergedArray)];
}

console.log(unionOfArray([1,2,3,4,5] , [2,3,4,4,5]))
