class Solution {
    public int numSplits(String s) {
        int[] leftFreq = new int[26];
        int[] rightFreq = new int[26];

        for (int i=0; i<s.length(); i++) {
            char c = s.charAt(i);
            rightFreq[c - 'a']++;
        }

        int rightDistinct = 0;
        int leftDistinct = 0;

        for (int i=0; i<26; i++) {
            if (rightFreq[i] > 0) {
                rightDistinct++;
            }
        }

        int count = 0;

        for (int i=0; i<s.length() - 1; i++) {
            char c = s.charAt(i);

            if (leftFreq[c - 'a'] == 0) {
                leftDistinct++;
            }
            leftFreq[c - 'a']++;
            rightFreq[c - 'a']--;

            if (rightFreq[c - 'a'] == 0) {
                rightDistinct--;
            }

            if (leftDistinct == rightDistinct) {
                count++;
            }
        }

        return count;
    }
}
