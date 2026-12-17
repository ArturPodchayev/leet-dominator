class Solution {
    /**
    this is exact same as prev one but slighly tricky to handle
     */
    public int longestArithmetic(int[] nums) { 
        int n=nums.length;
        int[]pre=new int[n];
        int []suff=new int[n];
        pre[0]=1;
        pre[1]=2;
        suff[n-1]=1;
        suff[n-2]=2;
        for(int i=2;i<n;i++){
            if(nums[i]-nums[i-1]==nums[i-1]-nums[i-2]){
                // consecutive diff check
                pre[i]=pre[i-1]+1;
            }
            else{
                pre[i]=2;
            }
        }
        for(int i=n-3;i>=0;i--){
            if(nums[i]-nums[i+1]==nums[i+1]-nums[i+2]){
                // consecutive diff check
                suff[i]=suff[i+1]+1;
            }
            else{
                suff[i]=2;
            }
        }
        int max=0;
        for(int i=0;i<n;i++){
            max=Math.max(max,pre[i]);
        }
        // here we try to extend only end element / replace only end 
        max = Math.max(max, suff[1] + 1);
        max = Math.max(max, pre[n-2] + 1);
        // now lets try to merge
        for (int i = 1; i < n - 1; i++) {
            max = Math.max(max, Math.max(pre[i-1], suff[i+1]) + 1);
            int diff = nums[i+1] - nums[i-1];
            if (diff % 2 != 0) continue;
            int d = diff / 2;
            // agar diff match nahi karta toh sirf 1 element (nums[i-1]) lo
            int L = (pre[i-1] == 1 || nums[i-1] - nums[i-2] == d) ? pre[i-1] : 1;
            int R = (suff[i+1] == 1 || nums[i+2] - nums[i+1] == d) ? suff[i+1] : 1;
            max = Math.max(max, L + 1 + R);
        }
        return max;
    }
}
