class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        lighted = [0]*n
        cnt = 0
        for i in range(n):
            if lights[i] > 0:
                lighted[i] = 1
                cnt = max(cnt-1,lights[i])
            elif cnt > 0:
                lighted[i] = 1
                cnt -= 1
        cnt = 0
        for i in range(n-1,-1,-1):
            if lights[i] > 0:
                lighted[i] = 1
                cnt = max(cnt-1,lights[i])
            elif cnt > 0:
                lighted[i] = 1
                cnt -= 1
        cnt = 0
        for i in range(n):
            if i > 0 and lighted[i-1] == 0 and lighted[i] == 0:
                lighted[i-1] = 1
                lighted[i] = 1
                cnt += 1
                if i+1 <n and lighted[i+1] == 0:
                    lighted[i+1] = 1
            elif lighted[i] == 0 and (( i+1 < n and lighted[i+1] == 1) or ( i == n-1)):
                lighted[i] = 1
                cnt += 1
            elif i+1 < n and lighted[i] == 0 and lighted[i+1] == 0:
                continue
            
        print(lighted)
        return cnt
