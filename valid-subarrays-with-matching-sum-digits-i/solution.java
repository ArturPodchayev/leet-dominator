class Solution {

   private int firstDigit(long num){
       while(num >= 10){
           num /= 10;
       }

       return (int) num;
   }
    
    public int countValidSubarrays(int[] nums, int x) {
        int n = nums.length;
        int res = 0;

        for(int left = 0; left < n; left++){
            long sum = 0;

            for(int right = left; right < n; right++){
                sum += nums[right];

                if((sum % 10) == x && firstDigit(sum) == x){
                    res++;
                }
            }
        }

        return res;
    }
}
