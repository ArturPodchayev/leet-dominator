class Solution {
func findFarmland(_ land: [[Int]]) -> [[Int]] {
    var land = land
    let height = land.count
    let width = land[0].count
    var groups: [[Int]] = []
    var marker = 0
    var count = 0
    for row in 0..<height {
        for col in 0..<width {
            if land[row][col] == 1 {
                if row > 0, land[row - 1][col] != 0 {
                    marker = land[row - 1][col]
                    groups[marker - 2][2] = row
                } else if col > 0, land[row][col - 1] != 0 {
                    marker = land[row][col - 1]
                    groups[marker - 2][3] = col
                } else {
                    groups.append([row, col, row, col])
                    marker = count + 2
                    count += 1
                }
                land[row][col] = marker
            }
        }
    }
    return groups
}
}
