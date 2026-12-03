class Solution:
    def rearrangeArray(self, nums: List[int]) -> List[int]:
        for i in range(len(nums) - 3):
            if nums[i] + nums[i + 2] == 2 * nums[i + 1]:
                nums[i + 2], nums[i + 3] = nums[i + 3], nums[i + 2]

        if len(nums) == 3:
            if nums[0] + nums[2] == 2 * nums[1]:
                nums[1], nums[2] = nums[2], nums[1]
            return nums
        
        if len(nums) == 4:
            if nums[0] + nums[2] == 2 * nums[1]:
                nums[1], nums[0] = nums[0], nums[1]
            if nums[1] + nums[3] == 2 * nums[2]:
                nums[2], nums[3] = nums[3], nums[2]
            if nums[0] + nums[2] == 2 * nums[1]:
                nums[1], nums[0] = nums[0], nums[1]
            return nums

        firstvals = [num for num in nums[-3:] if num + nums[-5] != 2 * nums[-4]]
        for firstval in firstvals:
            secondvals = [num for num in nums[-3:] if num != firstval and num + nums[-4] != 2 * firstval]
            for secondval in secondvals:
                last = [num for num in nums[-3:] if num != firstval and num != secondval][0]
                if firstval + last != 2 * secondval:
                    nums[-3:] = [firstval, secondval, last]
                    break

        return nums
