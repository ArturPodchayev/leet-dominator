class Solution:
    def maxGoodNumber(self, nums: List[int]) -> int:
        def decimal_to_binary(num): # O(log num)
            """Returns a string the representation of a decimal number on binary"""
            result = ""
            while num > 0:
                rem = num % 2
                result = str(rem) + result
                num = num // 2

            return result

        # Convert each one to binary O(n log num)
        for i in range(len(nums)):
            nums[i] = decimal_to_binary(nums[i])        
        
        # Brute force, try all 3! = 6 combinations
        a, b, c = nums
        combinations = [
            a + b + c,
            a + c + b,
            b + a + c,
            b + c + a,
            c + a + b,
            c + b + a
        ]

        # Calculate each decimal value and return the greatest               
        result = 0
        for binary in combinations:
            decimal = 0
            # decimal = char * 2 ^ (n-1 -i)
            for i in range(len(binary)):
                decimal += int(binary[i]) * 2 ** (len(binary) -1 - i)
                
            result = max(result, decimal) 

        return result
