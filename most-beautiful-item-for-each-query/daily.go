func minDeletion(s string, k int) int {
    arr := make([]int, 26)
    for _,v := range []rune(s) {
        arr[int(v-97)]++
    }
    sort.Ints(arr)
    var result int
    for i := 0; i < 26-k; i++ {
        result += arr[i]
    }
    return result
}
