public class Solution {
    public string ResultingString(string s) {
        Stack<char> st = new Stack<char>();
        for(int i=0;i<s.Length;i++)
        {
            st.Push(s[i]);
            while(st.Count >= 2)
            {
                char s1 = st.Peek();
                st.Pop();
                char s2 = st.Peek();
                st.Pop();
                if(!isValid(s1,s2))
                {
                    st.Push(s2);
                    st.Push(s1);
                    break;
                }
            }
        }
        char[] result = st.ToArray();
        Array.Reverse(result); // Since stack stores in reverse order
        
        return new string(result);

    }
    bool isValid(char s1, char s2)
    {
        if(s1-s2 == 1
            || s1-s2 == -1
            || s1-s2 == 25
            || s1-s2 == -25)
        {
            return true;
        }
        return false;
    }
}
