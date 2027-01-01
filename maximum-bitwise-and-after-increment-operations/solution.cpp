class Solution {
public:
    int maximumAND(vector<int>& nums, int k, int m) {

        int cnt = 0;
        int n = nums.size();

        int maxSetBit = 0;
        int upperLimit = *max_element(nums.begin(),nums.end()) + k;

        while (upperLimit) {
            upperLimit = upperLimit >> 1;
            maxSetBit++;
        }

        int ans = 0;

        for (int i = maxSetBit - 1; i >= 0; i--) {

            priority_queue <int , vector <int> , greater <int>> topMDiff;

            // set the bit and check if it is feasible
            ans = ans | (1 << i);

            for(int curr : nums) {
                
                //if bits are already set then no need to increment any thing
                if ((curr & ans) >= ans) {
                    topMDiff.push(0);
                }

                // if number is smaller then take the difference of needed bits(ans) with the current number
                else if (curr <= ans) {
                    topMDiff.push(ans - curr);
                }

                else {

                    int temp = ans;

                    // get the most significant bit position of ans 
                    int msb = 31 - __builtin_clz(temp);

                    // loop from msb till end until fiund the bit difference with the current number and the ans
                    while(msb >= 0){

                        // if difference found then check if the bit of ans is set or not
                        if(((temp & (1<<msb)) != (curr & (1<<msb))) && ((temp & (1<<msb)) > 0) ){

                            // if both conditions are checked
                            // loop from that bit to the max(msb of curr , msb of ans);
                            // since it is a fast operation I am taking the maxSetBit only for simplicity
                            // unset those bits so we can get the difference which is the incremenation we have to do to set the required bits of current number

                            for(int j = msb + 1 ; j < maxSetBit ; j++){
                                temp = temp & (~(1<<j));
                                curr = curr & (~(1<<j));
                            }

                            // push the difference
                            topMDiff.push(temp - curr);
                            break;
                        }

                        msb--;

                    }

                }
            }


            // get the top m least difference and sum them up
            long long totalDiff = 0;
            for(int j = 0 ; j < m ; j++){
                totalDiff+=topMDiff.top();
                topMDiff.pop();
            }

            // if not feasible then unset the bit
            if (totalDiff > k) {
                ans = ans & (~(1 << i));
            }

        }
        return ans;
    }
};
