func imin3(a, b, c int) int {
	m := b
	if a < b {
		m = a
	}
	if c < m {
		m = c
	}
	return m
}

func countPyramidsStep(row, nextRow []int) int {
	count := 0
	for i := 2; i < len(row); i++ {
		min := imin3(row[i-2], row[i-1], row[i])
		if nextRow[i-1] > 0 {
			nextRow[i-1] += min
			count += nextRow[i-1] - 1
		}
	}
	return count
}

func clearGrid(grid [][]int) {
	for i := 0; i < len(grid); i++ {
		for j := 0; j < len(grid[i]); j++ {
			if grid[i][j] > 1 {
				grid[i][j] = 1
			}
		}
	}
}

func countPyramids(grid [][]int) int {
	count := 0
	for i := len(grid) - 1; i > 0; i-- {
		count += countPyramidsStep(grid[i], grid[i-1])
	}
	clearGrid(grid)
	for i := 0; i < len(grid)-1; i++ {
		count += countPyramidsStep(grid[i], grid[i+1])
	}
	return count
}
