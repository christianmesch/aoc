const args = process.argv;
const { inputs, math, Point, lists, sets } = require('./utils');

const distances = inputs
    .read(args[2])
    .map((row) => new Point(row.split(',').map(Number)))
    .reduce((acc, p, i, arr) => {
        if (i === arr.length - 1) return acc;

        arr.slice(i + 1).forEach((p2) => {
            const d = p.euclidean(p2);
            acc.push({dist: d, pair: [p, p2]});
        });

        return acc;
    }, [])
    .sort((a, b) => math.compareTo(a.dist, b.dist));

const solve = (singleCircuit = false) => {
    const circuits = [];

    for (let i = 0; singleCircuit || i < 1000; i++) {
        const connection = distances.shift();
        const indexes = lists.findAllIndexes(circuits, 
            (c) => c.has(connection.pair[0]) || c.has(connection.pair[1]));

        switch (indexes.length) {
            case 0:
                circuits.push(new Set(connection.pair));
            break;
            case 1:
                const c = circuits[indexes[0]];
                c.add(connection.pair[0]);
                c.add(connection.pair[1]);
            break;
            case 2:
                const set = circuits.splice(indexes[1], 1)[0];
                circuits[indexes[0]] = sets.union(circuits[indexes[0]], set);
            break;
        }

        if (circuits.length === 1 && circuits[0].size === 1000) {
            return connection.pair[0].x() * connection.pair[1].x();
        }
    }

    const sizes = circuits.map((c) => c.size).sort((a, b) => b - a);
    return sizes[0] * sizes[1] * sizes[2];
};

const solve2 = (singleCircuit = false) => {
    const parent = new Map();
    const size = new Map();

    const makeSet = (p) => {
        parent.set(p, p);
        size.set(p, 1);
    };

    const findSet = (p) => {
        if (p === parent.get(p)) return p;
        parent.set(p, findSet(p));
        return parent.get(p);
    };

    const unionSet = (a, b) => {
        const fa = findSet(a);
        const fb = findSet(b);

        if (fa != fb) {
            if (size.get(fa) < size.get(fb)) {
                const tmp = fa;
                fa = fb;
                fb = tmp;
            }

            parent.set(fb, fa);
            size.set(fa, size.get(fa) + size.get(fb));
        }
    };

    for (let i = 0; singleCircuit || i < 10; i++) {
        const { pair: [p1, p2] } = distances.shift();

        if (!parent.has(p1)) makeSet(p1);
        if (!parent.has(p2)) makeSet(p2);

        unionSet(p1, p2);
/*
        if (circuits.length === 1 && circuits[0].size === 1000) {
            return connection.pair[0].x() * connection.pair[1].x();
        }*/
    }

    const sizes = [...size.values].sort((a, b) => b - a);
    return sizes[0] * sizes[1] * sizes[2];
};

if (!args[3] || args[3] === '1') {
    console.log(solve2());
} else {
    console.log(solve(true));
}
