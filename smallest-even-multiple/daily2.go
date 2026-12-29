func maxProfit(n int, edges [][]int, score []int) int {
    pre := make([]int, n)
    for _, e := range edges {
        u, v := e[0], e[1]
        pre[v] |= 1 << u
    }

    N := 1 << n
    dp := make([]int64, N)
    for i := range dp {
        dp[i] = math.MinInt64
    }
    dp[0] = 0

    for mask := 0; mask < N; mask++ {
        if dp[mask] == math.MinInt64 {
            continue
        }
        pos := bits.OnesCount(uint(mask)) + 1
        for v := 0; v < n; v++ {
            if (mask & (1 << v)) != 0 {
                continue
            }
            if (mask & pre[v]) == pre[v] {
                nm := mask | (1 << v)
                val := dp[mask] + int64(score[v]*pos)
                if val > dp[nm] {
                    dp[nm] = val
                }
            }
        }
    }

    return int(dp[N-1])
}
