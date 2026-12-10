func arrayChange(nums []int, operations [][]int) []int {
      m := make(map[int]int, 0)
      for i, num := range nums {
          m[num]=i
      }
      for _, op := range operations {
          idx, found := m[op[0]]
          if found {
              nums[idx] = op[1]
              m[op[1]] = idx
          }
      }
    return nums
}
