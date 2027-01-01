class Solution {
    func maximumAND(_ nums: [Int], _ k: Int, _ m: Int) -> Int {
        let n = nums.count
        var ops = Array(repeating: 0, count: n)
        var ans = 0

        let mx = nums.max() ?? 0
        let maxWidth = bitLen(mx + k / m)

        for bit in stride(from: maxWidth - 1, through: 0, by: -1) {
            let target = ans | (1 << bit)

            for i in 0..<n {
                let x = nums[i]
                let missing = target & ~x
                let j = missing == 0 ? 0 : bitLen(missing)
                let mask = j == 0 ? 0 : (1 << j) - 1
                ops[i] = (target & mask) - (x & mask)
            }

            ops.sort()
            var sum = 0
            for i in 0..<m { sum += ops[i] }
            if sum <= k { ans = target }
        }

        return ans
    }

    private func bitLen(_ x: Int) -> Int {
        if x == 0 { return 0 }
        return Int.bitWidth - x.leadingZeroBitCount
    }
}
