class Solution {
    func appealSum(_ s: String) -> Int {
        var index = s.startIndex
        var cnt = 1
        var lastIndex = [s[index]:0]
        var result = cnt
        
        for i in 1..<s.count {
            index = s.index(after:index)
            let ch = s[index]
            if let j = lastIndex[ch] {
                cnt += i-j
            }
            else {
                cnt += i+1
            }
            result += cnt
            lastIndex[ch] = i
        }
        return result
    }
}
