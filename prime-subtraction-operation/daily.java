class Solution {
     public boolean matchReplacement(String s, String sub, char[][] mappings) {
        boolean[][] canMatch = new boolean[128][128];

        for (char[] mapping : mappings) {
            canMatch[mapping[0]][mapping[1]] = true;
        }

        for (int i = 0; i <= s.length() - sub.length(); i++) {
            boolean match = true;

            for (int j = 0; j < sub.length(); j++) {
                char a = sub.charAt(j);
                char b = s.charAt(i + j);

                if (a != b && !canMatch[a][b]) {
                    match = false;
                    break;
                }
            }

            if (match) {
                return true;
            }
        }

        return false;
    }
}
