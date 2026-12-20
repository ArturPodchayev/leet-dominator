func subArrayRanges(nums []int) int64 {
    
    var sum int64
    var max int
       
    for i, min := range nums {

        max = min
        for _, n := range nums[i+1:] {

            if max < n {
                max = n
            }

            if min > n {
                min = n
            }
            
            sum += int64(max - min)
        }
    }

    return sum
}
