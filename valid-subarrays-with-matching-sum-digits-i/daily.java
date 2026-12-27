class Solution {
    public String trafficSignal(int timer) {
        int category;

        if (timer <= 90 && timer > 30) category = 1;
        else if (timer == 30) category = 2;
        else if (timer == 0) category = 3;
        else category = -1;

        switch (category) {
            case 1: return "Red";
            case 2: return "Orange";
            case 3: return "Green";
            default: return "Invalid";
        }
    }
}
