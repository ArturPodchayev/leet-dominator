class Solution {

    /**
     * @param String $s
     * @param Integer $k
     * @return Integer
     */
    function minDeletion($s, $k) {
        $n = strlen($s);
		$arr = [];

		for($i = 0; $i < $n; $i++){
			$arr[$s[$i]] = $arr[$s[$i]] ?? 0;
			$arr[$s[$i]]++;
		}

		$nn = count($arr);

		if($nn - $k <= 0) return 0;
		sort($arr);

		$i = 0;
		$ans = 0;

		foreach($arr as $key => $f){
			$ans += $f;
			$i++;

			if($i == $nn - $k) return $ans;
		}
    }
}
