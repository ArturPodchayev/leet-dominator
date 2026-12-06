class Solution {
public:
    vector<int> maxSumOfThreeSubarrays(vector<int>& nums, int k) {
        int n = nums.size();
        vector<int> sums(n+1,0);

        for(int i=0;i<n;i++){
            sums[i+1] = sums[i]+nums[i];
        }
        
        vector<int> left(n,0),right(n,n-k);

        vector<int> ans(3,0);

        int maxSum = sums[k] - sums[0];
        for(int i=k;i<n;i++){
            if(sums[i+1]-sums[i+1-k]>maxSum){
                maxSum = sums[i+1] - sums[i+1-k];
                left[i] = i+1-k;
            }else{
                left[i] = left[i-1];
            }
        }

        maxSum = sums[n]-sums[n-k];
        for(int i=n-k-1;i>=0;i--){
            if(sums[i+k]-sums[i]>=maxSum){
                maxSum = sums[i+k] - sums[i];
                right[i] = i;
            }else{
                right[i] = right[i+1];
            }
        }

        maxSum = 0;
        for(int i=k;i<=n-2*k;i++){
            int l = left[i-1];
            int r = right[i+k];
            int total = (sums[i+k]-sums[i])+(sums[l+k]-sums[l])+(sums[r+k]-sums[r]);
            if(total>maxSum){
                maxSum = total;
                ans = {l,i,r};
            }
        }
        return ans;
    }
};
