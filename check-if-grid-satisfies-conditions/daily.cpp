class Solution {
public:
    int longestSubarray(vector<int>& nums) {
        int n=nums.size();
        int ans=1;
        vector<int> dp1(n,1),dp2(n,1);
        //left se longest non-dec subarray
        for(int i=1;i<n;i++){
            if(nums[i]>=nums[i-1]) dp1[i]=dp1[i-1]+1;
        }
        //right se
        for(int i=n-2;i>=0;i--){
            if(nums[i]<=nums[i+1]) dp2[i]=dp2[i+1]+1;
        }
        for(int i=0;i<n;i++){
            ans=max(ans,dp1[i]);
        }
        for(int i=0;i<n;i++){
            int l=(i>0)? dp1[i-1]:0;
            int r=(i<n-1)? dp2[i+1]:0;
            ans=max(l+1,ans); ans=max(r+1,ans);

            if(i>0 && i<n-1 && nums[i-1]<=nums[i+1]) ans=max(ans,l+r+1);
        }
        return ans;
    }
};
