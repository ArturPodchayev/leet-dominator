class Solution {
    func splitArray(_ nums: [Int]) -> Int {
        var isPrime = [Bool](repeating: true, count: nums.count + 1)
        isPrime[0] = false; isPrime[1] = false
        var sumA = 0, sumB = 0
        for (i, num) in nums.enumerated() {
            if !isPrime[i] { sumB += num; continue }
            sumA += num
            for j in stride(from: i*i, to: nums.count + 1, by: i) {
                isPrime[j] = false
            }
        }
        return abs(sumA - sumB)
    }
}
