class Solution:
    def maximumCostSubstring(self, s: str, chars: str, vals: List[int]) -> int:
        alphabet='abcdefghijklmnopqrstuvwxyz'
        temp,maxresult=0,0
        for letter in s:
            if letter not in chars:
                maxresult=max(0,maxresult+alphabet.index(letter)+1)
            else:
                maxresult=max(0,maxresult+vals[chars.index(letter)])
            temp=max(temp,maxresult)
        return temp
