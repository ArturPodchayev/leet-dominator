class Solution {
    public int maximumsSplicedArray(int[] nums1, int[] nums2) {
        int sum1 = 0;
        int sum2 = 0;
        int n = nums1.length;

        for(int i = 0; i < n; i++) {
            sum1 += nums1[i];
            sum2 += nums2[i];
        }

        int maxDiff1 = 0;
        int curDiff = 0;
        for(int i = 0; i < n; i++) {
            curDiff = Math.max(curDiff + nums1[i] - nums2[i], 0);
            maxDiff1 = Math.max(curDiff, maxDiff1);
        }

        int maxDiff2 = 0;
        curDiff = 0;
        for(int i = 0; i < n; i++) {
            curDiff = Math.max(curDiff + nums2[i] - nums1[i], 0);
            maxDiff2 = Math.max(curDiff, maxDiff2);
        }        
        return Math.max(sum2 + maxDiff1, sum1 + maxDiff2);
    }
}
