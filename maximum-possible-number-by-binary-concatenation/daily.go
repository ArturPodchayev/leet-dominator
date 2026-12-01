const MAX_ANS = int64(2e9)

func nthUglyNumber(n, a, b, c int) int {
	left := int64(0)
	right := MAX_ANS
	result := int64(0)

	for left <= right {
		mid := left + (right-left)/2
		if count(mid, int64(a), int64(b), int64(c)) >= n {
			result = mid
			right = mid - 1
		} else {
			left = mid + 1
		}
	}

	return int(result)
}

func count(num, a, b, c int64) int {
	return int(num/a + num/b + num/c -
		num/lcm(int64(a), int64(b)) - num/lcm(int64(b), int64(c)) - num/lcm(int64(a), int64(c)) +
		num/lcm(int64(a), lcm(int64(b), int64(c))))
}

func gcd(a, b int64) int64 {
	for a != 0 {
		a, b = b%a, a
	}
	return b
}

func lcm(a, b int64) int64 {
	return a * b / gcd(a, b)
}
