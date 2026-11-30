func longestSubarray(nums []int) int {
    var res, result int = 2, 2
    for a, b, i := nums[0], nums[1], 2; i < len(nums); i++ {
        if nums[i] == a+b {
            res++
            if res > result {
                result = res
            }
        } else {
            res = 2
        }
        a, b = b, nums[i]
    }
    return result
}
