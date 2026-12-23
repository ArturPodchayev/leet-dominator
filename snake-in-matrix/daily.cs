public class Solution {
    public long AppealSum(string s) {
            List<int> list = Enumerable.Repeat(0, 26).ToList();
            long sum = 0;
            long res = 0;
            for(int i = 0; i < s.Length; ++i)
            {
                //Console.Write("i:"+i+" "+s[i]);
                //Console.Write("  Sum:" + sum);
                //Console.Write("  list[s[i] - 'a']:" + list[s[i] - 'a']);
                sum +=i+1-list[s[i] - 'a'];
                //Console.Write("  Sum:" + sum);
                list[s[i] - 'a'] = i + 1;
                //Console.Write("  list[s[i] - 'a']:" + list[s[i] - 'a']);
                //Console.Write("  res:" + res);
                res += sum;
                //Console.WriteLine("  res:" + res);


            }
            return res;
    }
}
