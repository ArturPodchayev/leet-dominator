class Solution {
    private $map = [];
    
    private function check($s, $pos, $sub) {
        if ($pos + strlen($sub) > strlen($s)) {
            return false;
        }

        $index = 0;
        for ($i = $pos; $i < $pos + strlen($sub); $i++) {
            if ($sub[$index] == $s[$i] || isset($this->map[$sub[$index]][$s[$i]])) {
                $index++;
            } else {
                return false;
            }
        }

        return true;
    }

    /**
     * @param String $s
     * @param String $sub
     * @param String[][] $mappings
     * @return Boolean
     */
    function matchReplacement($s, $sub, $mappings) {
        foreach($mappings as $mapping) {
            list($original, $replaced) = $mapping;

            if (empty($this->map[$original])) {
                $this->map[$original] = [];
            }

            $this->map[$original][$replaced] = 1;
        }

        for ($i = 0; $i < strlen($s); $i++) {
            if ($this->check($s, $i, $sub)) {
                return true;
            }
        }

        return false;
    }
}
