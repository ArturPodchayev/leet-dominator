func numberOfPairs(nums1 []int, nums2 []int, diff int) int64 {
    n, offset := len(nums1), int(1e4) << 1
    buckets := make([]int, offset << 1 + 1)
    for i:=0; i<n; i++ {
        nums1[i] -= nums2[i]
    }
    ans, start := int64(0), math.MaxInt
    for i:=0; i<n; i++ {
        cnt := 0
        for j:=start; cnt < i && j<len(buckets) && j <= nums1[i] + offset + diff; j++ {
            ans += int64(buckets[j])
        }
        buckets[nums1[i]+offset]++
        cnt++
        if nums1[i]+offset < start {
            start = nums1[i]+offset
        }
    }
    return ans
}
