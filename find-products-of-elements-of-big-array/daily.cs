public class Solution {
    public long SubArrayRanges(int[] nums) {
        Stack<int> stk = new();

        stk.Push(-1);
        long res = 0;
        for (int r = 0; r <= nums.Length; ++r)
        {
            int cur = r < nums.Length ? nums[r] : int.MaxValue;

            while (stk.Peek() != -1 && cur >= nums[stk.Peek()])
            {
                int mid = stk.Pop();
                int left = mid - stk.Peek();
                int right = r - mid;
                res += (1L * left * right * nums[mid]);
            }
            stk.Push(r);
        }
        stk.Clear();
        stk.Push(-1);
        for (int r = 0; r <= nums.Length; ++r)
        {
            int cur = r < nums.Length ? nums[r] : int.MinValue;

            while (stk.Peek() != -1 && cur <= nums[stk.Peek()])
            {
                int mid = stk.Pop();
                int left = mid - stk.Peek();
                int right = r - mid;
                res -= (1L * left * right * nums[mid]);
            }
            stk.Push(r);
        }
        return res;
    }
}
