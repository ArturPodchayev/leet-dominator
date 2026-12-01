class Solution {

    /**
     * @param Integer[] $nums
     * @return Integer
     */
    function maxGoodNumber($nums) {
        // Convert each number to its binary representation as a string
        $num1Binary = decbin($nums[0]);
        $num2Binary = decbin($nums[1]);
        $num3Binary = decbin($nums[2]);
        
        // Define all possible permutations of the binary strings
        $permutations = [
            $num1Binary . $num2Binary . $num3Binary,
            $num1Binary . $num3Binary . $num2Binary,
            $num2Binary . $num1Binary . $num3Binary,
            $num2Binary . $num3Binary . $num1Binary,
            $num3Binary . $num1Binary . $num2Binary,
            $num3Binary . $num2Binary . $num1Binary,
        ];
        
        // Return the maximum decimal value of the permutations
        return max(array_map(function($permutation) {
            return bindec($permutation);
        }, $permutations));
    }
}
