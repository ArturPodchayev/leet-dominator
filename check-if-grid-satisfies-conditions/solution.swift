class Solution {
    func satisfiesConditions(_ grid: [[Int]]) -> Bool {
        let set = Set(grid)
        if set.count != 1 {
            return false
        }

        if grid[0].count != 1 {
            for i in 0..<grid[0].count-1 {
                if grid[0][i] == grid[0][i+1] {
                    return false
                }
            }
        }
        return true
    }
}
