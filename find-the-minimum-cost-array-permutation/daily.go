func longestArithmetic(nums []int) int {

    longest := func(nums []int) int {
        out := 3
        n := len(nums)
        lo, hi := 0, 1
        diff := nums[1]-nums[0]

        for hi < n {
            for hi < n && nums[hi]-nums[hi-1] == diff {
                hi++
            }
            out = max(out, hi-lo)

            if hi == n {
                break
            }

            out = max(out, hi-lo+1)
            bad := hi

            if hi+1 < n && nums[hi+1]-nums[hi-1] == 2*diff {
                hi += 2
                for hi < n && nums[hi]-nums[hi-1] == diff {
                    hi++
                }
                out = max(out, hi-lo)
                lo = bad+1
            } else {
                lo = hi-1
                diff = nums[hi]-nums[hi-1]
            }
        }

        return out
    }

    out := longest(nums)
    slices.Reverse(nums)

    return max(out, longest(nums))
}
