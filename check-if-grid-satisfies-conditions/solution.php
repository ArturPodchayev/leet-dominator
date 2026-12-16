class Solution {

    /**
     * @param Integer[][] $grid
     * @return Boolean
     */
    function satisfiesConditions($grid) {
        $first = $grid[0];
        for ($i = 0; $i < count($first) - 1; $i++) {
            if ($first[$i] == $first[$i + 1]) {
                return false;
            }
        }

        foreach ($grid as $row) {
            if ($row != $first) {
                return false;
            }
        }
       return true;
    }
}
