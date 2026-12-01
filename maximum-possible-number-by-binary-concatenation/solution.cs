public class Solution {
    private string IntToBits(int n)
    {
        string res = "";
        while(n > 0)
        {
            res = (n%2 == 1 ? "1" : "0") + res;
            n/=2;
        }

        return res;
    }

    public class BitComp : IComparer<string>
    {
        public int Compare(string a, string b)
        {
            int len1 =a.Length, len2 = b.Length, idx = 0;
            int maxLen = Math.Max(len1, len2)*2;
            while(idx < maxLen)
            {
                if(a[idx%len1] != b[idx%len2])
                    return a[idx%len1] < b[idx%len2] ? 1 : -1;

                idx++;
            }

            return 0;
        }
    }

    public int MaxGoodNumber(int[] nums) {
        List<string> sample = new();
        foreach(int n in nums)
        {
            sample.Add(IntToBits(n));
        }

        sample.Sort(new BitComp());

        int res = 0;
        for(int i = 0; i < 3; i++)
        {
            foreach(char c in sample[i])
            {
                res *= 2;
                res += c == '1' ? 1 : 0;
            }
        }

        return res;
    }
}
