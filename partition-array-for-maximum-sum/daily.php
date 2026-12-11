class Solution {

    /**
     * @param String $s
     * @param String $t
     * @return Boolean
     */
    function canMakeSubsequence($s, $t) {
        $n = strlen($s);
		$m = strlen($t);
		$j = 0;
		$k = 0;

		if($n > $m) return false;

		for($i = 0; $i < $m && $k < $n; $i++){
			if($s[$k] == $t[$i]) $k++;
			$k = max($k, $j + 1);
			if($s[$j] == $t[$i]) $j++;
		}

		return $k == $n ? true : false;
    }
}
