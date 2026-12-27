class Solution {
    /**
     * @param Integer \$timer
     * @return String
     */
    function trafficSignal(\$timer) {
        return match (true) {
            \$timer === 0 => "Green",
            \$timer === 30 => "Orange",
            \(timer > 30 &&\)timer <= 90 => "Red",
            default => "Invalid",
        };
    }
}
