const [,, inputFile, part = '1'] = process.argv;
const { inputs, Point, grids } = require('./utils');

const input = inputs
  .read(inputFile)
  .map(row => row.split(''));

const bounds = grids.toBounds(input);

const trees = input.flatMap((row, y) =>
  row.flatMap((cell, x) =>
    cell === '#' ? [new Point([x, y])] : []
  ));

const solve = (p1 = (a, b) => true) => {
  return trees.flatMap((a, i) =>
    trees.slice(i + 1)
      .filter(b => p1(a, b) && b.x() > a.x())
      .map(b => {
        const diff = b.remove(a);
        const c = b.add(diff.rotate('R'));
        const d = c.add(diff.rotate('R'));

        return { a, b, c, d };
      })
      .filter(({ c, d }) =>
        c.isInBounds(bounds) &&
        d.isInBounds(bounds) &&
        input[c.y()][c.x()] === '#' &&
        input[d.y()][d.x()] === '#'
      )
  ).length;
};

const result = part === '1'
    ? solve((a, b) => a.y() === b.y())
    : solve();

console.log(result);