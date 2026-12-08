class Solution:
    def totalStrength(self, strength: List[int]) -> int:
        N = len(strength)
        MOD = 10 ** 9 + 7
        total = 0
        left_bound = [-1] * N
        right_bound = [N] * N

        stack = []
        for index, x in enumerate(strength):
            while stack and strength[stack[-1]] >= x:
                stack.pop()

            if stack:
                left_bound[index] = stack[-1]
            stack.append(index)


        stack = []
        for index in range(N-1, -1, -1):
            x = strength[index]

            while stack and strength[stack[-1]] > x:
                stack.pop()

            if stack:
                right_bound[index] = stack[-1]
            stack.append(index)



        pref = [0] + list(accumulate(strength))
        ppref = [0] + list(accumulate(pref))


        for index in range(N):
            left_df = index - left_bound[index]
            right_df = right_bound[index] - index

            lb = left_bound[index] + 1
            rb = right_bound[index] - 1

            '''
            [index, right_bound[index]-1]
            '''
            subtotal = left_df * (ppref[rb + 2] - ppref[index + 1])
           

            '''
            [left_bound[index]+1, index-1] overcounted by right_df
            '''
            subtotal -= right_df * (ppref[index + 1] - ppref[lb])
     
            total += subtotal * strength[index]

            total %= MOD









        return total % MOD
        
