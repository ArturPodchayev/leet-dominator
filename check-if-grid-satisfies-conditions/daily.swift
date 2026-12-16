class Solution {
  func longestSubarray(_ nums: [Int]) -> Int {
    min(nums.count, sequence(state: (0, -1)) {[n=nums.count] s -> Int? in
      let (l, pre) = s
      s = l<n ? ((l+1..<n).first{nums[$0-1] > nums[$0]} ?? n,l) : s
      return l<n ? (s.0-s.1) + (l-pre==1 || (s.0-s.1)==1 || nums[l-2]<=nums[l] || nums[l-1]<=nums[l+1] ? l-pre:1):nil
    }.max()!)
  }
}
