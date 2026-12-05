
// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input, split into lines, and convert each to a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const adapters = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/).map(Number);

// Sort from smallest to largest (a - b is needed to sort numbers correctly)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
adapters.sort((a, b) => a - b);

// Add the outlet (0) at the start and the device (highest + 3) at the end
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at
const chain = [0, ...adapters, adapters.at(-1) + 3];

// ---------- Part 1 ----------
// Using every adapter means going in sorted order, so check each pair of neighbors
let ones = 0;
let threes = 0;
for (let i = 1; i < chain.length; i++) {
  const gap = chain[i] - chain[i - 1];
  if (gap === 1) ones++;
  if (gap === 3) threes++;
}
console.log('Part 1:', ones * threes);

// ---------- Part 2 ----------
// ways[j] = number of different ways to reach joltage j.
// A Map stores key -> value pairs; .get() returns undefined if the key is missing
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const ways = new Map();
ways.set(0, 1); // there is exactly 1 way to "reach" the outlet: start there

for (let i = 1; i < chain.length; i++) {
  const j = chain[i];
  // Add up the ways to reach the adapters 1, 2, and 3 jolts below this one.
  // || 0 treats a missing adapter as 0 ways
  const total = (ways.get(j - 1) || 0) + (ways.get(j - 2) || 0) + (ways.get(j - 3) || 0);
  ways.set(j, total);
}

// The answer is the number of ways to reach the device (the last item in the chain)
console.log('Part 2:', ways.get(chain.at(-1)));