class Solution {
    func minDeletion(_ s: String, _ k: Int) -> Int {
        //we need to delete the characters by ascending frequencies to achieve min deletions
        var freqMap = s.reduce(into: [:]) { $0[$1, default: 0] += 1 }
        guard freqMap.count > k else { return 0 }
        let sortedFreqMap = freqMap.sorted(by: { $0.value < $1.value } )
        return sortedFreqMap.map { $0.value }.dropLast(k).reduce(0, +)
    }
}
