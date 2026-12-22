class Solution {
    public int minDeletion(String s, int k) {
        int freq[] = new int[26];
        Arrays.fill(freq,Integer.MAX_VALUE);
        for(int i = 0; i < s.length(); i++){
            char ch = s.charAt(i);
            if(freq[ch - 'a'] == Integer.MAX_VALUE){
                freq[ch - 'a'] = 1;
            }else{
                freq[ch - 'a']++;
            }
        }
        Arrays.sort(freq);
        int size = 0;
        for(int num : freq){
            if(num == Integer.MAX_VALUE){
                break;
            }
            size++;
        }
        int count = 0;
        for(int i = 0; i < freq.length && size > k; i++,size--){
            count += freq[i];
        }
        return count;
    }
}
