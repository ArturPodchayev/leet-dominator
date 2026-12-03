class Solution {
    func rearrangeArray(_ nums: [Int]) -> [Int] {
        var ans = [Int]()
        var sortedNums = nums.sorted {
            $0 < $1
        }
        let numsLength = nums.count

        var start = 0
        var end = numsLength - 1

        while start <= end {
            if start == end {
                ans.append(sortedNums[start])
                break
            }

            ans.append(sortedNums[start])
            ans.append(sortedNums[end])
            start = start + 1
            end = end - 1
        }

        return ans
    }
}
