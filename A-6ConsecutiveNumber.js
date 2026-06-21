function conseCutiveNumber(arr, num) {
  if (!Array.isArray(arr)) return "Not an Array";

  if (arr.length <= 1) return -1;

  let count = 0;
  let streaks = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      count++;
    } else {
      if (count > 1) {
        streaks.push(count);
      }
      count = 0;
    }
  }

  if (count > 1) {
    streaks.push(count);
  }

  return { streaks, max_count: streaks.length ? Math.max(...streaks) : 0, num };
}

const result = conseCutiveNumber([1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1], 1);
const result1 = conseCutiveNumber([2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 0, 0, 1], 2);

console.log(
  `Consecutive occurrences of ${result.num}: ${result.streaks.join(", ")}`,
);
console.log(`Maximum consecutive ${result.num}'s: ${result.max_count}`);

console.log(
  `Consecutive occurrences of ${result1.num}: ${result1.streaks.join(", ")}`,
);
console.log(`Maximum consecutive ${result1.num}'s: ${result1.max_count}`);
