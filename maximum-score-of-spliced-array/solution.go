func maximumsSplicedArray(nums1 []int, nums2 []int) int {
    // Hàm tính tổng một mảng
    sum := func(nums []int) int {
        total := 0
        for _, num := range nums {
            total += num
        }
        return total
    }

    // Hàm tìm đoạn con lớn nhất bằng thuật toán Kadane
    kadane := func(gain []int) int {
        maxSum, currentSum := 0, 0
        for _, g := range gain {
            currentSum = max(currentSum+g, g)
            maxSum = max(maxSum, currentSum)
        }
        return maxSum
    }

    // Tính tổng ban đầu của nums1 và nums2
    sum1, sum2 := sum(nums1), sum(nums2)

    // Tính gain khi đổi từ nums1 sang nums2
    gain1 := make([]int, len(nums1))
    for i := 0; i < len(nums1); i++ {
        gain1[i] = nums2[i] - nums1[i]
    }

    // Tính gain khi đổi từ nums2 sang nums1
    gain2 := make([]int, len(nums2))
    for i := 0; i < len(nums2); i++ {
        gain2[i] = nums1[i] - nums2[i]
    }

    // Áp dụng thuật toán Kadane
    maxGain1 := kadane(gain1)
    maxGain2 := kadane(gain2)

    // Tính điểm số tối đa
    return max(sum1+maxGain1, sum2+maxGain2)

}
