class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        ans,cur=2,2
        for i in range(2,len(nums)):
            if nums[i]==nums[i-1]+nums[i-2]:
                cur+=1
            else:
                cur=2
            ans=max(ans,cur)
        return ans
