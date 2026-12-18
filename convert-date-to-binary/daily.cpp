class Solution {
public:
#define ll long long
 vector<vector<ll>> dp;
int gl,n;

   long long f(int start,int pos,vector<int>& nums, vector<int>& cost)
   {
    if(start==0)
    {
        return cost[pos];
    }
     
     return  cost[pos]-cost[start-1];
     
   }

    long long fn(int pos,int start,vector<int>& nums, vector<int>& cost)
    {
        if(pos==n-1)
        {
            ll cur =1LL*nums[pos]*f(start,pos,nums,cost);
             cur +=1LL* gl*(f(start,n-1,nums,cost));
             return cur;
        }
      // end
      if(dp[pos][start]!=-1) return dp[pos][start];
             ll cur =1LL*nums[pos]*f(start,pos,nums,cost);
             cur += 1LL*gl*(f(start,n-1,nums,cost));
             ll end = cur+ 1LL*fn(pos+1,pos+1,nums,cost);
      // place in same subbarray
             ll dend = fn(pos+1,start,nums,cost);

             return dp[pos][start]=min(end,dend);
    }
    long long minimumCost(vector<int>& nums, vector<int>& cost, int k) {
         n = nums.size(), gl=k;
     // pos, start --> only 
    dp.assign(n, vector<ll>(n, -1));

     for(int i=1; i<n; i++)
     {
               nums[i]+=nums[i-1];
               cost[i]+=cost[i-1];
     }
     int pos = 0,start=0;
     return fn(pos,start,nums,cost);

    }
};
