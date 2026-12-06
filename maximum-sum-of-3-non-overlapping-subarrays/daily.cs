public class Solution {
    public int[][] ValidArrangement(int[][] pairs) {
        // Get the starting position
        int pos = GetStartingPoint(pairs);
        res = new();
        DFS(pos);
        res.Reverse();
        return res.ToArray();

    }

    private void DFS(int cur) {
        Stack<int> curStack = adj[cur];

        while(curStack.Count > 0) {
            int child = curStack.Pop();
            DFS(child);
            res.Add(new int[] {cur, child});
        }
    }

    List<int[]> res;

    Dictionary<int, Stack<int>> adj = new();

    private int GetStartingPoint(int[][] pairs) {
        Dictionary<int, int> ins = new();
        Dictionary<int, int> outs = new();

        foreach(int[] item in pairs) {
            if(!ins.ContainsKey(item[1])) {
                ins.Add(item[1], 0);
            }
            if(!outs.ContainsKey(item[0])) {
                outs.Add(item[0], 0);
            }

            if(!ins.ContainsKey(item[0])) {
                ins.Add(item[0], 0);
            }
            if(!outs.ContainsKey(item[1])) {
                outs.Add(item[1], 0);
            }
            if(!adj.ContainsKey(item[0])) {
                adj.Add(item[0], new Stack<int>());
            }
            if(!adj.ContainsKey(item[1])) {
                adj.Add(item[1], new Stack<int>());
            }
            // Calculate incoming edges
            ins[item[1]]++;

            // Calculate outgoing edges
            outs[item[0]]++;

            // Adjacency list
            adj[item[0]].Push(item[1]);
        }
        int starting = pairs[0][0];
        foreach(var item in ins) {
            if(outs[item.Key] - ins[item.Key]  == 1) {
                starting = item.Key;
                break;
            }
        }
        return starting;
    }
}
