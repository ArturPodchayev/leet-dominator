class Solution {

    /**
     * @param Integer $n
     * @param String[] $commands
     * @return Integer
     */
    function finalPositionOfSnake($n, $commands) {
        # position = 0;
        $current_position = 0;
        # Loop Command 
        for ($i=0; $i < count($commands); $i++) { 
            # If current command is LEFT position - 1;
            if ($commands[$i] === 'LEFT') {
                $current_position = $current_position - 1;
            }
            # if current command is RIGHT position + 1;
            if ($commands[$i] === 'RIGHT') {
                $current_position = $current_position + 1;
            }
            # if current command is UP position - n;
            if ($commands[$i] === 'UP') {
                $current_position = $current_position - $n;
            }
            # if current command is DOWN position + n;
            if ($commands[$i] === 'DOWN') {
                $current_position = $current_position + $n;
            }
            
        }
        return $current_position;
    }
}
