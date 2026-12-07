
public class Solution {
    public IList<int> GetGoodIndices(int[][] variables, int target)
    {
        var list=new List<int>();
        for (int i = 0; i < variables.Length; i++)
        {
            var a1 = ModularExponentiation(variables[i][0], variables[i][1], 10);
            var a2 = ModularExponentiation(a1, variables[i][2], variables[i][3]);
            if (a2 == target)
                list.Add(i);
        }
        return list;
    }
    public long ModularExponentiation(long base_, long exp, long mod)
    {
        long result = 1;
        base_ = base_ % mod;
        while (exp > 0)
        {
            if ((exp % 2) == 1)
                result = (result * base_) % mod;
            exp = exp >> 1;    
            base_ = (base_ * base_) % mod;
        }

        return result;
    }
}
