class Solution:
    def canMakeSubsequence(self, s, t):

        n = len(s)

        i = 0  # Next index in s to match (no replacement)
        j = 0  # Next index in s to match (1 replacement)

        for ch in t:

            if s[j] == ch:
                j += 1

            if s[i] == ch:
                i += 1
            else:
                j = max(j, i + 1)

            if i == n or j == n:
                return True

        return False
