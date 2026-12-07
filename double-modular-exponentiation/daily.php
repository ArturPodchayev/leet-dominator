class Solution {

    /**
     * @param String $hamsters
     * @return Integer
     */
    function minimumBuckets($hamsters) {
        if (
            $hamsters === "H" ||
            str_starts_with($hamsters, "HH") ||
            str_ends_with($hamsters, "HH") ||
            str_contains($hamsters, "HHH")
        ) {
            return -1;
        }

        return substr_count($hamsters, "H") - substr_count($hamsters, "H.H");
    }
}
