class Solution {
    public int secondHighest(String s) {
        int l = -1, sl = -1;
        for (var ch : s.toCharArray()) {
            if (ch < '0' || ch > '9') 
                continue;
            
            int digit = ch - '0';
            if (digit > l) {
                sl = l;      
                l = digit;
            } 
            else if (digit < l && digit > sl) 
                sl = digit;
            
        }
        return sl;
    }
}
