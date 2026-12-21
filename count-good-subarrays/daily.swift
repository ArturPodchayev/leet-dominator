class Solution {
    func possiblyEquals(_ s1: String, _ s2: String) -> Bool {
        let a = Array(s1.utf8), b = Array(s2.utf8)
        let n = a.count, m = b.count
        let off = 1000, w = 2001
        var memo = [Int8](repeating: 0, count: (n + 1) * (m + 1) * w)
        func isDigit(_ c: UInt8) -> Bool { return c >= 49 && c <= 57 }
        func dfs(_ i: Int, _ j: Int, _ d: Int) -> Bool {
            if i == n && j == m { return d == 0 }
            let key = (i * (m + 1) + j) * w + d + off
            if memo[key] != 0 { return memo[key] == 1 }
            var res = false
            if i < n && isDigit(a[i]) {
                var v = 0
                var k = i
                while k < n && isDigit(a[k]) && !res {
                    v = v * 10 + Int(a[k] - 48)
                    k += 1
                    res = dfs(k, j, d + v)
                }
            } else if j < m && isDigit(b[j]) {
                var v = 0
                var k = j
                while k < m && isDigit(b[k]) && !res {
                    v = v * 10 + Int(b[k] - 48)
                    k += 1
                    res = dfs(i, k, d - v)
                }
            } else if d > 0 {
                if j < m { res = dfs(i, j + 1, d - 1) }
            } else if d < 0 {
                if i < n { res = dfs(i + 1, j, d + 1) }
            } else if i < n && j < m && a[i] == b[j] {
                res = dfs(i + 1, j + 1, 0)
            }
            memo[key] = res ? 1 : 2
            return res
        }
        return dfs(0, 0, 0)
    }
}
