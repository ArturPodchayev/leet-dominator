class Solution {
public:
    int minimizeSet(int d1, int d2, int c1, int c2) 
    {
           long long l = 1LL*c1+1LL*c2 , r = 1e18;
           long long int gd = (1LL*d1*d2)/__gcd(d1,d2);
           while(l<=r)
           {
              long long int mid = (1LL*l+1LL*r)/2; 
               
              long long cnt = mid/gd;
              
               if((mid-cnt)>=(1LL*c1+1LL*c2)&&(mid-(mid/d1))>=c1&&(mid-(mid/d2))>=c2)
               {
                   r=mid-1;
               }
               else
                   l=mid+1;
           }
            return l;
        
    }
};
