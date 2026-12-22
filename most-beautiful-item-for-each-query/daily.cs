public class Solution {
    public int MinDeletion(string s, int k) {
         int[] freq = new int[26];
        foreach(char ch in s)
            freq[ch-'a']++;
        Array.Sort(freq);
        int to_del = 0;
        for(int i=0; i<26-k; i++)
            to_del += freq[i];
        return to_del;

    }
}
