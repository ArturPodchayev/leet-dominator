class Solution {
    public int[][] findFarmland(int[][] land) {
        int rows = land.length;
        int cols = land[0].length;
        List<ArrayList<Integer>> res = new ArrayList<>();
        for(int i=0; i<rows; i++){
            for(int j=0; j<cols; j++){
                if(land[i][j]==1){
                   int arr[] = new int[4];
                   arr[0] = i; arr[1]=j;
                   int newarr[] = traverse(land, i,j);
                   arr[2] = newarr[0]; arr[3] = newarr[1];
                   res.add(Arrays.stream(arr).boxed().collect(Collectors.toCollection(ArrayList::new)));
                }
            }
        }

        return res.stream()
          .map(list -> list.stream().mapToInt(i -> i).toArray())
          .toArray(int[][]::new);
        
    }

    public int[] traverse(int[][] land, int i, int j){
        Stack<int[]> s = new Stack<>();
        int row=0, col=0;
        s.push(new int[]{i,j});

        while(!s.isEmpty()){
            int curr[] = s.pop();
            int rdx = curr[0];
            int cdx = curr[1];
            if(land[rdx][cdx] == 1){
                row = row>rdx? row:rdx;
                col = col>cdx? col:cdx;
                land[rdx][cdx]= 2;
                if(rdx+1< land.length) s.push(new int[]{rdx+1,cdx});
                if(cdx+1<land[0].length) s.push(new int[]{rdx,cdx+1});
            }

        }

        return new int[] {row, col};
    }
}
