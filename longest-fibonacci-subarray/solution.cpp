class Solution {
public:
    int longestSubarray(vector<int>& nums) {
        int ans = 0, cur = 2;
        for(int i=2; i<nums.size(); i++) {
            if(nums[i] == nums[i-1] + nums[i-2]) cur++;
            else ans = max(ans, cur), cur = 2;
        }
        ans = max(ans, cur);
        return ans;
    }
};
