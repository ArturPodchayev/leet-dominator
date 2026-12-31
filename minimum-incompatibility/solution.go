
func minimumIncompatibility(nums []int, k int) int {
	mapCheck := make([][3]int, k)
	sort.Ints(nums)
	mapCheck[0][0] = nums[0]
	mapCheck[0][1] = nums[0]
	mapCheck[0][2] = 1
	return dfs(1, nums, mapCheck, len(nums)/k)
}
func dfs(index int, nums []int, mapCheck [][3]int, k int) int {
	ans := 0
	if index == len(nums) {
		for i := range mapCheck {
			ans += mapCheck[i][1] - mapCheck[i][0]
		}
		return ans
	}
	ans = -1
	for i := range mapCheck {
		if mapCheck[i][2] == k {
			continue
		}
		if mapCheck[i][2] > 0 && mapCheck[i][1] == nums[index] {
			continue
		}
		last := mapCheck[i][1]
		mapCheck[i][2]++
		mapCheck[i][1] = nums[index]
		if mapCheck[i][2] == 1 {
			mapCheck[i][0] = nums[index]
		}
		ansi := dfs(index+1, nums, mapCheck, k)
		if ansi != -1 && (ans == -1 || ans > ansi) {
			ans = ansi
		}
		mapCheck[i][2]--
		mapCheck[i][1] = last

		if mapCheck[i][2] == 0 {
			mapCheck[i][0] = 0
			break
		}
	}
	return ans
}
