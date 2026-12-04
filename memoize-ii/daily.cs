class Solution {
public:
    int firstMatchingIndex(string s) {
    int left = 0;
    int right = static_cast<int>(s.size()) - 1;
        while (left < right && s[left]!=s[right]) {
            ++left; --right;
        }
        return left==right || s[left]==s[right]?left :-1;
    }
};
