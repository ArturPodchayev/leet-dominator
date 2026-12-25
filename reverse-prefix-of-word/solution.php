class Solution {

    /**
     * @param String $word
     * @param String $ch
     * @return String
     */
    function reversePrefix($word, $ch) {
        $position = strpos($word, $ch);
        $reverse_str = substr($word, 0, $position+1);
        $rest_str = substr($word, $position+1);
        $reverse_str = strrev($reverse_str);
        return $reverse_str . $rest_str;
    }
}
