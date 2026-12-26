class Solution {
public:
    vector<int> toggleLightBulbs(vector<int>& bulbs) {
        // the bulbs having odd frquency will remain in ON state
        vector<bool> ison(101, false);
        for(int b: bulbs){
            ison[b] = !ison[b];  //true only if b comes odd times
        }
        vector<int> ans;
        for(int i=0; i< 101; i++){
            if(ison[i]) ans.push_back(i);
        }
        return ans;
    }
};
