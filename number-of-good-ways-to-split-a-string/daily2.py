class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        n = len(nums)
        # We grab a few extra extremes to account for 'removing' one
        max_vals = heapq.nlargest(4, nums)   # [M1, M2, M3, M4]
        min_vals = heapq.nsmallest(3, nums)  # [m1, m2, m3]
        
        V = 10**5
        candidates = []

        # Option A: Replace the SMALLEST number with 10^5
        # Then use the two LARGEST remaining numbers
        # (We use max_vals[0] and [1] because we didn't remove them)
        candidates.append(V * max_vals[0] * max_vals[1])

        # Option B: Replace the LARGEST number with -10^5
        # Then use the SMALLEST and the NEXT LARGEST
        candidates.append(-V * min_vals[0] * max_vals[0])
        
        # Option C: Replace the LARGEST number with 10^5 
        # (This is only better if we needed to remove a 'bad' large number, 
        # but usually Option A covers this with max_vals[1]*max_vals[2])
        candidates.append(V * max_vals[1] * max_vals[2])

        # Option D: Two smallest negatives and the new 10^5
        candidates.append(V * min_vals[0] * min_vals[1])

        return max(candidates)     
