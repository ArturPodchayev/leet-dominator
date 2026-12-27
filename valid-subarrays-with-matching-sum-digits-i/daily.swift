class Solution {
    func trafficSignal(_ timer: Int) -> String {
        switch timer {
            case 0: "Green"
            case 30: "Orange"
            case 31...90: "Red"
            default: "Invalid"
        }
    }
}
