class Solution {
public:
    int maxSumAfterPartitioning(vector<int>& arr, int k) {
        int n  =arr.size();
        vector<int>dp(n+1,0);
        int ans = INT_MIN;
        for(int i=n-1; i>=0; i--){
            int maxsum = INT_MIN;
            for(int j=i; j<min(n,i+k); j++){
              int sum = arr[j];
                  maxsum = max(maxsum,sum);
                 int len = j-i+1;
                 int curr = len*maxsum + dp[j+1];

                 ans = max(curr,ans);
    }
       dp[i] = ans;
        }
        return dp[0];
    }
};
