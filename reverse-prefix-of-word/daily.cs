public sealed class Solution 
{
    public int FlipLights(int n, int presses) 
    {
        return (n, presses) switch 
        {
            (1, 0) => 1,
            (1, > 0) => 2,
            (2, 0) => 1,
            (2, 1) => 3,
            (2, > 1) => 4,
            (>= 3, 0) => 1,
            (>= 3, 1) => 4,
            (>= 3, 2) => 7,
            (>= 3, > 2) => 8,
            _ => 0
        };
    }
}
