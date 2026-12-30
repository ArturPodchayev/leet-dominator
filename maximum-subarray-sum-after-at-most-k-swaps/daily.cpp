class Solution {
public:
    string kthDistinct(vector<string>& arr, int k) {
        unordered_map<string, int>mpp;
        for(int i=0; i<arr.size(); i++){
            mpp[arr[i]]++;
        }
        int count=0;
        for(auto &it:arr){
            if(mpp[it]==1){
                count++;
                if(count==k){
                    return it;
                }
            }
        }
        return "";
    }
};
