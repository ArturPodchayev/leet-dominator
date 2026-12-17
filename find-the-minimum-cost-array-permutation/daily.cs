public class Solution {
    public int LongestArithmetic(int[] nums) {
        int len = nums.Length;
        if(len <=3)
            return len;

        int[] leftCnt = Enumerable.Repeat(1, len).ToArray(), rightCnt = Enumerable.Repeat(1, len).ToArray();
        int res = 2;

        for(int i = 1; i < len; i++)
        {
            if(i > 1 && nums[i]-nums[i-1] == nums[i-1]-nums[i-2]) //case: same diff value compare to pre one from left
                leftCnt[i] = leftCnt[i-1]+1;
            else
                leftCnt[i] = 2;
            
            
            res = Math.Max(res, leftCnt[i]);
        }

        for(int i = len-2; i >= 0; i--)
        {
            if(i < len-2 && i > 0 && nums[i+2]-nums[i+1] == nums[i+1] - nums[i]) //case: same diff value compare to pre one from right
                rightCnt[i] = rightCnt[i+1]+1;
            else
                rightCnt[i] = 2;

            res = Math.Max(res, rightCnt[i]);
        }

        if(res == len) // case : already arithmetic sequence 
            return res;

        for(int i = 0; i < len; i++)
        {
            if(i > 0)
                res = Math.Max(res, leftCnt[i-1]+1);

            if(i < len-1)
                res = Math.Max(res, rightCnt[i+1]+1);

            if(i > 0 && i < len-1)
            {
                int twoDiff = nums[i+1]-nums[i-1];
                if(twoDiff%2 == 0) // can adjust diff values
                {
                    int d = twoDiff/2;
                    int curLen = 1;
                    if(i > 1 && nums[i-1]-nums[i-2] == d)
                        curLen += leftCnt[i-1];
                    else
                        curLen++;

                    if(i < len-2 && nums[i+2]-nums[i+1] == d)
                        curLen += rightCnt[i+1];
                    else
                        curLen++;

                    res = Math.Max(res, curLen);
                }

                if(i > 1 && i < len-1)
                {
                    int d = nums[i+1]-nums[i];
                    if(nums[i]-nums[i-2] == 2*d)
                        res = Math.Max(res, rightCnt[i]+2);
                }

                if(i > 0 && i < len-2)
                {
                    int d = nums[i]-nums[i-1];
                    if(nums[i+2]-nums[i] == 2*d)
                        res = Math.Max(res, leftCnt[i]+2);
                }
            }
        }

        return res;
    }
}
