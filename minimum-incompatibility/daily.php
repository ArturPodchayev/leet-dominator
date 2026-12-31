class Solution {

    /**
     * @param Integer[][] $edges
     * @return Integer
     */
    function findCenter($edges) {
        $visited = [];

        foreach ($edges as $pair) {
            if ($visited[$pair[0]]) {
                return $pair[0];
            }
            else if ($visited[$pair[1]]) {
                return $pair[1];
            }
            $visited[$pair[0]] = true;
            $visited[$pair[1]] = true;
        }
    }
}
