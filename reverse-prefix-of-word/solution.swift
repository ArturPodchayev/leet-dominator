class Solution {
    func reversePrefix(_ word: String, _ ch: Character) -> String {
        var r = 0
        var list = Array(word)
        while r < list.count, list[r] != ch {
            r += 1
        }
        guard r < list.count else { return word }
        var l = 0
        while l <= r {
            list.swapAt(l, r)
            l += 1
            r -= 1
        }
        return String(list)
    }
}
