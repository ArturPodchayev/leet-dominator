class Solution {
public:
    vector<int> maximumBeauty(vector<vector<int>>& items, vector<int>& queries) {

        sort(items.begin(), items.end());

        int n = items.size();

        // Prefix maximum beauty
        for(int i = 1; i < n; i++) {
            items[i][1] =
                max(items[i][1], items[i - 1][1]);
        }

        // Process each query
        for(int j = 0; j < queries.size(); j++) {

            int l = 0;
            int r = n - 1;

            int maxbeauty = 0;

            while(l <= r) {

                int mid = l + (r - l) / 2;

                if(items[mid][0] <= queries[j]) {

                    maxbeauty = items[mid][1];

                    l = mid + 1;
                }
                else {
                    r = mid - 1;
                }
            }

            queries[j] = maxbeauty;
        }

        return queries;
    }
};
