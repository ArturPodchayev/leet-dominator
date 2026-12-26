public class Solution {
    public IList<int> ToggleLightBulbs(IList<int> bulbs) {
        long high = 0, low = 0;
        foreach (int bulb in bulbs) {
            if (bulb >= 64)
                high ^= 1L << (bulb - 64);
            else
                low ^= 1L << bulb;
        }
        var result = new int[long.PopCount(high) + long.PopCount(low)];
        int j = 0;
        while (low != 0L) {
            long bit = low & -low;
            low ^= bit;
            if (bit != 0L)
                result[j++] = (int)ulong.Log2((ulong)bit);
        }
        while (high != 0L) {
            long bit = high & -high;
            high ^= bit;
            if (bit != 0L)
                result[j++] = (int)ulong.Log2((ulong)bit) + 64;
        }
        return result;
    }
}
