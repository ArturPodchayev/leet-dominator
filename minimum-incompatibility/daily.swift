class Solution {
    func findCenter(_ edges: [[Int]]) -> Int {
        Set(edges[0]).intersection(Set(edges[1])).first ?? 0
    }
}
