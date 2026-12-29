public class Solution {
    public int MaxProfit(int n, int[][] edges, int[] score) {
        List<int>[] graph = new List<int>[n];

        for(int i = 0; i < n; i++)
        {
            graph[i] = new List<int>();
        }

        int[] indegree = new int[n];
        int fullMask = (1<<n)-1;
        int[] dp = Enumerable.Repeat(-1, fullMask+1).ToArray();
        foreach(int[] edge in edges)
        {
            int from = edge[0], to = edge[1];
            graph[from].Add(to);
            indegree[to]++;
        }

        dp[0] = 0;
        for(int mask = 0; mask <= fullMask; mask++)
        {
            if(dp[mask] == -1) // not valid order in graph
                continue;

            int[] tmp = new int[n];
            int cnt = 0;
            Array.Copy(indegree,tmp, n);

            for(int j = 0; j < n; j++)
            {
                if((((1<<j)&mask) != 0))
                {
                    cnt++;
                    foreach(int next in graph[j])
                    {
                        tmp[next]--;
                    }
                }
            }

            for(int j = 0; j < n; j++)
            {
                if(((mask>>j)&1) == 0 && tmp[j] == 0) // not included in visted node and current node can count
                {
                    int curScore = (cnt+1)*score[j];
                    int nextMask = mask | (1<<j);
                    dp[nextMask] = Math.Max(dp[nextMask], dp[mask]+curScore);
                }
            }
        }

        return dp[fullMask];
    }
}
