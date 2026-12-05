// Day 3: Toboggan Trajectory
// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the map and split into rows.
// or regular ones (\n), so no stray \r is left at the end of each row
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
const rows = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/);

// Every row has the same width
const width = rows[0].length;

// Count the trees hit when moving "right" columns and "down" rows each step
function countTrees(right, down) {
  let trees = 0;
  let col = 0;

  // Start at the top row and move down until past the bottom
  for (let row = 0; row < rows.length; row += down) {
    // % (remainder) wraps the column so the pattern "repeats" to the right
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
    if (rows[row][col % width] === '#') {
      trees++;
    }
    col += right;
  }
  return trees;
}

// ---------- Part 1 ----------
console.log('Part 1:', countTrees(3, 1));

// ---------- Part 2 ----------
// Multiply the tree counts for all five slopes together
const part2 =
  countTrees(1, 1) *
  countTrees(3, 1) *
  countTrees(5, 1) *
  countTrees(7, 1) *
  countTrees(1, 2);
console.log('Part 2:', part2);