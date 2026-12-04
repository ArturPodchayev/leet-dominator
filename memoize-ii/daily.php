class Solution {

    /**
     * @param String $s
     * @return Integer
     */
    function firstMatchingIndex($s) {
        // left starts at the first character, right at the last
        $left = 0;
        $right = strlen($s) - 1;
        while ($left <= $right) {
            // Mirror characters match: left is the smallest such index
            if ($s[$left] == $s[$right]) return $left;
            $left++;    // Move inward from both ends
            $right--;
        }
        return -1;      // No mirror pair matches
    }
}
