public class Solution {
    public int CountValidSubarrays(int[] nums, int x) {
        int sum = 0;
        int n = nums.Length;
        for(int i = 0; i<n; i++){
            long curr = 0;
            for(int j = i; j<n; j++){
                curr += nums[j];
                if(CheckValid(curr)){
                    sum++;
                }                
            }
        }

        return sum;

        bool CheckValid(long val){
            string s = val.ToString();
            if(s[0] - '0' == x && s[s.Length - 1] - '0' == x){
                return true;
            }
            return false;
        }
    }
}
