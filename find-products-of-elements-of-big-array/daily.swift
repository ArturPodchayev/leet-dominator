class Solution {
    func subArrayRanges(_ nums: [Int]) -> Int {

        guard nums.count > 2 else { return nums.max()! - nums.min()! }

        var res = 0

        for i in 0..<(nums.count - 1) {

            var mi = nums[i]
            var ma = nums[i]

            for j in (i + 1)..<nums.count {
                mi = min(mi, nums[j])
                ma = max(ma, nums[j])
                res += ma - mi
            }
        }

        return res
    }
}
