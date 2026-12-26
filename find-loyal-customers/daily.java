class Solution {
    public List<Integer> toggleLightBulbs(List<Integer> bulbs) {
        int n = bulbs.size();

        boolean[] on = new boolean[101];

        for(int ele : bulbs){
            on[ele] = !on[ele];
        }

        List<Integer> list = new ArrayList<>();

        for(int i = 0;i<101;i++){
            if(on[i]){
                list.add(i);
            }
        }
        
        return list;
    }
}
