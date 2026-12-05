func resultingString(s string) string {
	res := make([]byte, 0, len(s))
	for i := 0; i < len(s); i++ {
		if len(res) == 0 {
			res = append(res, s[i])
			continue
		}

		prev := res[len(res)-1]
		var remove bool
		if prev == 'a' {
			remove = s[i] == 'b' || s[i] == 'z'
		} else if prev == 'z' {
			remove = s[i] == 'y' || s[i] == 'a'
		} else if prev == s[i]+1 || prev == s[i]-1 {
			remove = true
		}

		if remove {
			res = res[:len(res)-1]
		} else {
			res = append(res, s[i])
		}
	}
	return string(res)
}
