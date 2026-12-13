func hardestWorker(n int, logs [][]int) int {
    result := 0
    maxTime := 0
    prevTime := 0
    for _, log := range logs {
        time := log[1] - prevTime
        if time > maxTime {
            maxTime = time
            result = log[0]
        } else if time == maxTime && log[0] < result {
            result = log[0]
        }
        prevTime = log[1]
    }
    return result
}
