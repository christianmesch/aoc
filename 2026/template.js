const [,, inputFile, part = '1'] = process.argv;
const { inputs } = require('./utils');

const input = inputs
    .read(inputFile);

const part1 = () => {

};

const part2 = () => {

};

const result = part === '1' 
    ? part1()
    : part2();

console.log(result);