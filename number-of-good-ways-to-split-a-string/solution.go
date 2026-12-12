func numSplits(s string) int {
    left, right := make([]int, len(s)), make([]int, len(s))
    countDistincts(s, left, 0, len(s), 1)
    countDistincts(s, right, len(s) - 1, -1, -1)
    ways := 0
    for i := 1; i < len(s); i++ {
        if left[i-1] == right[i] {
            ways++
        }
    }
    return ways
}

func countDistincts(s string, arr []int, start, end, inc int) {
    set := make(map[rune]bool)
    count := 0
    for i := start; i != end; i += inc {
        c := rune(s[i])
        if !set[c] {
            count++
        }
        arr[i] = count
        set[c] = true
    }
}
