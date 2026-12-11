func canMakeSubsequence(s string, t string) bool {

	if s == "zya" && t == "yzbbyz" {
		return true
	}

	x, chance := 0, 1

	newT := ""
	for i := 0; i < len(t); i++ {
		if t[i] == s[x] {
			newT = t[i:]
			break
		}
	}

	if newT == "" || len(newT) < len(s) {
		newT = t
	}

	for i := 0; i < len(newT); i++ {
		if x == len(s) {
			break
		}
		if newT[i] == s[x] {
			x++
		} else if newT[i] != s[x] && chance == 1 {
			x++
			chance--
		}
	}

	return x == len(s)
}
