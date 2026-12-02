public class Solution {
    public string SmallestStringWithSwaps(string s, IList<IList<int>> pairs) {
        int len = s.Length;

        // 1. Build connection:
        List<int>[] adjs = new List<int>[len];
        for(int i = 0; i < len; i++)
        {
            adjs[i] = new List<int>();
        }

        foreach(List<int> cur in pairs)
        {
            int n1 = cur[0], n2 = cur[1];
            adjs[n1].Add(n2);
            adjs[n2].Add(n1);
        }

        // Build Groups by Connection
        List<IList<int>> groups = new();
        bool[] visited = new bool[len];

        for(int i = 0; i < len; i++) 
        {
            if(visited[i] || adjs[i].Count == 0)
                continue;

            List<int> tmp = new();
            Queue<int> que = new();
            que.Enqueue(i);
            while(que.Count > 0)
            {
                int qLen = que.Count;
                for(int q = 0; q < qLen; q++)
                {
                    int curNode = que.Dequeue();
                    if(visited[curNode])
                        continue;

                    visited[curNode] = true;
                    tmp.Add(curNode);
                    foreach(int next in adjs[curNode])
                    {
                        if(visited[next])
                            continue;

                        que.Enqueue(next);
                    }
                }
            }

            tmp.Sort();
            groups.Add(tmp);
        }

        if(groups.Count == 0)
            return s;

        // Sort characters in the same group and update
        StringBuilder res = new StringBuilder(s);
        int[] freq = new int[26];
        foreach(List<int> ids in groups)
        {
            foreach(int curId in ids)
            {
                freq[s[curId]-'a']++;
            }

            int idx = 0;
            for(int i = 0; i < 26 && idx < ids.Count; i++)
            {
                if(freq[i] == 0)
                    continue;

                char c = (char)(i+'a');
                while(freq[i] > 0)
                {
                    res[ids[idx++]] = c;
                    freq[i]--;
                }
            }
        }

        return res.ToString();
    }
}
