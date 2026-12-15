func dfs(land [][]int, i int, j int, r, c *int) {
	if i < 0 || j < 0 || i >= len(land) || j >= len(land[0]) || land[i][j] == 0 {
		return
	}

	land[i][j] = 0


    *r = max(i, r)
    *c = max(j, c)

	dfs(land, i+1, j, r, c)
	dfs(land, i, j+1, r, c)
}

func max(x int, y *int) int {
    if x > *y {
        return x
    }

    return *y
}

func findFarmland(land [][]int) [][]int {
	ans := [][]int{}

	for i := 0; i < len(land); i++ {
		for j := 0; j < len(land[0]); j++ {
			if land[i][j] == 1 {
				r1, c1 := i, j
				r2, c2 := -1, -1

				dfs(land, i, j, &r2, &c2)

				ans = append(ans, []int{r1, c1, r2, c2})
			}
		}
	}

	return ans
}
