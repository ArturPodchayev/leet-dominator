public class Solution {
    
        public int[] MaximumBeauty(int[][] items, int[] queries)
        {
            Array.Sort(items, (x, y) =>
            {
                if (x[0] != y[0]) return x[0] - y[0];

                return y[1] - x[1];
            });
            int[] result = new int[queries.Length];

            Dictionary<int, int> map = new Dictionary<int, int>();
            int max = 0;
            foreach (var item in items)
            {
                max = Math.Max(max, item[1]);

                map[item[0]] = max;
            }
            int[] keys = map.Keys.ToArray();
            
            for (int i = 0; i < queries.Length; i++)
            {
                int cost = queries[i];
                if (map.ContainsKey(cost))
                {
                    result[i] = map[cost];
                }
                else
                {
                    int v = Array.BinarySearch(keys, cost);
                    v = ~v - 1;
                    if (v >= 0)
                    {
                        result[i] = map[keys[v]];
                    }

                }
                
            }

            return result;
        }
      
}
