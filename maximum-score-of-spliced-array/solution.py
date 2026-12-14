class Solution:
    def maximumsSplicedArray(self, nums1: List[int], nums2: List[int]) -> int:
        def maximum_contiguous_subarray(nums1, nums2):
            max_sum = sum_ = -math.inf
            for n1, n2 in zip(nums1, nums2):
                sum_ = max(sum_ + n2 - n1, n2 - n1)
                max_sum = max(max_sum, sum_)

            return max(max_sum, 0)
            
        d1 = maximum_contiguous_subarray(nums1, nums2)
        d2 = maximum_contiguous_subarray(nums2, nums1)
        
        return max(sum(nums1) + d1, sum(nums2) + d2)
