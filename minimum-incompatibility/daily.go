func findCenter(edges [][]int) int {
	edge1, edge2 := edges[0], edges[1]

	if slices.Contains(edge2, edge1[0]) {
		return edge1[0]
	}
	if slices.Contains(edge2, edge1[1]) {
		return edge1[1]
	}
	return -1
}
