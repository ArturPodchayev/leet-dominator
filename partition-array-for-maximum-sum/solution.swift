class Solution {
    func maxSumAfterPartitioning(_ arr: [Int], _ k: Int) -> Int {
        (0...arr.count)
            .reduce(into: [Int]()) { res, i in
                let dp = (max(0, i - k)..<i)
                    .map { res[$0] + arr[$0..<i].max()! * (i - $0) }
                    .max()
                res.append(dp ?? 0)
            }
            .last!
    }
}
