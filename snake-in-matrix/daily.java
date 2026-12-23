class Solution {
    public long appealSum(String s) {
        int n = s.length();

        int[] last = new int[26];
        Arrays.fill(last, -1);

        long res = 0;
        long sum = 0;

        for (int i = 0; i < n; i++) {
            int ch = s.charAt(i) - 'a';

            // Count new substrings containing this character
            sum += i - last[ch];

            // Update the last occurrence of this character
            last[ch] = i;

            // Add appeal of all substrings ending at index i
            res += sum;
        }

        return res;
    }
}
