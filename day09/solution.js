// Day 9: Encoding Error
// Problem: After a preamble of 25 numbers, each number should be the sum of
//   two different numbers among the 25 numbers right before it.
//   Part 1: find the first number that breaks this rule.
//   Part 2: find a run of consecutive numbers (at least 2) that adds up to the
//           Part 1 answer, then add the smallest and largest numbers in that run.
// Approach: Part 1 checks every pair in the previous 25 numbers (like Day 1).
//   Part 2 tries each starting position and keeps adding numbers until the
//   total reaches or passes the target.

// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input, split into lines, and convert each line to a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const numbers = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/).map(Number);

// How many previous numbers to look at (use 5 when testing with the example)
const PREAMBLE = 25;

// Is "target" the sum of two different numbers in "list"?
function isSumOfTwo(list, target) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      // The two numbers must have different values
      if (list[i] !== list[j] && list[i] + list[j] === target) {
        return true;
      }
    }
  }
  return false;
}

// ---------- Part 1 ----------
let invalid;
for (let i = PREAMBLE; i < numbers.length; i++) {
  // slice() copies the 25 numbers right before position i
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
  const previous = numbers.slice(i - PREAMBLE, i);
  if (!isSumOfTwo(previous, numbers[i])) {
    invalid = numbers[i];
    break; // stop at the FIRST number that breaks the rule
  }
}
console.log('Part 1:', invalid);

// ---------- Part 2 ----------
// Try each starting position, adding numbers one at a time
for (let start = 0; start < numbers.length; start++) {
  let sum = 0;
  for (let end = start; end < numbers.length; end++) {
    sum += numbers[end];

    // Found a run of at least 2 numbers that adds up to the target
    if (sum === invalid && end > start) {
      const run = numbers.slice(start, end + 1);
      // Math.min / Math.max find the smallest and largest; ... spreads the array
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
      console.log('Part 2:', Math.min(...run) + Math.max(...run));
      return;
    }

    // Already past the target, so this start can't work; try the next one
    if (sum > invalid) break;
  }
}