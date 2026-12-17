class Solution {
public:
    int n;
    using pis = pair<int, string>;
    vector<vector<pis>> dp;

    pis rec(int i, int mask, vector<int>& nums){
        if(mask == (1<<n)-1) return {abs(i-nums[0]), ""};
        if(dp[i][mask].first != -1) return dp[i][mask];
        
        int mincost = 1e9;
        string minstr = "";
        for(int j=1; j<n; j++){
            if( (mask&(1<<j))==0 ){
                pis val = rec(j, mask^(1<<j), nums);
                int cost = abs(i-nums[j])+val.first;
                if(cost < mincost){
                    mincost = cost;
                    string st;
                    if(j<=9) st = to_string(j);
                    else st += (j-10)+'a';
                    minstr = st+val.second;
                }
            }
        }
        return dp[i][mask] = {mincost, minstr};
    }
    vector<int> findPermutation(vector<int>& nums) {
        n = nums.size();
        dp.resize(n+1, vector<pis>((1<<n)-1, {-1, "-1"}));
        pis pans = rec(0, 1, nums);
        cout<< pans.first <<endl;

        vector<int> ans = {0};
        for(auto ch:pans.second){
            if(!isalpha(ch)) ans.push_back((ch-'0'));
            else ans.push_back((ch-'a')+10);
        }
        return ans;
    }
};
