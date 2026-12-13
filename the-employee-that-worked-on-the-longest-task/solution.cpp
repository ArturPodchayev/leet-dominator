class Solution {
public:
    int hardestWorker(int k, vector<vector<int>>& arr) {
        
        int n = arr.size();
        
        int prev = 0;
        
        int max_diff = 0;
        
        int max_id = 0;
        
        for(int i = 0; i < n; i++)
        {
            int diff = arr[i][1] - prev;
            
            if(diff > max_diff)
            {
                max_diff = diff;
                
                max_id = arr[i][0];
            }
            else if(diff == max_diff && max_id > arr[i][0])
            {
                max_id = arr[i][0];
            }
            
            prev = arr[i][1];
        }
        
        return max_id;
    }
};
