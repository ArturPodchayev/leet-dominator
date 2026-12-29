class Solution {
    public int smallestEvenMultiple(int n) {

        int a = 2;
        int y = n;
        int x = a;



        while (n != 0) {
        int rem = a%n;
        a = n;
        n = rem;

        }


        int hcf = a;
        int lcm = (x/hcf)*y;

        return lcm;

    }

    



}
