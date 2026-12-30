class Solution {

    /**
     * @param String[] $arr
     * @param Integer $k
     * @return String
     */
    function kthDistinct($arr, $k) {
        return array_keys(array_count_values($arr), 1)[$k - 1] ?? '';
    }
}
