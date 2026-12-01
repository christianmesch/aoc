const [,, inputFile, part = '1'] = process.argv;
const { inputs, collectors } = require('./utils');

const input = [...inputs
        .readInt(inputFile)
        .reduce(collectors.countBy, new Map())]
        .sort(([, a], [, b]) => b - a);

const solve = (start, end) => {
    return input
        .slice(start, end)
        .reduce((acc, [curr]) => acc * curr, 1);
};

const result = part === '1' 
    ? solve(0, 3)
    : solve(-3);

console.log(result);