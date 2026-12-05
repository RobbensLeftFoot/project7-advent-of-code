
//   and each letter is a question they answered "yes" to.
//   Part 1: per group, count questions ANYONE answered yes to; sum the counts.
//   Part 2: per group, count questions EVERYONE answered yes to; sum the counts.
// Approach: split into groups on blank lines, then into people on newlines.
//   Part 1 uses a Set to remove duplicate letters. Part 2 keeps only the
//   first person's letters that every other person also has.

// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input and remove Windows \r characters so blank lines are just "\n\n"
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').replace(/\r/g, '').trim();

// Split into groups on blank lines, then each group into an array of people (lines)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const groups = input.split('\n\n').map(group => group.split('\n'));

let part1 = 0;
let part2 = 0;

for (const people of groups) {
  // ---------- Part 1 ----------
  // join('') combines everyone's answers into one string, e.g. "abcxabcyabcz".
  // A Set only stores unique values, so duplicate letters are dropped automatically.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
  const anyone = new Set(people.join(''));
  part1 += anyone.size; // size = number of unique letters

  // ---------- Part 2 ----------
  // Take the first person's letters, and keep only those that EVERY person includes.
  // every() is true only if the test passes for all people
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
  // includes() checks if a string contains a letter
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
  const everyone = people[0].split('').filter(letter =>
    people.every(person => person.includes(letter))
  );
  part2 += everyone.length;
}

console.log('Part 1:', part1);
console.log('Part 2:', part2);