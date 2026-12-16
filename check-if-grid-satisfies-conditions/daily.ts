function longestSubarray(nums: number[]): number {
    const sz = nums.length;
    const pre = new Array<number>(sz).fill(0);
    const suf = new Array<number>(sz).fill(0);

    pre[0] = 1;
    suf[sz-1] = 1;

    for (let i=1; i<sz; ++i) {
        const j = sz-i-1;
        pre[i] = 1 + ((nums[i-1] <= nums[i]) ? pre[i-1] : 0);
        suf[j] = 1 + ((nums[j+1] >= nums[j]) ? suf[j+1] : 0);
    }

    let ans: number = 0;

    for (let i=0; i<sz; ++i) {
        const prev = (i > 0) ? pre[i-1] : 0;
        const nxt = ((i+1) < sz) ? suf[i+1] : 0;
        ans = Math.max(ans, 1+prev, nxt+1);

        if (i>0 && nums[i] >= nums[i-1]) {
            ans = Math.max(ans, prev+1);
        }

        if ((i+1)<sz && nums[i+1] >= nums[i]) {
            ans = Math.max(ans, nxt+1);
        }

        if (i>0 && (i+1)<sz && nums[i+1] >= nums[i-1]) {
            ans = Math.max(ans, prev+nxt+1);
        }
    }

    return ans;
};
