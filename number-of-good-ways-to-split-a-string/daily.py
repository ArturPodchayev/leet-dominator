class Solution:
    def numSplits(self, s: str) -> int:
        n = len(s)
        count = 0
        freq = Counter()
        freq_suffix = {}

        Prefix_distinct = [0]*(n)
        for i in range(len(s)):
            freq[s[i]]+=1
            Prefix_distinct[i] = len(freq)

        freq2 = Counter()
        Suffix_distinct = [0]*(n)
        for i in range(n-1,-1,-1):
            freq2[s[i]]+=1
            Suffix_distinct[i] = len(freq2)

        for i in range(len(s)-1):
    
           

            if(Prefix_distinct[i]==Suffix_distinct[i+1]):
                count+=1

        return count

            
            


        
