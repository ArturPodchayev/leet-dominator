class Solution {
    public int finalPositionOfSnake(int n, List<String> commands) {
        int row = 0;
        int column = 0;

        for (String command : commands) {
            switch (command) {
                case "DOWN":
                    if (row < n - 1) row++;
                    break;
                case "UP":
                    if (row > 0) row--;
                    break;
                case "RIGHT":
                    if (column < n - 1) column++;
                    break;
                case "LEFT":
                    if (column > 0) column--;
                    break;
            }
        }

        return row * n + column; //2d array flatened into 1D
    }
}
