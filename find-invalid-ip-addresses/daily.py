class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        rows, cols = len(land), len(land[0])
        groups = []

        for r in range(rows):
            for c in range(cols):
                if land[r][c] == 0:
                    continue

                if r > 0 and land[r - 1][c] == 1:
                    continue
                if c > 0 and land[r][c - 1] == 1:
                    continue

                bottom = r
                while bottom + 1 < rows and land[bottom + 1][c] == 1:
                    bottom += 1

                right = c
                while right + 1 < cols and land[r][right + 1] == 1:
                    right += 1

                groups.append([r, c, bottom, right])

        return groups
