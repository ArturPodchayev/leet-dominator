public class Solution {
    public bool MatchReplacement(string s, string sub, char[][] mappings) {
        var map = new Dictionary<char, HashSet<char>>();

        // Build mapping table
        foreach (var pair in mappings) {
            char from = pair[0], to = pair[1];
            if (!map.ContainsKey(from)) map[from] = new HashSet<char>();
            map[from].Add(to);
        }

        // Each character can match itself
        foreach (char c in sub) {
            if (!map.ContainsKey(c)) map[c] = new HashSet<char>();
            map[c].Add(c);
        }

        // Try every starting position in s
        for (int i = 0; i <= s.Length - sub.Length; i++) {
            bool match = true;
            for (int j = 0; j < sub.Length; j++) {
                char a = sub[j], b = s[i + j];
                if (!map[a].Contains(b)) {
                    match = false;
                    break;
                }
            }
            if (match) return true;
        }

        return false;
    }
}
