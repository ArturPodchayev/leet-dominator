class Solution:
    def maximumAND(self, nums: List[int], k: int, m: int) -> int:
        current_target = 0
        n = len(nums)

        for bit in range(30, -1, -1):
            mask = current_target | (1 << bit)

            cost = []
            for num in nums:
                cost_of_num = self.get_cost(mask, num)
                cost.append(cost_of_num)

            cost.sort()

            total_cost_for_m = 0
            possible = True

            for i in range(m):
                total_cost_for_m += cost[i]

                if total_cost_for_m > k:
                    possible = False
                    break

            if possible:
                current_target = mask

        return current_target

    def get_cost(self, mask: int, num: int) -> int:
        if (num & mask) == mask:
            return 0
        missing = mask & ~num
       
        highest_bit_needed = missing.bit_length() - 1
        
        carry_position = highest_bit_needed
        while (num >> carry_position) & 1:
            carry_position += 1
        
        smallest_x = ((num >> carry_position) + 1) << carry_position
        smallest_x |= mask
        
        return smallest_x - num
