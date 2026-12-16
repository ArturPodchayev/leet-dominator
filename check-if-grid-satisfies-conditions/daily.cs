public class Solution {
    public int LongestSubarray(int[] nums) {
        int len = nums.Length, res = 1;
        int[] left = Enumerable.Repeat(1, len).ToArray(), right = Enumerable.Repeat(1, len).ToArray();

        for(int i = 1; i < len; i++)
        {
            if(nums[i] >= nums[i-1])
                left[i] += left[i-1];

            res = Math.Max(left[i], res);
        }

        res = Math.Min(res+1, len);

        for(int i = len-2; i >= 0; i--)
        {
            if(nums[i] <= nums[i+1])
                right[i] += right[i+1];
        }

        for(int i = 1; i < len-1; i++)
        {
            if(nums[i-1] <= nums[i+1])
                res = Math.Max(res, left[i-1] + right[i+1]+1);
        }

        return res;
    }
}
