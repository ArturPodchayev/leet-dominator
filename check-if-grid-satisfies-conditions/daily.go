func longestSubarray(n []int) int {
    if len(n) == 1 { return 1 }
    p, s := make([]int, len(n)), make([]int, len(n)) // prefix and suffix array
    p[0], s[len(s)-1] = 1, 1
    for i := 1; i < len(p); i++ {
        if n[i] >= n[i-1] { p[i] = p[i-1] + 1 } else { p[i] = 1 }
    }
    for i := len(n)-2; i >= 0; i-- {
        if n[i+1] >= n[i] { s[i] = s[i+1] + 1 } else { s[i] = 1 }
    }
    r := 2 // we can go for at least 2
    for i := 1; i < len(n)-1; i++ {
        r = max(r, p[i]+1, s[i]+1) // check current prefix, suffix and increase it by 2 (changing number to n[i+1] = n[i]+1)
        if n[i-1] <= n[i+1] { // if number in between can be reduced to increase curtrent subsequense
            r = max(r, p[i-1] + s[i+1] + 1) // combine prefix and suffix
        }
    }
    return r
}
