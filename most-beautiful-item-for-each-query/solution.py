class Solution:
    def maximumBeauty(self, items: List[List[int]], queries: List[int]) -> List[int]:
        items.sort()
        b = []
        maxb = 0
        for price, beauty in items:
            maxb = max(maxb, beauty)
            b.append((price, maxb))
        
        res = []
        for q in queries:
            idx = bisect_right(b, (q, float('inf'))) - 1
            res.append(b[idx][1] if idx >= 0 else 0)
        return res
