public class Solution {
    public bool IsPrefixString(string s, string[] words)
        {
            for (int i = 0, len = 0; i < words.Length; i++)
            {
                if((len += words[i].Length) == s.Length) 
                    return s == string.Concat(words[..(i+1)]);
            }

            return false;
        }
}
