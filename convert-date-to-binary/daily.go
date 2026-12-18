func minimumCost(nums []int, cost []int, k int) int64 {
	var totalCost int64
	for _, c := range cost {
		totalCost += int64(c)
	}

	type line struct {
		c, b int64
	}
	penalty := int64(k)
	hull := make([]line, 1, len(nums))
	hull[0] = line{b: penalty * totalCost}

	var prefixNums, prefixCost int64
	for i, num := range nums {
		prefixNums += int64(num)
		prefixCost += int64(cost[i])

		for len(hull) > 1 && hull[0].b-hull[0].c*prefixNums >= hull[1].b-hull[1].c*prefixNums {
			hull = hull[1:]
		}
		best := hull[0].b + (prefixCost-hull[0].c)*prefixNums
		if i == len(nums)-1 {
			return best
		}

		// Each segment start adds k to the multiplier of every remaining cost.
		next := line{c: prefixCost, b: best + penalty*(totalCost-prefixCost)}
		for len(hull) > 1 {
			a, b := hull[len(hull)-2], hull[len(hull)-1]
			if (b.b-a.b)*(next.c-b.c) < (next.b-b.b)*(b.c-a.c) {
				break
			}
			hull = hull[:len(hull)-1]
		}
		hull = append(hull, next)
	}
	return 0
}
