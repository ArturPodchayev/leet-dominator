class Solution {
    func maxSumOfThreeSubarrays(_ nums: [Int], _ k: Int) -> [Int] {
        var kSums: [Int] = [nums[0..<k].reduce(0,+)]
        for i in k..<nums.count {
            kSums.append(kSums.last! + nums[i] - nums[i-k])
        }
        var dp: [[Int]: Int] = [:]
        func getMaxSum(_ pos: Int, _ count: Int) -> Int {
            if count == 3 || pos > nums.count - k {
                return 0
            }
            if let sum = dp[[pos, count]] {
                return sum
            }
            let includedSum = kSums[pos] + getMaxSum(pos + k, count + 1)
            let skippedSum = getMaxSum(pos + 1, count)
            dp[[pos, count]] = max(includedSum, skippedSum)
            return dp[[pos, count]] ?? 0
        }
        var indices: [Int] = []
        var i = 0
        while i <= nums.count - k && indices.count < 3 {
            if (kSums[i] + getMaxSum(i+k,indices.count + 1)) >= (getMaxSum(i+1,indices.count)) {
                indices.append(i)
                i += k
            } else {
                i += 1
            }
        }
        return indices
    }
}
