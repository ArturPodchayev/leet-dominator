class Solution {
    // math problem should apply the mod regular, otherwise it's very likely to overflow, even using long type
    public List<Integer> getGoodIndices(int[][] variables, int target) {
        int n = variables.length;
        List<Integer> ans = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int[] variable = variables[i];
            // (((a ^ b) % 10) ^ c) % m
            int a = variable[0], b = variable[1], c = variable[2], m = variable[3];
            if (powerAndMod(powerAndMod(a, b, 10), c, m) == target) {
                ans.add(i);
            } 
        }
        return ans;
    }
    // (x ^ n) % m
    private int powerAndMod(int x, int n, int m) {
        int res = 1;
        for (; n > 0; n >>= 1) {
            if ((n & 1) != 0) {
                res = (res * x) % m;
            }
            x = (x * x) % m;
        }
        return res;
    }
}
