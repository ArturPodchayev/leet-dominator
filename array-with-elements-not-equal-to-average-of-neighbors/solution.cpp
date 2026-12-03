class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums) {
        int n = nums.size();
        priority_queue<int> pq; // maxheap

        for(int num : nums)
        {
            pq.push(num);
        }    

        for(int i=1;i<n;i+=2)
        {
            nums[i] = pq.top();
            pq.pop();
        }    

        for(int i=0;i<n;i+=2)
        {
            nums[i] = pq.top();
            pq.pop();
        }

        return nums;
    }
};
