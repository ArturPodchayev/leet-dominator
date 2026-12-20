class Solution {
    // Function to find products of elements for each query
    func findProductsOfElements(_ queries: [[Int]]) -> [Int] {
        var response = [Int](repeating: 0, count: queries.count)
        
        // Process each query individually
        for (i, query) in queries.enumerated() {
            let s = Int64(query[0]) // Start index
            let t = Int64(query[1]) + 1 // End index
            let mod = Int64(query[2]) // Modulo value
            response[i] = solve(s, t, mod) // Solve for the current query
        }
        
        return response
    }
    
    // Function to solve a single query
    private func solve(_ s: Int64, _ t: Int64, _ mod: Int64) -> Int {
        // Get the highest number x such that the sum of count of 
        // powers of 2 in integers in the range [0, x-1] is <= s
        let n1: Int64 = s > 0 ? getNextHigher(1, 100000_00000_00000, s) : 0
        var c1: [Int64] = s > 0 ? getLowerCounts(n1) : Array(repeating: 0, count: 51)
        adjust(&c1, n1, s) // Adjust counts for s
        
        // Get the highest number x such that the sum of count of 
        // powers of 2 in integers in the range [0, x-1] is <= t
        let n2: Int64 = getNextHigher(1, 100000_00000_00000, t)
        var c2: [Int64] = getLowerCounts(n2)
        adjust(&c2, n2, t) // Adjust counts for t
        
        // Calculate counts of each power of 2 in the desired range [s, t)
        for i in 0..<50 {
            c2[i] -= c1[i]
        }
        
        // Calculate powers of 2 modulo mod
        var pow = [Int64](repeating: 1, count: 50)
        for i in 1..<50 {
            pow[i] = (pow[i - 1] << 1) % mod
        }
        
        // Calculate the product of powers of 2
        var product: Int64 = 1
        var next: Int64 = 2
        c2[50] = 0
        
        // Iterate through each power of 2
        for i in 1..<50 {
            // Calculate remainder and division
            let remainder = Int((c2[i] * Int64(i)) % (Int64(i) + 1))
            let division = (c2[i] * Int64(i)) / (Int64(i) + 1)
            // Update product
            product = (product * pow[remainder]) % mod
            
            // Roll over the division to the next higher power of 2
            c2[i + 1] += division
            next <<= 1
        }
        
        // Calculate product for the highest power of 2
        var base = next % mod
        while c2[50] > 0 {
            if c2[50] % 2 == 1 {
                product = (product * base) % mod
            }
            base = (base * base) % mod
            c2[50] >>= 1
        }
        
        return Int(product % mod)
    }
    
    // Function to adjust counts
    private func adjust(_ counts: inout [Int64], _ x: Int64, _ target: Int64) {
        var index = 0
        var x = x
        // Increment counts until it matches target
        while counts[50] != target {
            if x == 0 {
                print("Error")
                break
            }
            if x % 2 != 0 {
                counts[index] += 1
                counts[50] += 1
            }
            x >>= 1
            index += 1
        }
    }
    
    // Function to get the next higher number for which the sum of count of 
    // powers of 2 is <= target
    private func getNextHigher(_ from: Int64, _ to: Int64, _ target: Int64) -> Int64 {
        if from == to {
            return from
        }
        let mid = from + (to + 1 - from) / 2
        let counts = getLowerCounts(mid)
        if counts[50] > target {
            return getNextHigher(from, mid - 1, target)
        } else {
            return getNextHigher(mid, to, target)
        }
    }
    
    // Function to get counts of each power of 2 less than x
    private func getLowerCounts(_ x: Int64) -> [Int64] {
        var counts = [Int64](repeating: 0, count: 51)
        var total: Int64 = 0
        var i = 0
        var next: Int64 = 1
        // Calculate counts for each power of 2
        while next < x {
            counts[i] = (x / (2 * next)) * next + max((x % (2 * next)) - next, 0)
            total += counts[i]
            i += 1
            next <<= 1
        }
        // Store total count at the end of the array
        counts[50] = total
        return counts
    }
}
