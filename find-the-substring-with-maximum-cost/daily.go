// Time: O(n)
// Space: O(1)
func isPrefixString(s string, words []string) bool {
    p1, p2 := 0, 0
    for _, word := range words {
        p1 = 0
        for p1 < len(word) {
            if p2 == len(s) || word[p1] != s[p2] {
                return false
            }

            p1++
            p2++
        }

        if p2 == len(s) {
            break
        }
    }

    if p2 < len(s) {
        return false
    }

    return true
}
