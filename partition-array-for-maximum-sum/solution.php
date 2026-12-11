class Solution {

    /**
     * @param Integer[] $arr
     * @param Integer $k
     * @return Integer
     */
    function maxSumAfterPartitioning($arr, $k) {
        $n = count($arr);
        $dp = array_fill(0, $n + 1, 0);

        for ($i = 1; $i <= $n; $i++) {
            $max = $arr[$i - 1];

            for ($j = 1; $j <= $k && $i - $j >= 0; $j++) {
                $max = max($max, $arr[$i - $j]);
                $dp[$i] = max($dp[$i], $dp[$i - $j] + $max * $j);
            }
        }
        
        return $dp[$n];
    }
}
