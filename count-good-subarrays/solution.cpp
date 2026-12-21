class Solution {
public:
    long long countGoodSubarrays(vector<int>& nums) {
        int n = nums.size();
        long long ans = 0;
        map<int , int> mp;

        vector<vector<int>> bits(31);

        for(int i = 0; i<n; i++)
        {
            int el = nums[i];
            int ind = 0;
            while(el != 0)
            {
                int bit = el & 1;
                el = el >> 1;
                if(bit)
                bits[ind].push_back(i);

                ind++;
            }
        }

        for(int i = 0; i<n; i++)
        {
            int el = nums[i];
            int ind = 0;
            int low = 0;
            int high = n-1;

            while(ind < 31)
            {
                int bit = el & 1;
                el = el >> 1;
                if(!bit)
                {
                    auto it = upper_bound(bits[ind].begin() , bits[ind].end() , i);
                    int r = n-1;
                    if(it != bits[ind].end())
                    r = (*it) - 1;

                    int l = 0;
                    auto it1 = lower_bound(bits[ind].begin() , bits[ind].end() , i);
                    if(it1 != bits[ind].begin())
                    {
                        --it1;
                        l = (*it1) + 1;
                    }

                    low = max(low , l);
                    high = min(high , r);
                }

                ind++;
            }

            if(mp.find(nums[i]) != mp.end())
            {
                if(mp[nums[i]] >= low)
                low = mp[nums[i]] + 1;
            }

            ans += (1LL * (i - low + 1) * (high - i + 1));

            mp[nums[i]] = i;
        }

        return ans;
    }
};
