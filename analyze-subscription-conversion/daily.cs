public class Solution {
    public int[] ArrayChange(int[] nums, int[][] operations) 
    {   
        Dictionary<int, int> map = new (); // num -> index in nums

        for(int i = 0; i < nums.Length; i++)
        {
            map[nums[i]] = i;
        }

        foreach(int[] p in operations)
        {
            nums[map[p[0]]] = p[1];
            map[p[1]] = map[p[0]];
            // no need to remove map[p[0]] actually, so we can save some time
        }

        return nums;
    }
}
