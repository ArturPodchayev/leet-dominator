public class Solution {
    public int MaximumsSplicedArray(int[] nums1, int[] nums2) {                
        return Math.Max(GetMaxSum(nums1, nums2), GetMaxSum(nums2, nums1));
    }

    private int GetMaxSum(int[] nums1, int[] nums2) {
        var maxPlus = 0;
        var previousMax = 0;
        for (int i = 0; i < nums1.Length; i++) {
            maxPlus = Math.Max((maxPlus + nums2[i] - nums1[i]), 0);
            if (maxPlus > previousMax) {
                previousMax = maxPlus;
            }
        }   

        return nums1.Sum() + previousMax;
    }
}
