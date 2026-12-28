class Solution {
    public int minLights(int[] lights) {
        int n = lights.length;
        boolean[] condition = new boolean[n];
        int[] line = new int[n+1];
        for (int i = 0; i < n; i++){
            if (lights[i] > 0){
                int left = Math.max(0, i-lights[i]);
                int right = Math.min(n-1, i+lights[i]);
                line[left]++;
                line[right+1]--;
            }
        }
        int ans = 0;
        int cur = 0;
        for (int i = 0; i < n; i++){
            cur += line[i];
            if (cur == 0){
                ans++;
                line[i+1]++;
                if (i+3 <= n-1) line[i+3]--;
            }
        }
        return ans;
    }
}
