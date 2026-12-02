class Solution
{

    /**
     * @param String $rings
     * @return Integer
     */
    function countPoints($rings)
    {

        $ans = [];
        $rings_length = strlen($rings);

        for ($i = 0; $i < $rings_length; $i += 2) {
            $ans[$rings[$i + 1]][$rings[$i]] = 1;
        }

        $ans_count = 0;
        foreach ($ans as $val) {
            if (count($val) == 3) {
                $ans_count++;
            }
        }

        return $ans_count;

    }
}
