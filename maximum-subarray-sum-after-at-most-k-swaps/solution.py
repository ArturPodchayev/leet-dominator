class Solution:
    def maxSum(self, nums: list[int], k: int) -> int:
        n = len(nums)
        res = float('-inf')
        s_nums = SortedList(nums)
        for i in range(n):
            s = 0
            s_in = SortedList()
            s_out = s_nums.copy()
            for j in range(i, n):
                v = nums[j]
                if not s_out or s_out and v > s_out[-1]:
                    if s_out and s_out[-1] > s_in[-1]:
                        s += s_out.pop()
                    else:
                        s += s_in.pop()
                elif s_in and v < s_in[-1]:
                    s_out.remove(v)
                    s_in.add(v)
                    if len(s_in) <= k and s_out and s_in[-1] < s_out[-1]:
                        s += s_out.pop()
                    else:
                        s += s_in.pop()
                else:
                    s_out.remove(v)
                    if len(s_in) < k and s_out and v < s_out[-1]:
                        s_in.add(v)
                        s += s_out.pop()
                    else:
                        s += v
                res = max(res, s)
        return res
