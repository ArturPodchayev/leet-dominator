class Solution:
    def countGoodSubarrays(self, nums):
        n = len(nums)
        lastone = [n] * 32
        res = 0
        lastpos = defaultdict(lambda: n)
        for i in range(n - 1, -1, -1):
            lastpos[nums[i]] = i
            for b in range(32):
                if nums[i] & (1 << b):
                    lastone[b] = i
            curr = 0
            prev = i
            for j in sorted(lastone):
                start = max(prev, lastpos[curr])
                res += max(j - start, 0)
                if j == n:
                    break
                curr |= nums[j]
                prev = j
        return res
