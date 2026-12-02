class Solution {
    func smallestStringWithSwaps(_ s: String, _ pairs: [[Int]]) -> String {

        let prs = pairs.reduce(into: Array(repeating: [Int](), count: s.count)) {
            $0[$1[0]].append($1[1])
            $0[$1[1]].append($1[0])
        }

        var res = Array(s)
        var cmps = Array(repeating: -1, count: s.count)
        var cnt = 0

        for i in cmps.indices
            where cmps[i] == -1 {
                
                var stack = [i]

                while !stack.isEmpty {
                    let j = stack.removeLast()
                    cmps[j] = cnt
                    stack += prs[j].filter { cmps[$0] == -1 && !stack.contains($0) }
                }

                cnt += 1
            }
        
        for i in 0..<cnt {
            let cmp = cmps.indices.filter { cmps[$0] == i }
            let chrs = cmp.map({ res[$0] }).sorted()

            for j in cmp.indices {
                res[cmp[j]] = chrs[j]
            }
        }

        return String(res)
    }
}
