class Solution {
    public int maxGoodNumber(int[] nums) {
        String[] s=new String[3];
        s[0] = Integer.toString(nums[0], 2);
        s[1] = Integer.toString(nums[1], 2);
        s[2] = Integer.toString(nums[2], 2);
        Arrays.sort(s,(a,b)->(b+a).compareTo(a+b));
        String ss=s[0]+s[1]+s[2];
        return Integer.parseInt(ss,2);
        
    }
}
