class Solution {
    func maximumBeauty(_ items: [[Int]], _ queries: [Int]) -> [Int] {
        // Sort items by price and queries by query value
        var items = items.sorted {$0[0] < $1[0]}
        var sorted_queries = [(Int,Int)]()
        for (i,query) in queries.enumerated(){
            sorted_queries.append((query,i))
        }
        sorted_queries = sorted_queries.sorted {$0.0 < $1.0}

        // Now we have a list of tuples, tuple = (query,index)
        var ret = [Int](repeating: 0, count: sorted_queries.count)
        var msf = 0
        var idx = 0
        
        // Assign the max seen so far to the index where the query was originally located
        for (query, i) in sorted_queries {
            while idx < items.count && items[idx][0] <= query{
                msf = max(msf,items[idx][1])
                idx+=1
            }
            ret[i] = msf
        }
        return ret
    }
}
