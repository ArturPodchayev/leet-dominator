class Solution {
public:
    int maximumCostSubstring(string s, string chars, vector<int>& vals) {

        int maxi=0;
        map<char,int>mp;
        for(int i=0;i<chars.length();i++)
        {
            mp[chars[i]]=vals[i];
        }
        int sum=0;
        for(int i=0;i<s.length();i++)
        {
            if(mp.find(s[i])==mp.end())
            {
                sum=sum+(s[i]-'a')+1;
            }
            else
            sum+=mp[s[i]];

            if(sum<0)
            {
                sum=0;
            }
            maxi=max(maxi,sum);

        }
        return maxi;
        
    }
};
