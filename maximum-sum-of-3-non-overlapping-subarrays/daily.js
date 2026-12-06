/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {

    const adj = new Map();
    const indegree = new Map();
    const outdegree = new Map();

    // we build graph and calculate degrees
    for (const [u, v] of pairs) {

        if (!adj.has(u)) 
            adj.set(u, []);

        adj.get(u).push(v);

        outdegree.set(u, (outdegree.get(u) || 0) + 1);
        indegree.set(v, (indegree.get(v) || 0) + 1);
    }

    // we find starting node
    let start = pairs[0][0];

    for (const [node, degree] of outdegree) {
        const inD = indegree.get(node) || 0;

        if (degree - inD === 1) {
            start = node;
            break;
        }
    }

    // Hierholzer's algorithm
    const stack = [start];
    const path = [];

    while (stack.length) {

        const node = stack[stack.length - 1];

        if (adj.has(node) && adj.get(node).length > 0) {

            const nei = adj.get(node).pop();
            stack.push(nei);

        } else {

            path.push(stack.pop());

        }
    }

    path.reverse();

    // we convert vertex path into edge pairs
    const result = [];

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }

    return result;
};
