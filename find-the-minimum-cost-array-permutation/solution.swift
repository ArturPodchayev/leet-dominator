class Solution {

    var val: [[Int]] = Array(repeating: Array(repeating: 0, count: 16384), count: 14)
    var dp: [[Int]] = Array(repeating: Array(repeating: -1, count: 16384), count: 14)
    
    func popcount(_ x: Int) -> Int {
        return x.nonzeroBitCount
    }
    
    func dfs(_ mask: UInt32, _ p: Int, _ nums: [Int]) -> Int {
        // If all numbers are used, return the distance from the current number to the first number
        if popcount(Int(mask)) == nums.count {
            return abs(p - nums[0])
        }
        
        // If dp[p][mask] is uncomputed (-1), calculate it
        if dp[p][Int(mask)] < 0 {
            dp[p][Int(mask)] = Int.max
            for n in 1..<nums.count {
                if (mask & (1 << n)) == 0 {
                    let newMask = mask | (1 << n)
                    let res_n = abs(p - nums[n]) + dfs(newMask, n, nums)
                    if res_n < dp[p][Int(mask)] {
                        dp[p][Int(mask)] = res_n
                        val[p][Int(mask)] = n
                    }
                }
            }
        }
        return dp[p][Int(mask)]
    }

    func findPermutation(_ nums: [Int]) -> [Int] {
        // Initialize dp array with -1
        dp = Array(repeating: Array(repeating: -1, count: 16384), count: 14)
        
        // Start the dfs with the first number included in the mask (1 << 0)
        dfs(1, 0, nums)
        
        // Build the result permutation from the val table
        var res: [Int] = [0]
        var mask: UInt32 = 1
        while popcount(Int(mask)) < nums.count {
            res.append(val[res.last!][Int(mask)])
            mask |= 1 << res.last!
        }
        
        return res
    }
}
