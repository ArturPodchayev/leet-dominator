#define ll long long

class Solution{
public:
    int minimumAverageDifference(vector<int>& nums){
        int n = nums.size();

        // prefixSum[i] = nums[0] + nums[1] + ... + nums[i]
        vector<ll> prefixSum(n);
        prefixSum[0] = nums[0];
        for(int i = 1; i < n; i++) prefixSum[i] = prefixSum[i - 1] + nums[i];

        ll ans = 0, minDiff = 1e11;
        for(int i = 0; i < n; i++){
            // Average of the first i + 1 elements
            ll leftAvg = prefixSum[i] / (i + 1);

            // Average of the last n - i - 1 elements (0 if there are none)
            ll rightAvg = (i < n - 1) ? (prefixSum[n - 1] - prefixSum[i]) / (n - i - 1) : 0;
            ll avgDiff = abs(rightAvg - leftAvg);

            // Strict '<' keeps the smallest index on ties
            if(avgDiff < minDiff){
                ans = i;
                minDiff = avgDiff;
            }
        }

        return ans;
    }
};
