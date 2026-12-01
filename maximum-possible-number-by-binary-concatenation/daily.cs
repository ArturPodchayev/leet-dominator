public class Solution {
    int a,b,c,n; 
    long ab,ac,bc,abc;

    // Method to find the Nth Ugly Number
    public int NthUglyNumber(int n, int a, int b, int c) {
        // Assign the input values to the class variables
        this.a = a;
        this.b = b;
        this.c = c;
        this.n = n;

        // Calculate the least common multiples of pairs of factors
        ab = ((long)a * b) / GCD(a, b);
        ac = ((long)a * c) / GCD(a, c);
        bc = ((long)b * c) / GCD(b, c);
        abc = ((long)a * bc) / GCD(a, bc);

        // Define the search range
        long l = 1, m = -1, ugly = 0;
        long r = 2000000000;

        // Binary search to find the Nth ugly number within the range
        while (l <= r) {
            m = l + (r - l) / 2;
            if (CountUgly(m)) {
                ugly = m;
                r = m - 1;  // Narrow down the search range
            } else {
                l = m + 1;  // Narrow down the search range
            }
        }
        return (int)ugly;  // Return the Nth ugly number
    }

    // Method to count the number of ugly numbers within a range
    bool CountUgly(long number) {
        // Initialize the count of ugly numbers
        long count = 0;

        // Calculate the count of numbers divisible by each factor
        count = number / a + number / b + number / c
                - number / ab - number / ac - number / bc
                + number / abc;

        // Check if the count of ugly numbers is greater than or equal to N
        return count >= n;
    }

    // Method to calculate the greatest common divisor (GCD) of two numbers
    long GCD(long num1, long num2) {
        while (num2 != 0) {  
            long temp = num2;  
            num2 = num1 % num2;  
            num1 = temp;  
        }  
        return num1;
    }
}
