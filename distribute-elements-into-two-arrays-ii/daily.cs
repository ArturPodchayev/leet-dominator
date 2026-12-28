public class Solution {
    public int MinLights(int[] lights) {
        int n = lights.Length;
        bool[] hasLight = new bool[n];
        int[] arr = new int[n];
        for(int i=0;i<n;i++){
            int v = lights[i];
            if(v == 0)continue;
            hasLight[i] = true;
            int l = Math.Max(0, i-v);
            int c = arr[l];
            arr[l] = Math.Max(v,c);
        }
        int[] arr2 = new int[n];
        for(int i=0;i<n;i++){
            int v = lights[i];
            if(v == 0)continue;
            hasLight[i] = true;
            int r = Math.Min(n-1, i+v);
            int c = arr2[r];
            arr2[r] = Math.Max(v,c);
        }        
        int curr = 0;
        for(int i=0;i<n;i++){
            curr = Math.Max(curr, arr[i]);
            if(curr > 0){
                hasLight[i] = true;
                curr--;
            }
        }
        
        curr=0;
        for(int i=n-1;i>=0;i--){
            curr = Math.Max(curr, arr2[i]);
            if(curr > 0){
                hasLight[i] = true;
                curr--;
            }
        }
        int ans = 0, ind = 0;
        while(ind < n){
            if(hasLight[ind]){
                ind++;
                continue;
            }
            int p = 3;
            while(ind < n && !hasLight[ind] && p > 0){
                hasLight[ind++] = true;
                p--;
            }
            ans++;
        }
        return ans;
    }
}
