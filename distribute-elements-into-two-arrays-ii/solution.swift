class Solution {
    func resultArray(_ nums: [Int]) -> [Int] {
        var arr1 = [nums[0]]
        var arr2 = [nums[1]]
        var res1 = [nums[0]]
        var res2 = [nums[1]]
        
        for i in 2..<nums.count {
            let a1 = greaterCount(arr1, nums[i])
            let a2 = greaterCount(arr2, nums[i])
            // If greaterCount(arr1, nums[i]) > greaterCount(arr2, nums[i]), append nums[i] to arr1.
            // If there is still a tie, append nums[i] to arr1.
            if a1 > a2 || (a1 == a2 && arr1.count <= arr2.count) {
                let idx = bs(arr1, nums[i])
                arr1.insert(nums[i], at: idx)
                res1.append(nums[i])
            } else {
                // If greaterCount(arr1, nums[i]) < greaterCount(arr2, nums[i]), append nums[i] to arr2.
                let idx = bs(arr2, nums[i])
                arr2.insert(nums[i], at: idx)
                res2.append(nums[i])
            }
        }
        return res1 + res2
    }

    func greaterCount(_ arr: [Int], _ val: Int) -> Int {
        let count = arr.count - bs(arr, val)
        return count < 0 ? 0 : count
    }

    // upper bound binary search
    func bs(_ arr: [Int], _ t: Int) -> Int {
        var left = 0
        var right = arr.count-1
        var res = arr.count
        while left <= right {
            let mid = (left+right)/2
            if arr[mid] > t {
                res = mid
                right = mid - 1
            } else {
                left = mid + 1
            }
        }
        return res
    }
}
