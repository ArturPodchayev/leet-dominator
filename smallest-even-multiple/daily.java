class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        int total = 1 << n;
        int[] prereq = new int[n];

        for (int[] edge : edges) {
            prereq[edge[1]] |= 1 << edge[0];
        }

        long[] dp = new long[total];
        Arrays.fill(dp, Long.MIN_VALUE);
        dp[0] = 0;

        for (int mask = 0; mask < total; mask++) {
            if (dp[mask] == Long.MIN_VALUE) continue;

            int position = Integer.bitCount(mask) + 1;

            for (int i = 0; i < n; i++) {
                int bit = 1 << i;

                if ((mask & bit) == 0 &&
                    (mask & prereq[i]) == prereq[i]) {

                    int nextMask = mask | bit;

                    long profit = dp[mask] + (long) score[i] * position;

                    dp[nextMask] = Math.max(dp[nextMask], profit);
                }
            }
        }

        return (int) dp[total - 1];
    }
}
