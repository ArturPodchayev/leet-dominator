class Solution {
public:
    string reversePrefix(string word, char ch) {
        stack<char> stk;
        for (int i = 0; i < word.size(); i++) {
            if (word[i] != ch)
                stk.push(word[i]);
            else {
                stk.push(word[i]);
                int j = 0;
                while (!stk.empty()) {
                    word[j++] = stk.top();
                    stk.pop();
                }
                break;
            }
        }

        return word;
    }
};
