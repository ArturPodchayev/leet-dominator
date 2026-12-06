class Solution {
    Map<Integer,List<Integer>> graph = new HashMap<>();
   List<Integer> list = new ArrayList<>();
    public int[][] validArrangement(int[][] pairs) {
    Map<Integer,Integer> indegree = new HashMap<>();
    Map<Integer,Integer> outdegree = new HashMap<>();


        for(int [] pair : pairs){
            graph.computeIfAbsent(pair[0] ,k->new ArrayList<>()).add(pair[1]);
            indegree.put(pair[1] , indegree.getOrDefault(pair[1] ,0)+1);
            outdegree.put(pair[0] , outdegree.getOrDefault(pair[0] ,0)+1);
        }
        int start =pairs[0][0];

         for(int node : outdegree.keySet()){
             int out = outdegree.getOrDefault(node , 0);
              int in = indegree.getOrDefault(node , 0);
             
             if(out - in ==1){
                start = node;
                break;
             }
         }

         dfs(start);

         Collections.reverse(list);
     int[][] ans = new int[pairs.length][2];

        for (int i = 0; i < pairs.length; i++) {
            ans[i][0] = list.get(i);
            ans[i][1] = list.get(i + 1);
        }

        return ans;
    }
    private void dfs(int node){

        List<Integer> neigh = graph.get(node);

        while(  neigh != null && !neigh.isEmpty()){
             int next = neigh.remove(neigh.size() -1);
             dfs(next);
        }
        list.add(node);

    }
}
