class Solution {
public:
    int minDeletion(string s, int k) {
        int n = s.size();
        int hash[26] = {0};

        for (int i = 0; i < n; i++) {
            hash[s[i] - 'a']++;
        }

        int distinct = 0;
        for (int j = 0; j < 26; j++) {
            if (hash[j] > 0) {
                distinct++;
            }
        }

        int count = 0;
        while (distinct > k) {
            int mini = INT_MAX;
            int index = -1;

            for (int j = 0; j < 26; j++) {
                if (hash[j] > 0 && hash[j] < mini) {
                    mini = hash[j];
                    index = j;
                }
            }

            count += mini;    // Deleting this letter costs mini deletions
            hash[index] = 0;  // All copies of this letter are gone
            distinct--;
        }

        return count;
    }
};
