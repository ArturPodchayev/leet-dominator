func countValidSubarrays(nums []int, x int) int {
    var result int
    for i := 0; i < len(nums); i++ {
        var sum int
        for j := i; j < len(nums); j++ {
            sum += nums[j]
            if first(sum) == x && last(sum) == x {
                result++
            }
        }
    }
    return result
}

func first(a int) int {
    for a >= 10 {
        a /= 10
    }
    return a
}

func last(a int) int {
    return a % 10
}
