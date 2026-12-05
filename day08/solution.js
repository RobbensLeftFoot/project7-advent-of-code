
// Load Node's built-in file system module
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const fs = require('fs');

// Read the input and split into lines (handles Windows \r\n line endings)
const lines = fs.readFileSync(__dirname + '/input.txt', 'utf8').trim().split(/\r?\n/);

// Turn each line like "jmp -3" into { op: 'jmp', arg: -3 }
// Number('+4') correctly gives 4, and Number('-3') gives -3
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
const program = lines.map(function (line) {
  const [op, arg] = line.split(' ');
  return { op: op, arg: Number(arg) };
});

// Run a program. Returns the accumulator and whether it finished normally.
function run(prog) {
  let acc = 0;              // the accumulator starts at 0
  let line = 0;             // which instruction we're on
  const visited = new Set(); // line numbers already run
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set

  // Keep going while we're still inside the program
  while (line < prog.length) {
    // If we've run this line before, it's an infinite loop, so stop
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
    if (visited.has(line)) {
      return { acc: acc, finished: false };
    }
    visited.add(line);

    const { op, arg } = prog[line];
    if (op === 'acc') {
      acc += arg;   // change the accumulator, then go to the next line
      line++;
    } else if (op === 'jmp') {
      line += arg;  // jump relative to the current line
    } else {
      line++;       // nop: do nothing, go to the next line
    }
  }

  // We ran past the last line, so the program finished
  return { acc: acc, finished: true };
}

// ---------- Part 1 ----------
console.log('Part 1:', run(program).acc);

// ---------- Part 2 ----------
// Try swapping each jmp/nop, one at a time
for (let i = 0; i < program.length; i++) {
  if (program[i].op === 'acc') continue; // acc lines are never changed

  // Make a copy of the program so the original stays unchanged
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
  const changed = program.map(instr => ({ op: instr.op, arg: instr.arg }));
  changed[i].op = changed[i].op === 'jmp' ? 'nop' : 'jmp';

  const result = run(changed);
  if (result.finished) {
    console.log('Part 2:', result.acc);
    break; // found the fix, stop searching
  }
}