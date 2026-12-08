public class Solution {
    public int MinimumAverageDifference(int[] nums) {
        int n = nums.Length;
        long totalSum = 0;
        foreach (int num in nums) {
            totalSum += num;
        }

        long leftSum = 0;
        long minDifference = long.MaxValue;
        int resultIndex = -1;

        for (int i = 0; i < n; i++) {
            leftSum += nums[i];
            long leftAvg = leftSum / (i + 1);
            long rightAvg = (i == n - 1) ? 0 : (totalSum - leftSum) / (n - i - 1);
            long difference = Math.Abs(leftAvg - rightAvg);

            if (difference < minDifference) {
                minDifference = difference;
                resultIndex = i;
            }
        }

        return resultIndex;
    }
}
