/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var satisfiesConditions = function(grid) {
    let m = grid.length, n = grid[0].length; 
    for(let i=0; i<grid.length ; i++){
        for (let j=0; j<grid[0].length; j++){
            if (i<m-1 && grid[i][j] !== grid[i+1][j]) return false ; 
            if (j<n-1 && grid[i][j] === grid[i][j+1]) return false ; 
        }
    }
    return true;
};
