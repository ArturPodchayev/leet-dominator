func countPoints(rings string) int {
    result := 0
    rods := map[byte]int{}
    for i := 0; i < len(rings); i = i + 2 {
        if rod, ok := rods[rings[i+1]]; ok {
            num := int(rings[i])
            if rod <= 82 && rod != num {
                rods[rings[i+1]] += num
            } else if rod + num == 219 {
                result++
                rods[rings[i+1]] += num
            }
        } else {
            rods[rings[i+1]] += int(rings[i])
        }
    }
    return result
}
