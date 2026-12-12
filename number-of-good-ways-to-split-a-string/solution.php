class Solution {

    /**
     * @param String $s
     * @return Integer
     */
    function numSplits($s) {
        $map = [];
        for ($i = 0; $i < strlen($s); $i++) {
            $map[$s[$i]]++;
        }
        
        $result = 0;
        $leftMap = [];
        for ($i = 0; $i < strlen($s)-1; $i++) {
            $leftMap[$s[$i]]++;
            $map[$s[$i]]--;
            if ($map[$s[$i]] == 0) {
                unset($map[$s[$i]]);
            }
            
            if (count($leftMap) == count($map)) {
                $result++;
            }
        }
        
        return $result;
    }
}
