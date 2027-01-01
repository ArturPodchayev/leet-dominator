func maximumAND(nums []int, k, m int) (ans int) {
	ops := make([]int, len(nums)) // Number of operations for each number
	maxWidth := bits.Len(uint(slices.Max(nums) + k/m))
	for bit := maxWidth - 1; bit >= 0; bit-- {
		target := ans | 1<<bit // Note: target includes the bits already set in ans
		for i, x := range nums {
			j := bits.Len(uint(target &^ x))
			// j-1 is the highest bit where target is 1 and x is 0
			mask := 1<<j - 1
			ops[i] = target&mask - x&mask
		}

		// Greedy: pick the smallest m operation counts
		slices.Sort(ops)
		sum := 0
		for _, x := range ops[:m] {
			sum += x
		}
		if sum <= k {
			ans = target // This bit of the answer can be set to 1
		}
	}
	return
}
