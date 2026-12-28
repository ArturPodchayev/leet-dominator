class Solution:
    def resultArray(self, nums: List[int]) -> List[int]:
        arr1, arr2, sorted1, sorted2 = [nums[0]], [nums[1]], [nums[0]], [nums[1]]
        for i in range(2, len(nums)):
            val = nums[i]
            index1, index2 = bisect_right(sorted1, val), bisect_right(sorted2, val)
            count1, count2 = len(arr1) - index1, len(arr2) - index2
            if count1 > count2 or (count1 == count2 and len(arr1) <= len(arr2)):
                arr1.append(val)
                sorted1.insert(index1, val)
            else:
                arr2.append(val)
                sorted2.insert(index2, val)
        return arr1 + arr2
