from typing import List

class Solution:
    def maxSumOfThreeSubarrays(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)

        # Handle cases where input is invalid for 3 subarrays of length k
        if n < 3 * k:
            return []

        # Calculate sum of every k-length subarray
        subarray_sums = [0] * (n - k + 1)
        current_sum = sum(nums[:k])
        subarray_sums[0] = current_sum
        for i in range(k, n):
            current_sum += nums[i] - nums[i - k]
            subarray_sums[i - k + 1] = current_sum

        # Determine best indices for left and right intervals
        left = [0] * len(subarray_sums)
        right = [0] * len(subarray_sums)

        # Populate the left array with best starting indices for subarrays ending at or before each index
        best_left = 0
        for i in range(len(subarray_sums)):
            if subarray_sums[i] > subarray_sums[best_left]:
                best_left = i
            left[i] = best_left

        # Populate the right array with best starting indices for subarrays starting at or after each index
        best_right = len(subarray_sums) - 1
        for i in range(len(subarray_sums) - 1, -1, -1):
            if subarray_sums[i] >= subarray_sums[best_right]:
                best_right = i
            right[i] = best_right

        # Find the maximum sum of three subarrays
        max_sum = float('-inf')
        result = [-1, -1, -1]
        for middle in range(k, len(subarray_sums) - k):
            l = left[middle - k]  # Best left subarray ending before the middle
            r = right[middle + k]  # Best right subarray starting after the middle
            total = subarray_sums[l] + subarray_sums[middle] + subarray_sums[r]

            if total > max_sum:
                max_sum = total
                result = [l, middle, r]

        return result

# Ensure proper execution in Python 3.x environment
