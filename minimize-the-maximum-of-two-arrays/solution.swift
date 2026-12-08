class Solution {
    private func gcd(_ a: Int, _ b: Int) -> Int {
        return b == 0 ? a : gcd(b, a % b)
    }

    func minimizeSet(_ d1: Int, _ d2: Int, _ u1: Int, _ u2: Int) -> Int {
        var lo = 1, hi = Int(10e10)
        var ans = hi
        let lcm = (d1 * d2) / gcd(d1, d2)

        while lo <= hi {
            let mid = lo + (hi - lo) / 2
            let x = mid - mid / d1
            let y = mid - mid / d2
            let z = mid - mid / lcm

            if x < u1 || y < u2 || z < u1 + u2 {
                lo = mid + 1
            }
            else {
                ans = min(ans, mid)
                hi = mid - 1
            }
        }

        return ans
    }
}
