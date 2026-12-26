class Solution:
    def toggleLightBulbs(self, bulbs: list[int]) -> list[int]:
        freq =  Counter(bulbs)
        res = []
        for k, v in freq.items():
            if v %2 != 0 :
                res.append(k)
        return sorted(res)
