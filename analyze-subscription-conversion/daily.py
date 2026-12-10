from collections import defaultdict

class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        n = len(nums)
        index_map = defaultdict(int)

        for i in range(n):
            index_map[nums[i]] = i

        res = nums.copy()

        for operation in operations:
            old_value = operation[0]
            new_value = operation[1]

            value = index_map[old_value]
            res[value] = new_value

            del index_map[old_value]
            index_map[new_value] = value

        return res
