class Solution {
    func finalPositionOfSnake(_ n: Int, _ commands: [String]) -> Int {

        commands.reduce(into: 0) {
            switch $1 {
            case "UP":    $0 -= n
            case "RIGHT": $0 += 1
            case "DOWN":  $0 += n
            case "LEFT":  $0 -= 1
            default: fatalError("unknown command \($1)")
            }
        }
    }
}
