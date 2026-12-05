// Day 7: Handy Haversacks
// Problem: Each rule says which bags (and how many) a colored bag must contain.
//   Part 1: count how many colors can eventually contain a "shiny gold" bag.
//   Part 2: count how many individual bags are required inside one shiny gold bag.
// Approach: turn the rules into an object (color -> list of inner bags), then
//   use recursion (a function that calls itself) to follow bags inside bags.

// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input and split into lines (handles Windows \r\n line endings)
const lines = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/);

// Build the rules object, e.g. rules['light red'] = [{ count: 1, color: 'bright white' }, ...]
const rules = {};

for (const line of lines) {
  // "light red bags contain 1 bright white bag, 2 muted yellow bags."
  // splits into ["light red", "1 bright white bag, 2 muted yellow bags."]
  const [outer, contents] = line.split(' bags contain ');

  // Find every "number color color bag" piece with a regular expression:
  // (\d+) captures the number, (\w+ \w+) captures the two-word color.
  // matchAll() finds every match in the string (the g flag is required)
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
  // "no other bags." has no numbers, so it produces an empty list.
  rules[outer] = [];
  for (const match of contents.matchAll(/(\d+) (\w+ \w+) bag/g)) {
    rules[outer].push({ count: Number(match[1]), color: match[2] });
  }
}

// ---------- Part 1 ----------
// Can this color eventually hold a shiny gold bag?
// some() returns true if the test passes for AT LEAST ONE inner bag
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some
function canHoldGold(color) {
  return rules[color].some(inner =>
    // Either the inner bag IS shiny gold, or it can hold shiny gold (recursion)
    inner.color === 'shiny gold' || canHoldGold(inner.color)
  );
}

// Object.keys() gives an array of every bag color
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
const part1 = Object.keys(rules).filter(canHoldGold).length;
console.log('Part 1:', part1);

// ---------- Part 2 ----------
// How many bags are inside one bag of this color?
// For each inner bag: count * (1 for the bag itself + everything inside it)
function bagsInside(color) {
  let total = 0;
  for (const inner of rules[color]) {
    total += inner.count * (1 + bagsInside(inner.color));
  }
  return total; // empty bags return 0, which stops the recursion
}

console.log('Part 2:', bagsInside('shiny gold'));