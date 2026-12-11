class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        if(s.length()>t.length())
        return false;
        int i=s.length()-1;
        int j=t.length()-1;
        int replace=1;
        vector<int> lastmatch;
        while(i>=0 && j>=0){
            if(s[i]==t[j]){
                lastmatch.push_back(j);
                i--;
                j--;

            }
            else{
                j--;
                if(j<i){
                if(replace){
                    if(lastmatch.size()!=0)
                    lastmatch.push_back(lastmatch.back()-1);
                    else{
                    lastmatch.push_back(t.size()-1);
                    }
                    j=lastmatch.back()-1;
                    replace=0;;
                    i--;
                }
                else
                return false;
            }
        }
            
    }
        return true;
    }
};
