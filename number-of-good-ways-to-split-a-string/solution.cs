public class Solution {
    public int NumSplits(string s) {
        int ways = 0;
        Dictionary<char, int> left = new ();
        Dictionary<char, int> right = s.GroupBy(c => c).ToDictionary(group => group.Key, group => group.Count());

        foreach(char c in s)
        {
            if (!left.TryAdd(c, 1))
            {
                left[c]++;
            }

            right[c]--;

            if (right[c] == 0)
                right.Remove(c);

            if (left.Count == right.Count)
                ways++;
        }

        return ways;
    }
}
