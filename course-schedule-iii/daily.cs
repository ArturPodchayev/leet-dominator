public class Solution {
    public int SecondHighest(string s) {
        int l = s.Length;
        if(l < 2)
        {
            return -1;
        }
        int largest = int.MinValue;
        int second = int.MinValue;
        int digit = -1;

        for (int i = 0; i < l; i++) {
            if(s[i] <= '9')
            {
                digit = s[i] - '0';
                if (digit > largest) {
                    second = largest;
                    largest = digit;
                }else if (digit > second && digit != largest)
                    second = digit;
            }
        }

        return (second == int.MinValue) ? - 1 : second;
    }
}
