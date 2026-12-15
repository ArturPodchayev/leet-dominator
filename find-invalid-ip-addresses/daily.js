const isRighter = ([x1, y1], [x2, y2]) => {
    if (y1 === y2) {
        return x1 > x2;
    }
    return y1 > y2;
}
const findBottomRight = (land, col, row, visited) => {

    if (visited.has(`${col}-${row}`) || row >= land.length || row < 0 || col >= land[row].length || col < 0) {
        return null;
    }

    if (land[row][col] === 0) return null;

    visited.add(`${col}-${row}`);

    const right = findBottomRight(land, col + 1, row, visited);
    const down = findBottomRight(land, col, row + 1, visited);

    if (!down) return right ? right : [row, col];

    if (!right) return down ? down : [row, col];



    return isRighter(down, right) ? down : right;
}
/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function (land) {
    const visited = new Set();
    const ans = []; 
    for (let i = 0; i < land.length; i++) {
        for (let j = 0; j < land[i].length; j++) {
            if (land[i][j] === 0) continue;
            if (visited.has(`${j}-${i}`)) continue;
            ans.push([i, j, ...findBottomRight(land, j, i, visited)])
        }

    }
    return ans;
};
