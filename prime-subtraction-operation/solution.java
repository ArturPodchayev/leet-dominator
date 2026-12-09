class Solution {
    public boolean primeSubOperation(int[] nums) {
        List<Integer> primes = generatePrimes(1000); 
        int prev = 0; 

        for (int num : nums) {
            boolean found = false;

            for (int j = primes.size() - 1; j >= 0; j--) {
                int prime = primes.get(j);
                if (prime < num && (num - prime) > prev) {
                    prev = num - prime;  
                    found = true;
                    break;
                }
            }

            if (!found && num <= prev) {
                return false;
            }

            if (!found) {
                prev = num;
            }
        }

        return true;
    }

    private List<Integer> generatePrimes(int limit) {
        boolean[] isPrime = new boolean[limit + 1];
        List<Integer> primes = new ArrayList<>();

        for (int i = 2; i <= limit; i++) {
            isPrime[i] = true;
        }

        for (int i = 2; i * i <= limit; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j <= limit; j += i) {
                    isPrime[j] = false;
                }
            }
        }

        for (int i = 2; i <= limit; i++) {
            if (isPrime[i]) {
                primes.add(i);
            }
        }

        return primes;
    }
}
