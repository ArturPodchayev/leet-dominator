class Solution {
public:
    vector<list<int>>graph;
    vector<int>par;
    vector<int>rank;
    int find(int a){
        if(par[a]==a) return a;
        return par[a] = find(par[a]);
    }
    void uni(int x,int y){
        int a = find(x);
        int b = find(y);
        if(a==b) return;
        if(rank[a]>rank[b]){
            rank[a]++;
            par[b] = a;
        }
        else{
            rank[b]++;
            par[a] = b;
        }
    }
    string smallestStringWithSwaps(string s, vector<vector<int>>& pairs) {
        graph.resize(s.length());
        rank.resize(s.length(),1);
        par.resize(s.length());
        for(int i=0;i<s.length();i++){
            par[i] = i;
        }
        for(int i=0;i<pairs.size();i++){
            uni(pairs[i][0],pairs[i][1]);
        }
        map<int,vector<int>>mp;
        for(int i=0;i<s.length();i++){
            mp[find(i)].push_back(s[i]);
        }

        for(auto &ele:mp){
            sort(ele.second.rbegin(),ele.second.rend());
        }
        string ans = "";
        for(int i=0;i<s.length();i++){
            char ch = mp[find(i)].back();
            ans += ch;
            mp[find(i)].pop_back();
        }
        return ans;
    }
};
