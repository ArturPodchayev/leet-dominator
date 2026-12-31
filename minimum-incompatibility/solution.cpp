#include <vector>
#include <unordered_map>
#include <algorithm>
#include <climits>

class Solution {
public:
    int minimumIncompatibility(std::vector<int>& nums, int k) {
        int n = nums.size();
        int subsetSize = n / k;

        std::unordered_map<int, int> freq;
        for (int num : nums) {
            freq[num]++;
            if (freq[num] > k) {
                return -1;
            }
        }

        int totalSubsets = 1 << n; 
        std::vector<int> subsetIncompatibility(totalSubsets, INT_MAX);
        std::vector<int> dp(totalSubsets, INT_MAX);
        dp[0] = 0;

        for (int subset = 0; subset < totalSubsets; subset++) {
            std::vector<int> elements;
            for (int i = 0; i < n; i++) {
                if (subset & (1 << i)) {
                    elements.push_back(nums[i]);
                }
            }
            if (elements.size() == subsetSize) {
                std::sort(elements.begin(), elements.end());
                bool valid = true;
                for (int i = 1; i < elements.size(); i++) {
                    if (elements[i] == elements[i - 1]) {
                        valid = false;
                        break;
                    }
                }
                if (valid) {
                    subsetIncompatibility[subset] = elements.back() - elements.front();
                }
            }
        }

        for (int subset = 0; subset < totalSubsets; subset++) {
            if (__builtin_popcount(subset) % subsetSize == 0) {
                for (int smallerSubset = subset; smallerSubset; smallerSubset = (smallerSubset - 1) & subset) {
                    if (subsetIncompatibility[smallerSubset] != INT_MAX && dp[subset ^ smallerSubset] != INT_MAX) {
                        
                        if (dp[subset ^ smallerSubset] <= INT_MAX - subsetIncompatibility[smallerSubset]) {
                            dp[subset] = std::min(dp[subset], dp[subset ^ smallerSubset] + subsetIncompatibility[smallerSubset]);
                        }
                    }
                }
            }
        }

        return dp[totalSubsets - 1] == INT_MAX ? -1 : dp[totalSubsets - 1];
    }
};
