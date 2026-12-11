import (
    "math"
)

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}

func max1(a, b int) int {
    if a < b {
        return b
    }
    return a
}

func max(nums []int) int {
    ans := math.MinInt
    for _, num := range nums {
        if ans < num {
            ans = num
        }
    }
    return ans
}

func maxSumAfterPartitioning(arr []int, k int) int {
    
    memo := make(map[int]int, 0)

    var maxSumAfterPartitioningAt func(i int) int 
    maxSumAfterPartitioningAt = func(i int) int {
        if i >= len(arr) {
            return 0
        }

        if _, prs := memo[i]; prs {
            return memo[i]
        } 

        currMaxSum := 0
        currMax := arr[i]
        for j := 1; j <= k; j += 1 {
            if i + j - 1 >= len(arr) {
                break
            }
            currMax = max1(currMax, arr[min(len(arr) - 1, i + j - 1)])
            currMaxSum = max1(currMaxSum, currMax * j + maxSumAfterPartitioningAt(i + j))
        }
        
        memo[i] = currMaxSum
        
        return memo[i]
    }

    return maxSumAfterPartitioningAt(0)
}
