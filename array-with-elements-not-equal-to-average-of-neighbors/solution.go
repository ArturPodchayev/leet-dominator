package main

func rearrangeArray(nums []int) []int {
	i := 1
	c := false
	for i < len(nums)-1 {
		if c {
			if nums[i] > nums[i-1] {
				nums[i-1], nums[i] = nums[i], nums[i-1]
			}
			if nums[i] > nums[i+1] {
				nums[i+1], nums[i] = nums[i], nums[i+1]
			}
		} else {
			if nums[i] < nums[i-1] {
				nums[i-1], nums[i] = nums[i], nums[i-1]
			}
			if nums[i] < nums[i+1] {
				nums[i+1], nums[i] = nums[i], nums[i+1]
			}
		}
		i++
		c = !c
	}
	return nums
}
