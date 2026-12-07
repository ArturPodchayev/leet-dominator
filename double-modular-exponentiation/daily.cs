public class Solution {
    private int[] food;
    private bool UpdateFood(string hamsters, int idx, bool isLow = true)
    {
        int len = hamsters.Length;

        List<int> avail = new();
        if(idx > 0 && hamsters[idx-1] == '.')
            avail.Add(idx-1);

        if(idx < len-1 && hamsters[idx+1] == '.')
            avail.Add(idx+1);

        if(avail.Count == 0)
            return false;
        else if(avail.Count == 1)
            food[avail[0]] = 2;
        else
        {
            int id1 = avail[0], id2 = avail[1];
            if(food[id1] == 0 && food[id2] == 0)
                food[isLow? id2 : id1] = 2;
        }

        return true;
    }
    public int MinimumBuckets(string hamsters) {
        int len = hamsters.Length;
        food = new int[len];
        int low = 0, high = len-1;
        while(low <= high)
        {
            char cL = hamsters[low], cH = hamsters[high];
            if(cL == 'H')
            {
                if(!UpdateFood(hamsters, low))
                    return -1;
            }

            if(cH == 'H')
            {
                if(!UpdateFood(hamsters, high, false))
                    return -1;
            }

            low++;
            high--;
        }

        int fCnt = 0;
        foreach(int f in food)
        {
            if(f == 2)
                fCnt++;
        }

        return fCnt;
    }
}
