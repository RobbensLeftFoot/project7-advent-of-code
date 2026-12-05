
// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input and split it into lines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split('\n');

let part1 = 0;
let part2 = 0;

for (const line of lines) {
  // "1-3 a: abcde" split on spaces gives ["1-3", "a:", "abcde"]
  const [range, letterPart, password] = line.split(' ');

  // "1-3" split on "-" gives ["1", "3"]
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
  const [a, b] = range.split('-').map(Number);

  // "a:" -> take the first character to drop the colon
  const letter = letterPart[0];


  // split('') turns the password into an array of characters,
  // filter() keeps only the ones matching the letter, and .length counts them
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
  const count = password.split('').filter(ch => ch === letter).length;
  if (count >= a && count <= b) {
    part1++;
  }


  // Positions start at 1, but string indexes start at 0, so subtract 1
  const firstMatches = password[a - 1] === letter;
  const secondMatches = password[b - 1] === letter;

  // "Exactly one" means the two true/false values must be DIFFERENT
  // (true and false, or false and true). Both true or both false fails.
  if (firstMatches !== secondMatches) {
    part2++;
  }
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);

