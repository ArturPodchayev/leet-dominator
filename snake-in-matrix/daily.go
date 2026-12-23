func sum(vals []int) (s int) {
    for _, v := range vals {
        s += v
    }
    return
}

func appealSum(s string) int64 {
    answers := make([]int, len(s))
    lastSeen := map[byte]int{}
    appeal(s, 0, answers, lastSeen)
    return int64(sum(answers))
}

// assumption: no duplicates
func appeal(s string, i int, answers []int, lastSeen map[byte]int) int {
    if i == len(s) {return 0} // base case
    
    nextAns := appeal(s, i+1, answers, lastSeen)
    
    uniqueCharsFromSubstringsStartingFromMe := 0
    if at, seen := lastSeen[s[i]]; seen {
        uniqueCharsFromSubstringsStartingFromMe = at - i
    } else {
        uniqueCharsFromSubstringsStartingFromMe = len(s) - i
    }
    
    lastSeen[s[i]] = i
    answers[i] = uniqueCharsFromSubstringsStartingFromMe + nextAns
    return answers[i]
}
