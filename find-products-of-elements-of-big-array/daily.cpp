class Solution {
public:
    long long subArrayRanges(vector<int>& nums) {
        int n = nums.size();
        long long ans = 0, mx_val = nums[0], mn_val = nums[0];
        stack<int> mx, mn;
        mx.push(0), mn.push(0);
        for (int i = 1; i < n; i++){
            while (!mx.empty() && nums[i] >= nums[mx.top()]){
                int t = mx.top(); mx.pop();
                if (mx.empty()){
                    mx_val -= (t + 1) * 1ll * nums[t];
                }
                else {
                    mx_val -= (t - mx.top()) * 1ll * nums[t];
                }
            }
            if (mx.empty()){
                mx_val += (i + 1) * 1ll * nums[i];
            }
            else {
                mx_val += (i - mx.top()) * 1ll * nums[i];
            }
            ans += mx_val;
            mx.push(i);

            while (!mn.empty() && nums[i] <= nums[mn.top()]){
                int t = mn.top(); mn.pop();
                if (mn.empty()){
                    mn_val -= (t + 1) * 1ll * nums[t];
                }
                else {
                    mn_val -= (t - mn.top()) * 1ll * nums[t];
                }
            }
            if (mn.empty()){
                mn_val += (i + 1) * 1ll * nums[i];
            }
            else {
                mn_val += (i - mn.top()) * 1ll * nums[i];
            }
            ans -= mn_val;
            mn.push(i);
        }
        return ans;
    }
};
