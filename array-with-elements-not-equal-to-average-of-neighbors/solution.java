class Solution {
    public int[] rearrangeArray(int[] nums) {
        int left=0;
        int mid=1;
        int right=2;
        int n=nums.length;
        while(right<n){
            double avg=(nums[left]+nums[right])/2.0;
            if(avg==(double)nums[mid]){
                swap(mid,right,nums);
                left-=2;
                if(left<0){
                    left=-1;
                }
                
                
            }
        
            left++;
            mid=left+1;
            right=left+2;

         


        }
        return nums;
        
    }

    public void swap(int i,int j,int [] nums){
        int temp=nums[i];
        nums[i]=nums[j];
        nums[j]=temp;

    }
}
