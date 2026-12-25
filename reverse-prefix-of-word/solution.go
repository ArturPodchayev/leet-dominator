func reversePrefix(word string, ch byte) string {
    var count int
	for index, value := range word {
		if string(value) == string(ch) {
			count += index
			break
		}
	}
	var ans string
	for i := count; i >= 0; i-- {
		ans += string(word[i])
	}
	ans += string(word[count + 1:])
    return ans
}
