class Solution {
    public boolean isPrefixString(String s, String[] words) {
        int tl = 0;
        int pl = 0;
        for (String st : words) {
            tl += st.length();
            if (s.length() < tl) break;
            if (!st.equals(s.substring(pl, tl))) return false;
            pl = tl;
            if (pl == s.length()) return true;
        }
        return false;
    }
}
