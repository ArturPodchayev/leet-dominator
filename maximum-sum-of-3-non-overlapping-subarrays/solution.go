type Sum struct {
	sum     int32
	indices [3]int16
}

func maxSumOfThreeSubarrays(nums []int, k int) []int {
	dp := make([][4]Sum, k+1)
	var sum int
	for _, num := range nums[:k-1] {
		sum += num
	}
	for l, r := 0, k-1; r < len(nums); l, r = l+1, r+1 {
		sum += nums[r]
		for i := range 3 {
			if tmpSum := int32(sum) + dp[l%(k+1)][i].sum; tmpSum > dp[r%(k+1)][i+1].sum {
				dp[(r+1)%(k+1)][i+1] = Sum{
					sum:     tmpSum,
					indices: dp[l%(k+1)][i].indices,
				}
				dp[(r+1)%(k+1)][i+1].indices[i] = int16(l)
			} else {
				dp[(r+1)%(k+1)][i+1] = dp[r%(k+1)][i+1]
			}
		}
		sum -= nums[l]
	}
	result := []int{
		int(dp[len(nums)%(k+1)][3].indices[0]),
		int(dp[len(nums)%(k+1)][3].indices[1]),
		int(dp[len(nums)%(k+1)][3].indices[2]),
	}
	return result
}
