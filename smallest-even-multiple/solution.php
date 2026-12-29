class Solution {

    /**
     * @param Integer $n
     * @return Integer
     */
    function smallestEvenMultiple($n) {
        return ($n<=150 && $n>=1)?($n%2!=0)? $n=$n*2: $n=$n: $n='';
    }
}
