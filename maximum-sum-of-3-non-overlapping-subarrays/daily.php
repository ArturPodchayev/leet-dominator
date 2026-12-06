class Solution {

    /**
     * @param Integer[][] $pairs
     * @return Integer[][]
     */
    private $circuit = [];

    function validArrangement($pairs) {
        $graph = [];
        $nodeDegrees = [];

        // Build the graph and track node degrees
        foreach ($pairs as $pair) {
            $u = $pair[0];
            $v = $pair[1];

            if (!isset($graph[$u])) {
                $graph[$u] = [];
            }
            $graph[$u][] = $v;

            // Update in-degree and out-degree
            $nodeDegrees[$u] = ($nodeDegrees[$u] ?? 0) - 1; // Outgoing
            $nodeDegrees[$v] = ($nodeDegrees[$v] ?? 0) + 1; // Incoming
        }

        // Find the starting node
        $startNode = $pairs[0][0];
        foreach ($nodeDegrees as $node => $degree) {
            if ($degree == -1) {
                $startNode = $node;
                break;
            }
        }

        // Perform depth-first search
        $this->dfs($graph, $startNode);

        // Reverse the circuit to get the valid arrangement
        $this->circuit = array_reverse($this->circuit);

        // Prepare the result
        $result = [];
        for ($i = 1; $i < count($this->circuit); $i++) {
            $result[] = [$this->circuit[$i - 1], $this->circuit[$i]];
        }

        return $result;
    }

    private function dfs(&$graph, $node) {
        while (isset($graph[$node]) && !empty($graph[$node])) {
            $nextNode = array_shift($graph[$node]); // Remove the edge
            $this->dfs($graph, $nextNode);
        }
        $this->circuit[] = $node;
    }

}
