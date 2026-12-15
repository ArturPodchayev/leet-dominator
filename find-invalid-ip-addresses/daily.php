class Solution {

    /**
     * @param Integer[][] $land
     * @return Integer[][]
     */
    function findFarmland($land) {
        $this->land = $land;
        for($y=0;$y<count($this->land);$y++){
            for($x=0;$x<count($this->land[0]);$x++){
                if($this->land[$y][$x] === 1){
                    $this->rec($y,$x);
                }
            }
        }
        return $this->res;
    }
    private $res = [];
    private $land = [];
    function rec($y1,$x1){
        $y2 = $y1;
        $x2 = $x1;
        while(($y2+1) < count($this->land) && $this->land[$y2+1][$x2] === 1){
            $y2++;
        }
        while(($x2+1) < count($this->land[0]) && $this->land[$y2][$x2+1] === 1){
            $x2++;
        }
        $this->res[] = [$y1,$x1,$y2,$x2];
        while($y1 <= $y2){
            $tmpX = $x1;
            while($tmpX <= $x2){
                $this->land[$y1][$tmpX] = 0;
                $tmpX++;
            }
            $y1++;
        }
    }
}
