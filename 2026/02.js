const [,, inputFile, part = '1'] = process.argv;
const { inputs } = require('./utils');

const input = inputs
  .readChars(inputFile);

const waypoints = 'roygbv';
const sorted = [...input].sort((a, b) => 'oygbvr'.indexOf(b) - 'oygbvr'.indexOf(a));
let pos = 0;

const calcSteps = (pos, nPos) => {
  if (pos === nPos) return waypoints.length;
  if (pos < nPos) return nPos - pos;
  return waypoints.length - pos + nPos;
};

const solve = (program) => {
  return program.reduce((acc, curr) => {
    const nPos = waypoints.indexOf(curr);
    const steps = acc + calcSteps(pos, nPos);
    pos = nPos;
    return steps;
  }, 0);
};

const result = part === '1'
    ? solve(input)
    : solve(sorted);

console.log(result);
