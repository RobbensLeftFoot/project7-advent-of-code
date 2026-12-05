
// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input. replace(/\r/g, '') removes Windows \r characters so blank lines are just "\n\n"
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
const input = fs.readFileSync(__dirname + '/input.txt', 'utf8').replace(/\r/g, '').trim();

// Split on blank lines (two newlines in a row) to get one chunk per passport
const chunks = input.split('\n\n');

// Turn each chunk into an object like { byr: '1937', ecl: 'gry', ... }
const passports = chunks.map(function (chunk) {
  const passport = {};
  // /\s+/ splits on any spaces or newlines, giving pieces like "ecl:gry"
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
  for (const pair of chunk.split(/\s+/)) {
    const [key, value] = pair.split(':');
    passport[key] = value;
  }
  return passport;
});

// The 7 required fields (cid is left out because it's optional)
const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

// Part 1 check: every required field exists in the passport
// every() returns true only if the test passes for ALL items
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
function hasAllFields(p) {
  return required.every(field => field in p);
}

// Helper: is value a number between min and max (inclusive)?
function between(value, min, max) {
  const n = Number(value);
  return n >= min && n <= max;
}

// Part 2 check: all fields present AND every value follows its rule
// test() checks whether a string matches a regular expression pattern
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
function hasValidValues(p) {
  if (!hasAllFields(p)) return false;

  // Years: exactly 4 digits and in range
  if (!/^\d{4}$/.test(p.byr) || !between(p.byr, 1920, 2002)) return false;
  if (!/^\d{4}$/.test(p.iyr) || !between(p.iyr, 2010, 2020)) return false;
  if (!/^\d{4}$/.test(p.eyr) || !between(p.eyr, 2020, 2030)) return false;

  // Height: a number followed by "cm" or "in", with different ranges for each
  if (/^\d+cm$/.test(p.hgt)) {
    if (!between(parseInt(p.hgt), 150, 193)) return false;
  } else if (/^\d+in$/.test(p.hgt)) {
    if (!between(parseInt(p.hgt), 59, 76)) return false;
  } else {
    return false; // no valid unit
  }

  // Hair color: # followed by exactly 6 characters from 0-9 or a-f
  if (!/^#[0-9a-f]{6}$/.test(p.hcl)) return false;

  // Eye color: must be one of these exact values
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
  if (!['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'].includes(p.ecl)) return false;

  // Passport ID: exactly 9 digits (leading zeros allowed, so check as text)
  if (!/^\d{9}$/.test(p.pid)) return false;

  return true;
}

// filter() keeps the passports that pass the check; .length counts them
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
console.log('Part 1:', passports.filter(hasAllFields).length);
console.log('Part 2:', passports.filter(hasValidValues).length);