public class Solution {
    public int[] RearrangeArray(int[] nums) {
        Array.Sort(nums);

        int pointer = nums.Length - (nums.Length / 2);

        for (int i = 1; i < nums.Length; i+=2)
        {
            int temp = nums[i];
            nums[i] = nums[pointer];
            nums[pointer++] = temp;
        }
        return nums;
    }
}
