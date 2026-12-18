func convertDateToBinary(date string) string {
    dates := strings.Split(date, "-")
    res := ""
    for i, d := range dates {
        if i != 0 {
            res += "-"
        }
        res += intToBinaryStr(d)
    }
    return res
}

func intToBinaryStr(intStr string) string {
    num, _ := strconv.Atoi(intStr)
    res := ""
    for num > 0 {
        tmp := num % 2
        res = strconv.Itoa(tmp) + res
        num = num / 2
    }
    return res
}
