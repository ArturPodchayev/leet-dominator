class Solution {
    func minimumBuckets(_ hamsters: String) -> Int {
        if hamsters.contains("HHH") ||
            hamsters.hasPrefix("HH") ||
            hamsters.hasSuffix("HH") ||
            hamsters == "H" {
            return -1
        }
        var h = hamsters
        h = h.replacingOccurrences(of: "H.H", with: "F")
        h = h.replacingOccurrences(of: ".", with: "")
        return h.count
    }
}
