class Solution {
    func validArrangement(_ pairs: [[Int]]) -> [[Int]] {

        var nodes = Set<Int>()
        var incnt = [Int: Int]()
        var edges = [Int: [Int]]()

        for p in pairs {
            nodes.insert(p[0])
            nodes.insert(p[1])
            incnt[p[1], default: 0] += 1
            edges[p[0], default: []].append(p[1])
        }

        let start = nodes.first {
            incnt[$0, default: 0] + 1 == edges[$0, default: []].count
        } ?? nodes.first!

        func find(_ start: Int = start) -> [Int] {
            var path = [start]

            while path.count <= nodes.count, var es = edges[path.last!] {
                let next = es.removeLast()
                edges[path.last!] = es.isEmpty ? nil : es
                path.append(next)
            }

            var i = path.count - 1

            while i >= 0, !edges.isEmpty {
                guard edges[path[i]]?.isEmpty == false else { i -= 1; continue }
                var cycle = find(path[i])
                path.insert(contentsOf: cycle.dropFirst(), at: i + 1)
            }

            return path
        }

        let path = find()

        return zip(path.dropLast(), path.dropFirst()).map { [$0, $1] }
    }
}
