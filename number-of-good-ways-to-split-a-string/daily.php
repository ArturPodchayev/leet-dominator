class Solution {

    /**
     * @param Integer[] $nums
     * @return Integer
     */
    function maxProduct($nums) {
        $n = count($nums);
		$k = 10 ** 5;
		sort($nums);

		return max($nums[0] * $nums[1] * $k, $nums[$n - 2] * $nums[$n - 1] * $k, 
		$nums[0] * $nums[$n - 1] * -$k);
    }
}
