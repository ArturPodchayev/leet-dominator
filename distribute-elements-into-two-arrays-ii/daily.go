func calcAdditional(l, frontier int) int {
	return (max(l-frontier, 0) + 2) / 3
}

func minLights(lights []int) int {
	ranges := lights[:0]
	for i, v := range lights {
		if v != 0 {
			ranges = append(ranges, max(0, i-v)<<32|min(len(lights)-1, i+v))
		}
	}
	slices.Sort(ranges)

	result, frontier := 0, 0
	for _, v := range ranges {
		l, r := v>>32, v<<32>>32
		result += calcAdditional(l, frontier)
		frontier = max(frontier, r+1)
	}

	return result + calcAdditional(len(lights), frontier)
}
