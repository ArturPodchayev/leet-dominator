public class Solution
{
    public int MaxSumAfterPartitioning(int[] arr, int k)
    {
        int n = arr.Length;
        int[] dp = new int[n + 1];

        int mx = arr[0];
        for (int i = 0; i < k; ++i)
        {
            mx = Math.Max(mx, arr[i]);
            dp[i] = mx * (i + 1);
        }

        for (int i = k; i < n; ++i)
        {
            mx = arr[i];
            dp[i] = mx;
            for (int j = 1, it = i - 1; j <= k && it >= 0; ++j, it--)
            {
                dp[i] = Math.Max(dp[i], dp[i - j] + (mx * j));
                mx = Math.Max(mx, arr[it]);
            }
        }


        return dp[n - 1];
    }
}
