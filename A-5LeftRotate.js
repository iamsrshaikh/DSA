function leftRotateByN(arr, n) {
  let rotated = [];
  let remaining = [];

  n = n % arr.length;

  for (let i = 0; i < arr.length; i++) {
    if (i < n) {
      rotated.push(arr[i]);
    } else {
      remaining.push(arr[i]);
    }
  }

  return [...remaining, ...rotated];
}

//Using slice
function leftRotateByNSlice(arr, n) {
  n = n % arr.length;

  return [...arr.slice(n), ...arr.slice(0, n)];
}

console.log(leftRotateByN([1, 2, 3, 4, 3, 5], 3));

// Using reverse

function reverse(nums, start, end) {
  while (start < end) {
    [nums[start], nums[end]] = [nums[end], nums[start]];
    start++;
    end--;
  }
}

function leftRotateReverse(arr, n) {
  n = n % arr.length;

  //reverse first n elements
  reverse(arr, 0, n - 1);

  //reverse remaining length - n elements
  reverse(arr, n, arr.length - 1);

  //reverse entire array;
  reverse(arr, 0, arr.length - 1);

  return arr;
}

console.log(leftRotateReverse([1, 2, 3, 4, 3, 5], 3));
