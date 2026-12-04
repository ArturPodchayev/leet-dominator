func firstMatchingIndex(s string) int {
    leftIndex := 0
	rightIndex := len(s) - 1
	for leftIndex <= rightIndex {
		if s[leftIndex] == s[rightIndex] {
			return leftIndex
		}

		leftIndex++
		rightIndex--
	}

	return -1
}
