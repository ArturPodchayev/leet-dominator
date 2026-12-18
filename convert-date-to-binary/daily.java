class Solution {
    long[] precost, prenums;
    int n;
    long[][] dp;
    public long minimumCost(int[] nums, int[] cost, int k) {
        n = nums.length;
        precost = new long[n];
        prenums = new long[n];
        precost[0] = cost[0];
        prenums[0] = nums[0];
        dp = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dp[i], -1L);
        }
        for (int i = 1; i < n; i++) {
            precost[i] = cost[i] + precost[i - 1];
            prenums[i] = nums[i] + prenums[i - 1];
        }
        return solve(nums, cost, 0, 0, k);
    }
    private long solve(int[] nums, int[] cost, int pos, int start, int k) {
        if (pos == n - 1) {
            long curr = prenums[pos] * subarrayCost(start, pos);
            return curr + k * subarrayCost(start, n - 1);
        }
        //end
        if (dp[pos][start] != -1)
            return dp[pos][start];
        long curr = prenums[pos] * subarrayCost(start, pos);
        curr += (k * subarrayCost(start, n - 1));
        long end = curr + solve(nums, cost, pos + 1, pos + 1, k);


        //don't end here
        long dont = solve(nums, cost, pos + 1, start, k);
        return dp[pos][start] = Math.min(end, dont);
    }
    private long subarrayCost(int l, int r) {
        long left = l == 0 ? 0 : precost[l - 1];
        long right = precost[r];
        return right - left;
    }
}
