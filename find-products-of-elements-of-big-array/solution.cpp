class Solution {
public:
    using ll = long long;
    // binary exponentiation for computing the power of the number
    ll binpow(ll a, ll b, ll m) {
        a %= m;
        ll res = 1;
        while (b > 0) {
            if (b & 1)
                res = res * a % m;
            a = a * a % m;
            b >>= 1;
        }
        return res;
    }
    // function to find the setBitsCount at the bit position for the numbers from 0...n
    vector<ll> setBitsCount(ll num){
        vector<ll> cnt(61);
        for(ll i=60; i>=0; i--){
            ll d = 1LL << i;
            ll q = num / d;
            if(q & 1){
                cnt[i] += num - d * q;
            }
            cnt[i] += q/2 * d;
        }
        return cnt;
    }
    // function to find the total count of the set bits for the numbers from 0...n
    ll totalBits(ll num){
        vector<ll> cnt = setBitsCount(num + 1);
        ll sum = 0;
        for(ll i=0; i<61; i++) sum += cnt[i];
        return sum;
    }
    // function to find the number which is at the query index
    ll findLimit(ll num){
        ll s = 1, e = 1e15;
        ll ans = 1e15;
        while(s <= e){
            ll mid = s + (e - s) / 2;
            if(totalBits(mid) >= num){
                ans = mid;
                e = mid - 1;
            }else s = mid + 1;
        }
        return ans;
    }
    vector<int> findProductsOfElements(vector<vector<long long>>& queries) {
        /* 
        Steps to solve this problem:
        1. First find the lower and upper limit of the range using binary search.
        2. Find the bit frequency within the range of the limits
        3. Just do binary exponentiation and find out the result
        */
        vector<int> ans;
        for(auto it: queries){
            ll cl = it[0], ch = it[1] + 1, mod = it[2];
            ll l = findLimit(cl) - 1;
            ll h = findLimit(ch);
            vector<ll> cntL = setBitsCount(l + 1);
            vector<ll> cntH = setBitsCount(h + 1);
            ll sumH = totalBits(h);
            ll sumL = totalBits(l);
            // handling the excess case, when the total set bit count is greater than the required.
            for(ll i=60; i>=0; i--){
                if((h >> i) & 1){
                    if(ch < sumH){
                        sumH--;
                        cntH[i]--;
                    }
                }
            }
            l += 1;
            // handling the limit, when the total set bit count is lesser than the required.
            for(ll i=0; i<61; i++){
                if((l >> i) & 1){
                    if(cl > sumL){
                        sumL++;
                        cntL[i]++;
                    }
                }
            }
            // now finding the set bit count of each bit position for the numbers within the range
            for(ll i=0; i<61; i++) cntH[i] -= cntL[i];
            ll pd = 1;
            // now computing the required result
            for(ll i=0; i<61; i++){
                pd = (pd * binpow(1LL << i, cntH[i], mod)) % mod;
            }
            ans.push_back(pd);
        }
        return ans;
    }
};
