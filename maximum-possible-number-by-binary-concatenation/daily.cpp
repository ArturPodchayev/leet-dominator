class Solution {
public:
    int nthUglyNumber(int n, int a, int b, int c) {
        int smal=min({a,b,c});
        long long high=smal*n;

        long long a1=n;
        long long b1=high/b;
        long long c1=high/c;

        long long ab=(1LL* a/gcd(a,b))*b;

        long long ac=(1LL * a/gcd(a,c))*c;

        long long bc=(1LL * b/gcd(b,c))*c;

        __int128 abc = (__int128)ab / gcd(ab, c) * c;
        
        long long low=1;
        while(low<high){
         long long mid= low + (high-low)/2;
         long long tot = mid/a + mid/b + mid/c + mid/abc - mid/ab - mid/bc - mid/ac;
         if(tot >= n){
            high=mid;
         }
         else{
            low=mid+1;
         }
        }
        return (int)low;
    }
};
