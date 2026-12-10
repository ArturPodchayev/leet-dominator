class Solution {
    func arrayChange(_ nums: [Int], _ operations: [[Int]]) -> [Int] {
        
        var res = nums
        var idx = nums
            .indices
            .reduce(into: Array(repeating: -1, count: 1000001)) { $0[nums[$1]] = $1 }
        
        for o in operations {
            res[idx[o[0]]] = o[1]
            idx[o[1]] = idx[o[0]]
        }

        return res
    }
}
