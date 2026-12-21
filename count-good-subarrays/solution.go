var left [100_000]int

func countGoodSubarrays(nums []int) int64 {
	n, count := len(nums), 0
	for i := range n {
		j := i - 1
		for j >= 0 && (nums[i]|nums[j]) == nums[i] {
			j -= left[j]
		}
		left[i] = i - j
		j = i + 1
		for j < n && nums[i] != nums[j] && (nums[i]|nums[j]) == nums[i] {
			j++
		}
        right := j - i
		count += left[i] * right
	}
	return int64(count)
}
