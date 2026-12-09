class Solution {
public:
    bool matchReplacement(string s, string sub, vector<vector<char>>& mapp) {
        bool mp[128][128] = {false};
        int m = sub.size();
        for (int i = 0; i < mapp.size(); i++) {
            mp[mapp[i][0]][mapp[i][1]] = true;
        }
        int l = s.length();
        if (l < m)
            return false;
        int i = 0;
        int r = 0;
        bool ans = false;
        while (i <= l - m) {
            while (r - i < m && (s[r] == sub[r - i] || mp[sub[r - i]][s[r]])) {
                if (r - i + 1 == m) {
                    ans = true;
                }
                r++;
            }
            if (ans)
                return true;
            i++;
            r = i;
        }
        return ans;
    }
};
