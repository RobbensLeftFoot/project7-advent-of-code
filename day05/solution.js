
// Approach: "lower half/upper half" is how binary works, so replace F,L with 0
//   and B,R with 1. The whole 10-digit binary number equals the seat ID directly
//   (the first 7 digits are the row; multiplying by 8 shifts them left 3 binary places).

// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input and split into lines (handles Windows \r\n line endings)
const passes = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/);

// Convert each pass into its seat ID
const ids = passes.map(function (pass) {
  // replace F and L with 0, B and R with 1 (the g flag means "replace all")
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
  const binary = pass.replace(/[FL]/g, '0').replace(/[BR]/g, '1');

  // parseInt(text, 2) reads the text as a base-2 (binary) number
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
  return parseInt(binary, 2);
});

// ---------- Part 1 ----------
// Math.max() returns the largest number; ...ids spreads the array into separate arguments
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
console.log('Part 1:', Math.max(...ids));

// ---------- Part 2 ----------
// Sort the IDs from smallest to largest so neighbors are next to each other
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
ids.sort((a, b) => a - b);

// Look for a gap: if the next ID isn't exactly 1 more, the missing one is my seat
for (let i = 0; i < ids.length - 1; i++) {
  if (ids[i + 1] !== ids[i] + 1) {
    console.log('Part 2:', ids[i] + 1);
    break;
  }
}