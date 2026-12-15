public class Solution {
    List<int[]> result;
    public int[][] FindFarmland(int[][] land) {
        result = new List<int[]>();
        for(int r = 0; r < land.Length; r++){
            for(int c = 0; c < land[0].Length; c++){
                if(land[r][c] == 1){
                    // Add a farm to the result with the corners set to current position
                    result.Add(new int[] { r, c, r, c });
                    // Depth first search to find the bottom right hectare
                    dfs(land, r, c); 
                }
            }
        }
        return result.ToArray();
    }

    private void dfs(int[][] land, int r, int c){
        // If out of bounds or in forest stop the search
        if(r >= land.Length || c >= land[0].Length || land[r][c] == 0) return;
        land[r][c] = 0;

        // Take the furthest bottom and right hectares for the coordinates
        result[result.Count - 1][2] = Math.Max(result[result.Count - 1][2], r);
        result[result.Count - 1][3] = Math.Max(result[result.Count - 1][3], c);

        // Continue search
        dfs(land, r + 1, c);
        dfs(land, r, c + 1);
    }
}
