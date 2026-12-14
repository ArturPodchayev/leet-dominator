class Solution {
    func maximumsSplicedArray(_ nums1: [Int], _ nums2: [Int]) -> Int {
        let n = nums1.count
        let sum1 = nums1.reduce(0, +)
        let sum2 = nums2.reduce(0, +)
        if sum1 < sum2 {
            return maximumsSplicedArray(nums2, nums1)
        }
        var maxCur = 0
        var minCur = 0
        var maxGlobal = 0
        var minGlobal = 0

        for i in 0..<n {
            var curDiff = nums2[i] - nums1[i]
            maxCur = maxCur > 0 ? maxCur + curDiff : curDiff
            minCur = minCur < 0 ? minCur + curDiff : curDiff

            maxGlobal = max(maxCur, maxGlobal)
            minGlobal = min(minCur, minGlobal)
        }

        return max(sum1 + maxGlobal, sum2 - minGlobal)
    }
}
