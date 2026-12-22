class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        counts = sorted(Counter(s).values())
        if len(counts) <= k:
            return 0
        a = len(counts) - k
        return sum(counts[:a])
