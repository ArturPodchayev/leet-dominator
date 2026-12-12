class Solution {
    func numSplits(_ s: String) -> Int {

        func cnt<S: Sequence>(_ s: S) -> [Int] where S.Element == String.Element {

            var buff = Set<Character>()
            var res = [0]

            for c in s {
                res.append(res.last!)

                if !buff.contains(c) {
                    buff.insert(c)
                    res[res.count - 1] += 1
                }
            }

            return res
        }

        return zip(cnt(s), cnt(s.reversed()).reversed())
            .filter { $0 == $1 }
            .count
    }
}
