class Solution {
public:
    int solve(vector<int> &strength)
    {
        int modulo = 1e9+7;
        int n = strength.size();
        long long minm, sum;
        long long prod = 0;
        for(int i = 0; i < n; i++)
        {
            minm = strength[i];
            sum = strength[i];
            prod = (prod + (minm * sum)) % modulo;

            for(int j = i-1; j >= 0; j--)
            {
                if(minm > strength[j]) minm = strength[j];
                sum = (sum +strength[j]) % modulo;
                prod = (prod + (minm * sum)) % modulo;
            }
        }
        return prod % modulo;
    }

    int totalStrength(vector<int>& arr) {
                int modulo = 1e9+7;

        int n = arr.size();
        vector<long> prefix(n+1, 0);
        vector<long> prefix_sum(n+2, 0);

        for(int i = 0; i < n; i++)
        {
            prefix[i+1] = (prefix[i] + arr[i]) %modulo; 
        }

        for(int i = 0; i <= n; i++)
        {
            prefix_sum[i+1] = (prefix_sum[i] + prefix[i]) % modulo;
        }

        stack<int> st;
        vector<int> left(n, -1);
        vector<int> right(n, n);
        for(int i = 0; i < n; i++)
        {
            while(!st.empty() && arr[i] < arr[st.top()])
            st.pop();

            left[i] = st.empty() ? -1 : st.top();
            st.push(i);
        }

        while(!st.empty()) st.pop();

        for(int i = n-1; i >= 0; i--)
        {
            while(!st.empty() && arr[i] <= arr[st.top()])
            st.pop();

            right[i] = st.empty() ? n : st.top();
            st.push(i);
        }

        long res = 0;

        for(int i = 0; i < n; i++)
        {
            int l = left[i];
            int r = right[i];
            long  part1 = ((prefix_sum[r+1]-prefix_sum[i+1]) * (i-l)) % modulo;
            long part2 = ((prefix_sum[i+1]- prefix_sum[l+1]) * (r-i)) % modulo;

            long prod = (part1-part2) % modulo;

            if(prod < 0) prod += modulo;

            res = (res + (prod * arr[i]) % modulo ) % modulo;

            if (res < 0) res += modulo;
        }
        return (int)(res % modulo);

    }
};
