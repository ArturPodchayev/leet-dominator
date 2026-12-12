class Solution {
public:
    int numSplits(string s) {
        int n=s.size();
        map<int,int>mpp1;
        map<int,int>mpp2;
        vector<int>pref(s.size());
        vector<int>post(s.size());
        for(int i=0;i<n;i++){
            mpp1[s[i]-'a']++;
            mpp2[s[n-i-1]-'a']++;
            pref[i]=mpp1.size();
            post[n-i-1]=mpp2.size();
        }
        int count=0;
        for(int i=0;i<n-1;i++){
            if(pref[i]==post[i+1]){
                count++;
            }
        }
        return count;
    }
};
