// Single Search
function linearSingleSearch(arr, num) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      return `${num} is present at the ${i} index of the array`;
    }
  }
}

//using Js inbuilt
function linearSingleSearchInbuilt(arr, num) {
  let index = arr.findIndex((item) => item == num);

  return `${num} is present at the ${index} index of the array`;
}

console.log(linearSingleSearch([1, 2, 3, 4, 5], 3));
console.log(linearSingleSearchInbuilt([1, 2, 3, 4, 5], 3));

// Linear Multiple Search
function linearMultipleSearch(arr, num) {
  let positions = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      positions.push(i);
    }
  }

  if (positions.length > 1) {
    return `${num} is present at the ${positions.join(",")}`;
  }
}

// Multiple Search using inbuilt

function linearMultipleSearchInbuilt(arr, num) {
  let indices = arr.reduce((acc, currVal, index) => {
    if (currVal === num) {
      acc.push(index);
    }

    return acc;
  }, []);

  if (indices.length > 1) {
    return `${num} is present at the ${indices.join(",")}`;
  }
}

console.log(linearMultipleSearch([1, 2, 3, 4, 3, 5], 3));
console.log(linearMultipleSearchInbuilt([1, 2, 3, 4, 3, 5], 3));
