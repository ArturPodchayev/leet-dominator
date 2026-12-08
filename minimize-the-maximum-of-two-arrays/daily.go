func minimumAverageDifference(nums []int) int {
	length := len(nums)
	if length == 1 {
		return 0
	}
	minIndex := 0
	minDif := 100001
	leftSum := 0
	var rightSum int
	for i := 0; i < length; i++ {
		rightSum += nums[i]
	}
	for index := 0; index < length; index++ {
		leftSum += nums[index]
		rightSum -= nums[index]
		rightCount := length - (index + 1)
		dif := (leftSum / (index + 1))
		if rightCount != 0 {
			dif -= rightSum / rightCount
			if dif < 0 {
				dif *= -1
			}
		}
		if minDif > dif {
			minDif = dif
			minIndex = index
			if dif == 0 {
				return index
			}
		}
	}
	return minIndex
}
