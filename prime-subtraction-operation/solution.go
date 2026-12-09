func primeSubOperation(nums []int) bool {
	var (
		candidates [1001]uint8            // all numbers up to 1000
		primes     = make([]int, 0, 1001) // generated primes
		mx         = 0                    // max number in slice
	)

	for _, num := range nums {
		mx = max(mx, num)
	}

	// gen primes up to 1000
	i := 2
	for i*i < mx {
		primes = append(primes, i)
		for m := 2; i*m < mx; m++ {
			candidates[i*m] = 1
		}
		i++
		for i < len(candidates) && candidates[i] == 1 {
			i++
		}
	}
	for ; i < len(candidates) && i < mx; i++ {
		if candidates[i] == 0 {
			primes = append(primes, i)
		}
	}

	// subtract primes from array to make it increasing
	for i = len(nums) - 2; i >= 0; i-- {
		pick := -1
		diff := nums[i] - nums[i+1]
		if diff > -1 {
			for _, prime := range primes {
				if prime > diff {
					if prime < nums[i] {
						pick = prime
					}
					break
				}
			}
			if pick == -1 {
				// cannot find prime to make nums[i] < nums[i+1]
				return false
			}
			nums[i] -= pick
		}
	}

	return true
}
