class Solution {
public:
    int countValidSubarrays(vector<int>& nums, int x) {
        int n = nums.size();

        int count=0;

        auto check = [&](long long sum) -> void {
            if(sum%10 != x) return;
            while(sum>=10) sum/=10;
            if(sum==x) count++;
        };     

        for(int i=0;i<n;++i) {
            long long sum=0;
            for(int j=i;j<n;++j) {
                sum+=nums[j];
                check(sum);
            }
        }
        
        return count;
    }
};
