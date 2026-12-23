func finalPositionOfSnake(n int, commands []string) int {
    	val := 0
	for _, c := range commands {
		switch c {
		case "DOWN":
			val = val + n
		case "UP":
			val = val - n
		case "RIGHT":
			val++
		case "LEFT":
			val--
		}
	}

	return val
}
