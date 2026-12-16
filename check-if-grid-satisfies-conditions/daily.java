class Solution {
    public int longestSubarray(int[] A) {
        // we can think of every point as a replacement point
        int N = A.length;
        // add one element on left side and one on right side for easy computation
        int B[] = new int[N + 2];
        B[0] = Integer.MIN_VALUE;
        for(int i = 0; i < N; i++) {
            B[i + 1] = A[i];
        }
        B[N + 1] = Integer.MAX_VALUE;
        // first we will create a prefix array which indicates -- increasing sequence
        // if current element is greater or equal to previous one
        N = N + 2;
        int P[] = new int[N];
        P[0] = 0;
        for(int i = 1; i < N; i++) {
            if(B[i] >= B[i - 1]) {
                P[i] = P[i - 1] + 1;
            } else {
                P[i] = 0;
            }
        }

        /*
        for(int i = 0; i < N; i++) {
            System.out.print(P[i] + " ");
        }
        System.out.println();
        */
        
        // now check every point
        int ans = 1;
        for(int i = 1; i < N - 1; i++) {
            // check maximum length on left which create increasing sequence
            // till the point i - 1
            int left = 0;
            int l = 0, r = i - 1;
            while(l <= r) {
                int mid = (l + r) / 2;
                if(P[i - 1] - P[mid] == i - 1 - mid) {
                    left = mid; // store the index
                    r = mid - 1;
                } else {
                    l = mid + 1;
                }
            }
            
            if(left > 0) {
                left = i - left;
            } else {
                // need to exclude the dummy element
                left = i - 1;
            }
            ans = Math.max(ans, left + 1); // consider only left part

            // same we will do it for right side
            int right = N - 1;
            l = i + 1;
            r = N - 1;
            while(l <= r) {
                int mid = (l + r) / 2;
                if(P[mid] - P[i + 1] == mid - i - 1) {
                    right = mid;
                    l = mid + 1;
                } else {
                    r = mid - 1;
                }
            }
            
            if(right < N - 1) {
                right = right - i;
            } else {
                right = N - 2 - i;
            }
            ans = Math.max(ans, right + 1); // consider only right part

            // System.out.println("i: " + i + " -> " + left + " " + right);

            // now whether replacement will be able to combine both or not
            if(B[i - 1] <= B[i + 1]) {
                // then we can replace one element which can combine both side
                ans = Math.max(ans, left + right + 1);
            }
        }
        
        return ans;
    }
}
