class Solution {
    func minLights(_ lights: [Int]) -> Int {
        let n = lights.count
        var diff = Array(repeating: 0, count: n + 1)
        for i in 0..<n {
            let v = lights[i]
            if v > 0 {
                let left = max(0, i - v)
                let right = min(n - 1, i + v)
                diff[left] += 1
                diff[right + 1] -= 1
            }
        }
        var covered = Array(repeating: false, count: n)
        var cur = 0
        for i in 0..<n {
            cur += diff[i]
            covered[i] = cur > 0
        }
        var ans = 0
        var i = 0
        while i < n {
            if covered[i] {
                i += 1
                continue
            }
            ans += 1
            let j = min(i + 1, n - 1)
            i = min(n - 1, j + 1) + 1
        }
        return ans
    }
}
