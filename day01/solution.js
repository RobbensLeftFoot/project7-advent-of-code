

// Load Node's built-in file system module to read the input file
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read input.txt from this folder as text ('utf8' gives a string, not a Buffer)
// __dirname is the folder this file lives in: https://nodejs.org/api/modules.html#__dirname
const input = fs.readFileSync(__dirname + '/input.txt', 'utf8');

// trim() removes any blank line at the end of the file
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// split('\n') breaks the text into an array of lines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// map(Number) converts each line from a string into a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const numbers = input.trim().split('\n').map(Number);

// The outer loop picks the first number. The inner loop starts at i + 1, so it
// only looks at numbers AFTER it (no number is paired with itself, and no pair is checked twice).
let part1;
for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] + numbers[j] === 2020) {
      part1 = numbers[i] * numbers[j];
    }
  }
}
console.log('Part 1:', part1);

// every trio i < j < k is checked once.
let part2;
for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    for (let k = j + 1; k < numbers.length; k++) {
      if (numbers[i] + numbers[j] + numbers[k] === 2020) {
        part2 = numbers[i] * numbers[j] * numbers[k];
      }
    }
  }
}
console.log('Part 2:', part2);