class Solution {
    public int minimumAverageDifference(int[] nums) {
        long x = 0 ; 
        if(nums.length == 1)
        {
            return  0  ; 
        }
        long []arr = new long[nums.length] ;
        
        for(int i = 0 ; i < nums.length ; i++)
        {
            x= x+ nums[i] ; 
            arr[i] = x ;  
        }
        long grace = Long.MAX_VALUE ; 
        int res = 0 ; 
        for(int i = 0 ; i < nums.length ; i++)
        {
            long rightsum = (i == nums.length-1 )? 0 : (arr[nums.length-1] - arr[i])/(nums.length-i-1) ; 
            long a = Math.abs(arr[i]/(i+1) - rightsum)  ; 
            if (grace > a)
            {
                grace = a ; 
                res = i ;
            }
        }
        return res ; 
    }
}
