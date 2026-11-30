class Solution {
    public int longestSubarray(int[] nums) {
        int v = nums.length; 
        int n = v;

        if (n <= 2) return n;

        int max = 2;
        int cur = 2;

        for (int i = 2; i < n; i++) {
            if (nums[i] == nums[i - 1] + nums[i - 2]) {
                cur++;
            } else {
                cur = 2; 
            }
            max = Math.max(max, cur);
        }

        return max;
    }
}
