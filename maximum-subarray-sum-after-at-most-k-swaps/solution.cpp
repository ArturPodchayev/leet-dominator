class Solution {
    const int inf = 1e9;
public:
    long long maxSum(vector<int>& nums, int k) {
        int n = nums.size();

        auto gt = [&](multiset<int>&m) {
            if(m.empty()) return -inf;
            return *m.rbegin();
        };

        auto erase = [&](multiset<int>&m, int x) {
            auto it = m.find(x);
            if(it == m.end()) return false;
            m.erase(it);
            return true;
        };
        
        int ans = nums[0];
        for(int i=0;i<n;i++) {
            multiset<int>e, b;
            int sum = 0;
            int cnt = 0;
            for(int u:nums) e.insert(u);
            for(int j=i;j<n;j++) {
                if(erase(e, nums[j])) {
                    if(gt(e) > gt(b) and gt(e) > nums[j] and cnt < k) {
                        sum += gt(e);
                        erase(e, gt(e));
                        cnt++;
                        b.insert(nums[j]);
                    } else if(gt(b) > nums[j]) {
                        sum += gt(b);
                        erase(b, gt(b));
                        b.insert(nums[j]);
                    } else {
                        sum += nums[j];
                    }
                } else {
                    if(gt(b) >= gt(e)) {
                        sum += gt(b);
                        erase(b, gt(b));
                        cnt--;
                    } else {
                        sum += gt(e);
                        erase(e, gt(e));
                    }
                }
                ans = max(ans, sum);
            }
        }

        return ans;
    }
};
