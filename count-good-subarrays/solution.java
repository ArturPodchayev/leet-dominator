class Solution {
    public long countGoodSubarrays(int[] nums) {
        /*
            nums[i]......nums[j] is a valid subarray 
            if set bits of all the elments are subset of
            set bits of any one elements from this subarray
        */

        int n = nums.length;

        int[] lb = new int[n];
        int[] rb = new int[n];

        ArrayDeque<Integer> dq = new ArrayDeque<>();
        for(int i = n-1; i >= 0; --i){
            while(!dq.isEmpty() && (nums[dq.peekLast()] | nums[i]) == nums[i])
                dq.pollLast();

            rb[i] = dq.isEmpty()? n : dq.peekLast();

            dq.addLast(i);
        }

        dq.clear();

        for(int i = 0; i < n; ++i){
            while(!dq.isEmpty() && (nums[dq.peekLast()] | nums[i]) == nums[i]
                && nums[i] > nums[dq.peekLast()]) // handles the case like [2,2,2,2]
                dq.pollLast();

            lb[i] = dq.isEmpty()? -1 : dq.peekLast();

            dq.addLast(i);
        }

        long ans = 0L;

        for(int i = 0; i < n; ++i){
            ans += (1L * rb[i] - i) * (i - lb[i]);
        }

        return ans;
    }
}
