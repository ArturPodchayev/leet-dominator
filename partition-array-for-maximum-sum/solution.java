class Solution {
    public int maxSumAfterPartitioning(int[] arr, int k) {
        int n = arr.length;
        int[] dp = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int currMax = 0, currSum = 0;
            for (int j = i; j >= Math.max(0, i - k + 1); j--){
                currMax = Math.max(currMax, arr[j]);
                int curr = currMax * (i - j + 1) + dp[j];
                currSum = Math.max(currSum, curr);
            }
            dp[i + 1] = currSum;
        }return dp[n];
    }
}
