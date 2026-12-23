class Solution {

    /**
     * @param String $s
     * @return Integer
     */
    function appealSum($s) {
        $n = strlen($s);
		$ch = range('a', 'z');
		$val = range(0, 25);

		$index = array_combine($ch, $val);
		$arr = array_fill(0, 26, -1);

		$sum = 0;
		$res = 0;

		for($i = 0; $i < $n; $i++){
			$j = $index[$s[$i]];
			$sum += $i - ($arr[$j]);
			$res += $sum;
			$arr[$j] = $i;
			
		}

        return $res;
    }
}
