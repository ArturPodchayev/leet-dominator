class Solution {
    public int maximumCostSubstring(String s, String chars, int[] vals) {
        // In this problem, we got to return the subarray with max cost. This kind of confuses because we have a string. The key is to convert this String problem into an int[] problem so Kadane's can be applied. Anyways the return data-type is 'int' not String[] 
        // In String s, if assign the cost to the chars / letters, say if 'a' then 1, 'b' then 2 and 'z' is 26 if that char is not present in the String 'chars'. If the letter in 's' is present in 'chars' then we assign the corresponding cost of that index from int[] vals. For example, s="abc", chars="abc", vals=[-1,-2,-3] => So cost if letters 'a', 'b', 'c' would be -1,-2,-3 respectively. Say if chars was "b" and vals=[-2], then we would assign -2 to b instead of 2
        // The key is to convert into int[] cost that is the 'equivalent unit' int array.
        // Once we have an 'equivalent unit' int[], we apply Kadane's similar to '53. Maximum Subarray'

        // Datastructures
        int maxSum = 0; 

        // Step 1: Create an equivalent unit int[] cost or charCost
        int n = s.length();
        int[] charCost = new int[n];

        for (int i=0; i<n; i++){
            char c = s.charAt(i);
            int charsIndex = chars.indexOf(c);
            if (charsIndex!=-1){ // if char is present 'chars' string
                charCost[i] = vals[charsIndex]; // we pull the given cost from 'vars'
            }
            else {
                charCost[i] = (c-'a')+1; // converting char into cost
            }
        }

        // Step 2: Apply Kadane or Max Subarray Sum on int[] cost
        int currSum = 0;
        for (int i=0; i<n; i++){
            currSum = currSum + charCost[i];
            maxSum = Math.max(currSum, maxSum);
            if (currSum < 0){
                currSum = 0;
            }
        }

        return maxSum;
        
    }
}
