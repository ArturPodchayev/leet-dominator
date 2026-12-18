class Solution {
    func convertDateToBinary(_ date: String) -> String {
        date.split(separator: "-").map { String(Int($0, radix: 10)!, radix:2) }.joined(separator: "-")
    }
}
